(() => {
  const blocks = 'p,li,blockquote,figcaption,[role="paragraph"],[data-testid="tweetText"],div,span[dir="auto"],[data-ad-preview="message"]';
  const skip = 'nav,button,form,pre,code,textarea,select,script,style,[role="textbox"],[role="button"],[role="menu"],[role="navigation"],[contenteditable]:not([contenteditable="false"]),[translate="no"],.notranslate,[aria-hidden="true"],[hidden],[data-cit-zh]';
  const items = new Map();
  const visible = new Set();
  let engine, timer, running = 0;
  const viewport = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting && target.isConnected) visible.add(target);
      else visible.delete(target);
    }
    schedule();
  });

  function watch(root) {
    if (root.nodeType !== 1 || root.closest('[data-cit-zh]')) return;
    if (root.matches(blocks)) viewport.observe(root);
    root.querySelectorAll(blocks).forEach(el => viewport.observe(el));
  }

  function read(el) {
    if (!el.isConnected || el.isContentEditable || el.closest(skip + ',a,svg,[role=toolbar],[role=tab],[data-testid=User-Name],[data-testid=UserName]') ||
        el.querySelector('p,div,li,blockquote,article,section,table,input,textarea,button,[role="textbox"],[contenteditable="true"],[data-cit-zh]') ||
        el.checkVisibility?.({visibilityProperty:true, opacityProperty:true}) === false) return '';
    // Prefer the enclosing paragraph over individual styled spans in a post.
    if (el.matches('span') && el.parentElement.closest('p,[data-testid="tweetText"],[role="paragraph"]')) return '';
    if (!el.matches('span') && !el.matches('p,[data-testid="tweetText"],[role="paragraph"]') &&
        el.querySelector('span[dir="auto"]')) return '';
    return el.innerText.trim();
  }

  function candidate(text) {
    const body = text.replace(/https?:\/\/\S+|[@#][\p{L}\d_]+/gu, '').trim();
    if (/^(show more|read more|translate post|see more|もっと見る|더 보기)$/i.test(body)) return false;
    if (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(body))
      return (body.match(/\p{L}/gu) || []).length >= 3;
    return !/\p{Script=Han}/u.test(body) && (body.match(/[a-z]+/gi) || []).length >= 2;
  }

  function schedule() {
    if (engine && !timer) timer = setTimeout(scan, 120);
  }

  function scan() {
    timer = 0;
    if (!engine) return;
    for (const [el, item] of items) {
      if (!el.isConnected || el.closest(skip) || !el.getClientRects().length ||
          (visible.has(el) && read(el) !== item.text)) {
        item.node?.remove();
        items.delete(el);
      }
    }
    for (const el of visible) {
      if (!el.isConnected) { visible.delete(el); continue; }
      let item = items.get(el);
      if (!item) {
        const text = read(el);
        const parts = text.split(/\n+/).map(s => s.trim()).filter(candidate);
        if (!parts.length) continue;
        item = {text, parts:parts.map(source => ({source, attempts:0}))};
        items.set(el, item);
      }
      if (item.node && el.nextElementSibling !== item.node) el.after(item.node);
    }
    pump();
  }

  function pump() {
    for (const el of visible) {
      const item = items.get(el);
      if (!item) continue;
      for (const part of item.parts) {
        if (running >= 2) return;
        if (part.busy || part.done || part.retryAt > Date.now()) continue;
        if (read(el) !== item.text) { schedule(); break; }
        part.busy = true;
        running++;
        translate(el, item, part).finally(() => {
          running--;
          part.busy = false;
          pump();
        });
      }
    }
  }

  async function translate(el, item, part) {
    let zh;
    try {
      zh = await chrome.runtime.sendMessage({type:'CIT_PARAGRAPH', engine, text:part.source});
    } catch {
      if (!chrome.runtime.id) return reset('');
    }
    if (items.get(el) !== item) return;
    if (zh == null) {
      const delay = Math.min(60000, 2000 * 2 ** part.attempts++);
      part.retryAt = Date.now() + delay;
      setTimeout(schedule, delay);
      return;
    }
    part.done = true;
    if (!zh || zh === part.source || read(el) !== item.text) return;
    part.zh = zh;
    if (!item.node) {
      const node = document.createElement('span');
      node.dataset.citZh = '';
      node.lang = 'zh-CN';
      node.dir = 'ltr';
      node.translate = false;
      node.style.cssText = 'display:block;margin:.35em 0 .85em;line-height:1.65;overflow-wrap:anywhere;white-space:pre-line';
      item.node = node;
      el.after(node);
    }
    item.node.textContent = item.parts.map(p => p.zh).filter(Boolean).join('\n\n');
  }

  const observer = new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(watch);
      if (record.attributeName === 'dir') watch(record.target);
      for (const root of record.removedNodes) {
        if (root.nodeType !== 1 || root.isConnected) continue;
        viewport.unobserve(root);
        visible.delete(root);
        root.querySelectorAll(blocks).forEach(el => {
          viewport.unobserve(el);
          visible.delete(el);
        });
      }
    }
    schedule();
  });
  function reset(value) {
    observer.disconnect();
    viewport.disconnect();
    visible.clear();
    for (const item of items.values()) item.node?.remove();
    items.clear();
    engine = value;
    if (!engine) return;
    observer.observe(document.documentElement, {childList:true, subtree:true, characterData:true,
      attributes:true, attributeFilter:['hidden','aria-hidden','contenteditable','class','style','dir','translate']});
    watch(document.documentElement);
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.autoEngine) reset(changes.autoEngine.newValue);
  });
  chrome.storage.local.get('autoEngine').then(data => reset(data.autoEngine));
})();
