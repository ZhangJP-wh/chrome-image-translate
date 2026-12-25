(() => {
  const blocks = 'p,h1,h2,h3,h4,li,blockquote,figcaption,[role="paragraph"],[data-testid="tweetText"],div';
  const skip = 'nav,button,form,pre,code,textarea,select,svg,[role="textbox"],[role="button"],[contenteditable],[translate="no"],.notranslate,[aria-hidden="true"],[hidden],[data-cit-zh]';
  const items = new Map();
  let engine, timer, busy = false;

  function read(el) {
    if (!el.isConnected || el.isContentEditable || el.closest(skip) ||
        el.querySelector(blocks + ',' + skip + ',input,section,article,ul,ol,table') ||
        !el.checkVisibility({visibilityProperty:true, opacityProperty:true})) return '';
    const text = el.innerText.replace(/\s+/g, ' ').trim();
    if (/\p{Script=Han}/u.test(text) || !/[a-z]{2,}.*\s+[a-z]{2,}/i.test(text)) return '';
    return text;
  }

  function schedule() {
    if (engine && !timer) timer = setTimeout(scan, 240);
  }

  function scan() {
    timer = 0;
    if (!engine) return;
    for (const [el, item] of items) {
      if (read(el) !== item.text || (item.node && el.nextElementSibling !== item.node)) {
        item.node?.remove();
        items.delete(el);
      }
    }
    for (const el of document.querySelectorAll(blocks)) {
      if (items.has(el) || el.hasAttribute('data-cit-zh')) continue;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight ||
          rect.right < 0 || rect.left > innerWidth) continue;
      const text = read(el);
      if (text) items.set(el, {text, pending:true});
    }
    drain();
  }

  async function drain() {
    if (busy) return;
    busy = true;
    try {
      for (const [el, item] of items) {
        if (!item.pending || read(el) !== item.text) continue;
        item.pending = false;
        const zh = await chrome.runtime.sendMessage({type:'CIT_PARAGRAPH', engine, text:item.text});
        if (items.get(el) !== item || read(el) !== item.text) continue;
        if (zh === null && !item.retried) {
          item.retried = true;
          setTimeout(() => { item.pending = true; schedule(); }, 10000);
        }
        if (!zh || zh === item.text) continue;
        const node = document.createElement('span');
        node.dataset.citZh = '';
        node.lang = 'zh-CN';
        node.dir = 'ltr';
        node.translate = false;
        node.style.cssText = 'display:block;margin:.35em 0 .85em;line-height:1.65;overflow-wrap:anywhere;white-space:normal';
        node.textContent = zh;
        item.node = node;
        el.after(node);
      }
    } catch {
      if (!chrome.runtime.id) reset('');
    } finally { busy = false; }
  }

  const observer = new MutationObserver(schedule);
  function reset(value) {
    observer.disconnect();
    removeEventListener('scroll', schedule, true);
    removeEventListener('resize', schedule);
    for (const item of items.values()) item.node?.remove();
    items.clear();
    engine = value;
    if (!engine) return;
    observer.observe(document.documentElement, {childList:true, subtree:true, characterData:true,
      attributes:true, attributeFilter:['hidden','aria-hidden','contenteditable']});
    addEventListener('scroll', schedule, true);
    addEventListener('resize', schedule);
    schedule();
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.autoEngine) reset(changes.autoEngine.newValue);
  });
  chrome.storage.local.get('autoEngine').then(data => reset(data.autoEngine));
})();
