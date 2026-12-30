# 自动翻译

更新扩展后刷新网页。在「自动翻译」弹出页的「自动翻译段落」中选择谷歌或必应即可启用（默认关闭）。开启后，扩展会将普通网页（含私人页面）上可见的英语、日语和韩语段落发送给所选服务。滚动或加载新内容时继续翻译，关闭后移除译文。仅处理主网页文字，图片仍需右键翻译。

Choose Google or Bing under automatic paragraph translation to send visible English, Japanese and Korean paragraphs across all sites to that provider and display Simplified Chinese below each paragraph. Off by default. Reload existing tabs after updating.

Chrome / Edge 扩展：在网页**图片**或**选中的文字**上右键「自动翻译」，可选「谷歌翻译」或「必应翻译」。译文以可拖动的悬浮小窗显示在当前页，不覆盖原文，也不打开新标签。不是简体中文的内容（包括日语、韩语、繁体中文、英语等）一律译成简体中文；如果原文是简体中文，则译成英文。

Chrome / Edge extension: right-click an **image** or **selected text** → **自动翻译** → **谷歌翻译** or **必应翻译**. The translation appears in a draggable floating window on the same page, without covering the original and without opening a new tab. Text that is not Simplified Chinese (including Japanese, Korean, Traditional Chinese, and English) is translated into Simplified Chinese; Simplified Chinese is translated into English.

**仓库 / Repo:** https://github.com/ZhangJP-wh/chrome-image-translate  
**版本 / Version:** **0.1.21**（见 `manifest.json`）

### 一句话场景 / What it’s for

- 看到带外文的图片，不必另开翻译网站，译文出现在可拖动的悬浮小窗里，方便和原文对照  
  Translate a foreign-language image without leaving the page; the result appears in a draggable floating window so you can compare it with the original
- 选中一段文字，同样用悬浮小窗显示译文；简体中文会译成英文，日语、韩语等其他语言译成简体中文  
  Select text and show the translation in the same kind of floating window. Simplified Chinese becomes English; anything else, including Japanese and Korean, becomes Simplified Chinese
- 两种翻译服务可选：上面是「谷歌翻译」，下面是「必应翻译」  
  Two engines: **谷歌翻译** first, **必应翻译** below it
- 在中国大陆，谷歌翻译往往连不上；「必应翻译」通常可直接使用，也不用申请密钥  
  In mainland China, Google Translate is often unreachable; **必应翻译** usually works and needs no API key
- 悬浮小窗可以拖动，窗里的文字可以选中复制，点「关闭」即可去掉  
  Drag the floating window, select text inside it, or click **关闭** to dismiss
- 小窗会按译文长短自动伸缩，并尽量保持原文的分段、换行和对齐，方便对照学习；小窗会出现在选中的文字或图片旁边，而不是浏览器窗口最上方  
  The window resizes to the translation and keeps the original paragraphs, line breaks, and alignment as closely as possible, so you can compare them. It appears next to the selected text or image, not at the top of the browser window
- 翻译图片时，小窗按原图的文字栏来排：标题更大更醒目、项目符号保留成列表、段落间距照原图；小窗宽度接近原图文字栏，放在图片旁边或图片的空白处，不盖住原文  
  For images, the window follows the image's text column: larger headings, real bullet lists, and the original paragraph gaps. It is about as wide as the text column and sits beside the image or over its empty area, without covering the text
- 页面上下滚动时，小窗跟着内容一起走；刷新、关闭页面、切换到别的页面，或关掉图片的大图预览时，小窗自动关闭，也可按 Esc 关闭  
  The window scrolls with the page content. It closes by itself when you refresh or close the page, navigate away, or close the image preview, and Esc closes it too

示例图（虚构英文句子，不是真实网页截图）：

![示例：一句待翻译的英文，可用于试译图片](demo/test-en-text.png)

> 说明：README 与仓库配图只用**脱敏或虚构**的演示内容，绝不放真实浏览记录、私人网址 / 标题或真实账号数据。  
> Note: README and repo images must use **fictional or redacted** demo content only — never real browsing history, private URLs/titles, or real account data.

## 给电脑小白：一分钟安装（Mac 和 Windows 相同）

## For beginners: 1-minute install (same on Mac & Windows)

1. 打开本仓库页面 → 点绿色 **Code** → **Download ZIP**  
   Open this repo → green **Code** → **Download ZIP**
2. 解压 zip，得到文件夹（里面应直接能看到 `manifest.json`）  
   Unzip; the folder must contain `manifest.json` at the top level
3. 浏览器地址栏打开：`chrome://extensions`（Edge 用 `edge://extensions`）  
   Open `chrome://extensions` (Edge: `edge://extensions`)
4. 打开右上角 **开发者模式 / Developer mode**
5. 点 **加载已解压的扩展程序 / Load unpacked** → 选中解压后的那个文件夹  
   Click **Load unpacked** → select the unzipped folder
6. 若提示读取网站数据，点 **允许 / Allow**  
   If asked for site access, click **Allow**

装好后：

- 在网页的**图片**上右键 → **自动翻译** → **谷歌翻译** 或 **必应翻译**
- 或先**选中一段文字**再右键 → **自动翻译** → 同样可选这两种服务
- 稍等片刻，当前页会出现一个可拖动的悬浮小窗，里面是译文。不是简体中文（包括日语、韩语、繁体中文、英语等）会译成简体中文；原文是简体中文则会译成英文
- 可拖动小窗、选中窗里的文字，或点 **关闭** 去掉小窗
- 点工具栏上的扩展图标，可以勾选要显示的翻译服务：只开一项时，该项会出现在右键一级菜单；两项都开时，会出现「自动翻译」二级菜单（这是 Chrome 的限制）
- 仓库里的 `demo/test-en-text.png` 是一张虚构英文示例图，可以放到任意普通网页里用来试译图片

Then:

- Right-click an **image** → **自动翻译** → **谷歌翻译** or **必应翻译**
- Or **select text**, then right-click → the same submenu
- Stay on the same page; the translation appears in a draggable floating window
- You can select text in the window, or click **关闭** to dismiss it. Text that is not Simplified Chinese (including Japanese and Korean) becomes Simplified Chinese; Simplified Chinese becomes English
- Click the toolbar icon to choose which engines appear in the context menu, and to reread the short usage reminder
- Try image translation with `demo/test-en-text.png` (a fictional English sentence, not a real webpage screenshot)

若你是从已经解压好的文件夹加载的（例如本机迭代安装），改完文件后只需到 `chrome://extensions` 点「重新加载」，不必再下载一次。  
If it is already loaded unpacked from a local folder, click **Reload** on `chrome://extensions` after updates; you do not need to download again.

本扩展以解压加载的方式提供，暂未上架 Chrome 网上应用店。  
This extension is provided as a Load unpacked package and is not on the Chrome Web Store yet.

---

## 给 AI Agent：把下面整段复制发给你的 Agent（安装指令）

## For AI Agents: paste this block to your Agent

把下面整段（含链接）发给 Cursor / Grok / ChatGPT 等任意能操作本机的 Agent：

Copy everything below (including the URL) to any Agent that can operate the user’s computer:

```text
Please install this Chrome/Edge extension for me from:
https://github.com/ZhangJP-wh/chrome-image-translate

Goal: load the unpacked extension so I can use “自动翻译”.

Steps (do them for me; Mac and Windows are the same flow):
1. Download the repo ZIP from GitHub (Code → Download ZIP), or clone the repo.
2. Unzip if needed. The folder must contain manifest.json at the top level (not nested oddly).
3. Open chrome://extensions (or edge://extensions). Enable Developer mode.
4. Click “Load unpacked” / “加载已解压的扩展程序” and select that folder.
5. If Chrome asks for site access / host permissions, allow it.
6. Confirm the extension appears as 「自动翻译」 and the toolbar icon works.

Do not rewrite the extension code unless install fails. Prefer the ZIP download path for non-technical users.
When done, tell me briefly that it is installed and how to:
- right-click an image → 自动翻译 → 谷歌翻译 or 必应翻译
- select text, then right-click → 自动翻译 → the same two options
- drag the floating window, select text in it, or click 关闭
- text that is not Simplified Chinese (including Japanese and Korean) is translated into Simplified Chinese; Simplified Chinese is translated into English
```

仓库里也有独立文件 [`AGENT_INSTALL.md`](./AGENT_INSTALL.md)，Agent 可直接按该文件执行。  
See also [`AGENT_INSTALL.md`](./AGENT_INSTALL.md).

---

## 功能 / Features

| 中文 | English |
|------|---------|
| 在网页**图片**上右键 → **自动翻译** → **谷歌翻译** 或 **必应翻译** | Right-click an **image** → **自动翻译** → **谷歌翻译** or **必应翻译** |
| 选中文字后右键，菜单相同，两种服务都可用 | The same submenu works for **selected text**, with both engines |
| 图片和选中文字：译文都显示在当前页的可拖动悬浮小窗里，不覆盖原文 | Images and selected text: the translation appears in a draggable on-page floating window, without covering the original |
| 不是简体中文（包括日语、韩语、繁体中文、英语等）一律译成简体中文；原文是简体中文则译成英文 | Text that is not Simplified Chinese (including Japanese, Korean, Traditional Chinese, and English) is translated into Simplified Chinese; Simplified Chinese is translated into English |
| 悬浮小窗可以拖动，窗里的文字可以选中复制，点「关闭」去掉 | The window can be dragged, its text can be selected, and **关闭** dismisses it |
| 小窗大小随译文长短自动调节；分段、换行尽量与原文一一对应，左对齐 / 右对齐 / 居中也尽量保持一致，方便中英文对照 | The window resizes to the translation; paragraphs, line breaks, and left / right / center alignment follow the original as closely as possible, for side-by-side comparison |
| 图片译文按原图的文字栏排版：以文字栏（而不是整张图）判断左对齐 / 居中 / 右对齐，标题加大加粗，项目符号显示成带悬挂缩进的列表，段落间距按原图；Logo 之类的零散字符会被略去 | Image translations follow the image's text column: alignment is judged against the column (not the whole image), headings are larger and bold, bullets become a list with a hanging indent, paragraph gaps follow the original, and stray glyphs such as logos are dropped |
| 图片译文小窗宽度接近原图文字栏，优先放在图片右侧、其次左侧；图片几乎铺满窗口时（如 X 的大图预览），放在不盖住文字的空白处 | The image window is about as wide as the text column, placed right of the image, then left; when the image nearly fills the window (e.g. X's photo viewer), it goes into an empty area that does not cover the text |
| 小窗随页面内容一起滚动（包括页面里的滚动区域），拖动后的位置也跟着内容走 | The window scrolls with the page content (including scrollable areas inside the page), and keeps its dragged position relative to the content |
| 刷新、关闭页面、单页应用跳转、原图被关闭或隐藏时，小窗自动关闭；按 Esc 也可关闭 | The window closes on refresh, page close, single-page-app navigation, or when the source image is closed or hidden; Esc also closes it |
| 全程留在当前页，不打开新标签 | Stays on the current page; no new tab |
| 「必应翻译」排在「谷歌翻译」下面，面向中国大陆等谷歌可能无法访问的网络，无需申请密钥 | **必应翻译** sits below **谷歌翻译** for networks where Google is unreachable (e.g. mainland China); no API key to apply for |
| 图片识别（OCR）在本地完成，不依赖 CDN；选中文字不经过 OCR | Image OCR runs locally with no CDN; selected text skips OCR |
| 点工具栏图标可勾选显示「谷歌翻译」「必应翻译」或两项都显示。只开一项时出现在右键一级菜单；两项都开时收成「自动翻译」子菜单，并多一行提示可在设置里只勾选一项；点击该行会打开设置页并定位到勾选项 | In the toolbar popup, choose Google, Bing, or both. One engine appears as a top-level item; both are grouped under a **自动翻译** submenu, whose hint row opens the settings page and focuses the engine checkboxes |
| 菜单使用本项目的蓝白文字卡片图标（Chrome 会把扩展图标显示在右键菜单旁） | Menu uses the project’s blue-and-white text-card icon (Chrome shows the extension icon beside the item) |
| 自带虚构英文示例图 `demo/test-en-text.png`，方便试译图片 | Ships a fictional English demo image `demo/test-en-text.png` for trying image translation |

---

## 使用说明 / How it works

扩展会在本地识别图片中的文字，再按你选的服务翻译，并把译文放进当前页的悬浮小窗。选中网页文字时不经过识别，直接翻译，也同样用悬浮小窗显示。不是简体中文（包括日语、韩语、繁体中文、英语等）会译成简体中文；如果识别或选中的内容是简体中文，则译成英文。小窗可以拖动，窗里的文字可以选中复制，不会盖住原文。小窗会按译文长短自动伸缩：信很长时窗口也较长，短句则只占较小一块；分段和换行尽量与原文对应，对齐方式（左对齐、右对齐、居中）也尽量保持一致，方便对照学习。

The extension finds text in an image locally, translates it with the engine you picked, and shows the result in an on-page floating window. Selected page text is translated directly (no OCR) and shown the same way. Text that is not Simplified Chinese — including Japanese, Korean, Traditional Chinese, and English — is translated into Simplified Chinese; Simplified Chinese is translated into English. The window is draggable, its text is selectable, and it does not cover the original. It also resizes to the translation: a long letter gets a taller window, a short snippet stays compact. Paragraphs, line breaks, and alignment (left, right, or center) follow the original as closely as possible, so you can compare the two side by side.

默认情况下，图片和选中文字共用同一个「自动翻译」菜单：点开后先是「谷歌翻译」，下面是「必应翻译」。也可以在工具栏弹出页里只勾选其中一项，这时该项会直接出现在右键一级菜单，不再经过二级菜单。前者走 Google 翻译，在中国大陆往往需要可访问 Google 的网络；后者走必应翻译的公开网页通道（通常会落到 `cn.bing.com`），在中国大陆一般可直接使用，也不需要用户自己申请密钥。

翻译图片时，扩展会先从识别出的每一行的位置找出原图的文字栏（例如一封居中的单栏邮件），再相对这一栏判断对齐：共用同一左边线的行都按左对齐，即使很短、或这一栏整体偏右；只有确实居中或右边线对齐的行才居中或右对齐。比正文明显高的行当作标题，加大加粗显示；以「•」「+」等符号开头、下一行悬挂缩进的行显示成列表项；段落之间的空隙按原图的行距来定。邮件顶部的标题、发件人这类离正文较远的内容，会作为单独的一块放在最前面。Logo 之类的单个零散字符会被略去，不再送去翻译。小窗宽度接近原图文字栏在屏幕上的宽度，优先放在图片右侧，其次左侧；放不下时，放在不盖住文字的空白处，最后才会叠在图上。

For images, the extension first finds the image's text column from the positions of the recognized lines (for example a centered single-column email), then judges alignment against that column: lines sharing a left edge are left-aligned even when short or when the column sits right of center; only lines that are really centered or share a right edge are centered or right-aligned. Lines clearly taller than body text become larger, bold headings; lines starting with a symbol such as “•” or “+” with a hanging indent below become list items; paragraph gaps follow the original line spacing. Content far from the main column, such as an email's subject and sender at the top, is kept as its own block first. Stray single glyphs such as logos are dropped and not translated. The window is about as wide as the text column on screen, placed right of the image, then left; if neither fits, it goes into an empty area that does not cover the text, and overlaps the image only as a last resort.

悬浮小窗跟着页面内容走：上下滚动页面，或滚动页面里的某个滚动区域，小窗都和原图或原文保持相对位置；拖动之后也是如此。刷新、关闭页面、浏览器前进后退、单页网站切换页面，或原图被移除、隐藏（例如关掉 X 的大图预览）时，小窗会自动关闭；按 Esc 也会关闭。

The floating window moves with the page content: when you scroll the page or a scrollable area inside it, the window keeps its position relative to the image or text, also after you drag it. It closes by itself on refresh, page close, back/forward, single-page-app navigation, or when the source image is removed or hidden (for example closing X's photo viewer). Esc closes it too.

By default, images and selected text share one **自动翻译** submenu: **谷歌翻译** first, then **必应翻译**. In the toolbar popup you can enable only one engine, which then appears as a top-level context-menu item with no submenu. Google Translate usually needs a network that can reach Google. Bing uses the public translator page (often `cn.bing.com`) and typically works in mainland China without an API key.

部分网站（例如 X）会在打开右键菜单时清掉选区。扩展会在右键按下时立刻记下选中的文字和位置，因此一般仍可翻译。输入框、文本域和下拉框里的选中文字同样显示在悬浮小窗里，而不会改写输入框本身。

Some sites (such as X) clear the selection when the context menu opens. The extension snapshots the selected text and its position on right-click, so translation still usually works. Text selected inside an input, textarea, or dropdown is also shown in the floating window rather than overwriting the control.

---

## 已知限制 / Limits

- 对比较清晰的印刷体或截图效果最好；手写、艺术字、很小或很糊的字可能识别不准，或提示「未识别到文字」。  
  Works best on clear print or screenshots. Handwriting, stylized, tiny, or blurry text may be missed or misread.
- 第一次在某个浏览器配置里翻译图片时，可能要多花几秒来加载本地识别组件。为了区分日语 / 韩语和中文，识别前会先做一次缩小的语言探测，因此首次（以及刚换到另一种语言时）会比以前稍慢。  
  The first image translation in a browser profile may take several seconds to load the local OCR engine. A short, downscaled probe is used to tell Japanese / Korean from Chinese, so the first run (and a switch to another language pack) can be a little slower than before.
- 翻译需要联网。「谷歌翻译」会访问 Google 翻译，在中国大陆通常不可用。「必应翻译」走必应的公开翻译页面，在中国大陆一般可直接使用；这不是微软官方开放的长期 API，若对方改页面，此选项可能暂时失效，需要更新扩展。  
  Translation needs a network. **谷歌翻译** is usually unavailable in mainland China. **必应翻译** uses Bing’s public translator page and typically works there, but it is not a guaranteed official long-term API; if Microsoft changes the page, this option may break until the extension is updated.
- 当前版本的图片识别主要支持普通网页里的 `<img>` 图片（含跨域，以及 `blob:` / `data:` 图片）。复杂的画布或纯 CSS 背景图暂未专门处理。
  Image translation currently targets ordinary `<img>` elements (including cross-origin, `blob:`, and `data:` images). Canvas and pure CSS background images are not specially handled yet.
- 预置的图片识别语言模型包含英语、简体中文、日语和韩语（均来自 tessdata_fast 一类的 LSTM 模型，本地加载，不走 CDN）。日语图会按 `jpn+eng` 识别（可夹杂 Youtube 这类英文），韩语按 `kor+eng`，其余仍用 `eng+chi_sim`。不会把 `chi_sim` 和 `jpn` 放进同一次识别，以免两个 CJK 模型互相干扰。目前未附带竖排日语（`jpn_vert`）模型，从上到下的日文可能识别较差。其他语言也可能认出一部分，但效果会差一些。手写或艺术字仍可能识别不准。  
  The bundled OCR packs cover English, Simplified Chinese, Japanese, and Korean (tessdata_fast-style LSTM models, loaded locally with no CDN). Japanese images are recognized with `jpn+eng` (so mixed English such as “Youtube” is kept), Korean with `kor+eng`, and everything else with `eng+chi_sim`. `chi_sim` and `jpn` are never combined in one pass, because they share CJK code points and can degrade each other. Vertical Japanese (`jpn_vert`) is not bundled, so tategaki text may be misread. Other languages may be partially recognized, with lower accuracy. Handwriting and stylized type may still be misread.
- 右键翻译的译文显示在当前页的悬浮小窗中，不会打开新标签，也不会改写输入框里的原文。若选区在右键后被页面清掉，一般仍可凭当时记下的文字完成翻译。
  The translation is always shown in an on-page floating window: it will not open a new tab or overwrite text inside an input. If a site clears the selection after the right-click, the snapshot taken at that moment is usually enough to finish the translation.
- Chrome 内置 PDF 阅读器通常无法注入扩展脚本，因此 PDF 里的选中文字可能无法翻译。  
  Chrome’s built-in PDF viewer usually cannot run the content script, so selected text in a PDF may not translate.
- 选中文字里的空行不会再送给会因此报错的翻译接口。引用卡片、嵌套内容里若段落之间有空行，也可以正常翻译。  
  Blank lines in a selection are not sent to engines that reject empty strings, so quoted or nested cards with paragraph breaks still translate.
- 若页面在右键之后大范围重绘，悬浮小窗会尽量出现在原图或原选区附近；你也可以把它拖到更方便对照的位置。  
  If the page heavily redraws after the right-click, the floating window still tries to appear near the image or selection; you can drag it somewhere easier to compare.
- Chrome 不能给同一个扩展同时放两个一级右键项：只要两项都开，就会被收成「自动翻译」子菜单。只开其中一项时，该项可以直接出现在一级菜单。
  Chrome will not show two top-level context-menu items from one extension at once, so enabling both engines creates a **自动翻译** submenu. Enabling only one places that item at the top level.
- Chrome 不能给右键菜单的每一项单独设图标，菜单旁显示的是扩展图标。
  Chrome cannot set a distinct icon on each context-menu item; it shows the extension icon beside the item.
- 百度、有道等官方翻译接口需要用户自己申请密钥，因此没有写进这个公开项目。  
  Official APIs such as Baidu or Youdao require a user-issued key, so they are not bundled in this public project.

---

## 系统要求 / Requirements

- Google Chrome 或 Microsoft Edge（Chromium）最新稳定版  
  Latest stable Chrome or Edge (Chromium)
- macOS、Windows、Linux 均可（同一套文件）  
  Works on macOS, Windows, and Linux (same files)
- 「谷歌翻译」需要能访问 Google 的网络；「必应翻译」在中国大陆一般可直接使用  
  **谷歌翻译** needs a network that can reach Google; **必应翻译** usually works in mainland China

不需要编译、不需要 Node、不需要命令行，也不需要自己申请翻译密钥。  
No build, no Node, no command line, and no translation API key to apply for.

---

## 手动开发加载（给会改代码的人）

## Dev load (for people who edit code)

```bash
git clone https://github.com/ZhangJP-wh/chrome-image-translate.git
```

然后在 `chrome://extensions` → 开发者模式 → 加载已解压 → 选仓库根目录（能直接看到 `manifest.json`）。  
Then Load unpacked → select the repo root (the folder that contains `manifest.json`).

改完代码后点 **重新加载**。  
After edits, click **Reload**.

---

## 隐私 / Privacy

本扩展不要求登录，也不收集分析数据。图片文字识别在本地完成；选中的文字或识别出的句子会发送到你所选的翻译服务（Google 或必应）以获取译文。扩展本身不会把这些内容上传到本仓库作者的服务器。你在弹出页勾选的翻译服务选项只保存在本机 `chrome.storage.local`。

The extension does not require an account and does not collect analytics. Image OCR runs on your computer. Selected text or recognized lines are sent to the translation service you choose (Google or Bing) to obtain a translation. This project does not upload that content to a server run by the repo author. The engine checkboxes in the popup are stored only in local `chrome.storage.local`.

README / 仓库配图勿使用真实浏览记录、私人网址或真实账号数据；演示图须脱敏或虚构。仓库中的 `demo/test-en-text.png` 是一句虚构英文，仅供试用。

Do not use real browsing history, private URLs, or real account data in README/repo screenshots; demos must be redacted or fictional. `demo/test-en-text.png` is a made-up English sentence for trying the feature.

---

## 变更 / Changelog

### 0.1.21

扩展更名为「自动翻译」。右键菜单同时启用两项服务时显示「自动翻译」，只启用一项时显示「自动翻译 · 谷歌翻译」或「自动翻译 · 必应翻译」。原有设置保持不变。

### 0.1.20

自动翻译支持英语、日语和韩语。滚动时按可见正文处理，分别重试失败的段落。X 等网站在同一正文框内用换行分段时，简体中文译文按原顺序排列在正文下方。纯汉字日文和极短的句子可能无法识别。

### 0.1.19

修复 Chrome 工具栏弹窗首次打开时挤成窄条的问题。标题和翻译选项正常横排，展开使用方法后可以纵向滚动。

### 0.1.18

弹窗和设置页将右键翻译与自动翻译分组，支持系统深色外观。使用说明默认折叠。网页译文浮窗标明结果或错误，关闭按钮更易操作。

### v0.1.17

- 新增英文段落自动翻译，可单独选择服务或关闭。

### v0.1.16

- 修复识别图片文字时，扩展错误页出现「Estimating resolution as 362」（上下文 offscreen.html）这类记录：这是内置识别引擎 Tesseract 在图片没有分辨率（DPI）信息时打印的提示，同类的还有「Detected N diacritics」。它们经 console.error 输出后被 Chrome 记成错误，识别和翻译本身并没有失败。现在识别线程只过滤这两条已知的无害提示，其他错误仍照常记录；识别参数和识别结果与 0.1.15 完全相同  
  Fixed entries such as 「Estimating resolution as 362」 (context offscreen.html) on the extension errors page during image OCR. It is a notice printed by the bundled Tesseract engine when an image has no resolution (DPI) metadata; 「Detected N diacritics」 is a similar notice. Both go through console.error, so Chrome records them as errors, although recognition and translation did not fail. The OCR worker now drops only these two known harmless notices, and every other error is still logged. OCR parameters and recognition results are exactly the same as in 0.1.15

### v0.1.15

- 修复在 `chrome://` 等浏览器内部页（如扩展管理页）上右键「翻译」时出现「文字翻译失败 Error: Cannot access a chrome:// URL」：这些页面不再显示翻译菜单；若仍点到无法注入的页面或框架（例如 Chrome 自带 PDF 查看器、其他扩展页、Chrome 网上应用店），会友好提示并停止，不再把这类预期情况记成错误  
  Fixed 「文字翻译失败 Error: Cannot access a chrome:// URL」 when using **翻译** on browser-internal pages such as `chrome://extensions`. The menu no longer appears on those pages. If a click still lands on a page or frame that cannot be scripted (for example Chrome's built-in PDF viewer, another extension page, or the Chrome Web Store), the extension now aborts with a clear message and no longer logs that expected case as an error

### v0.1.14

- 图片识别增加日语、韩语语言模型，并在识别前用缩小图探测文字种类：日语（可夹杂英文）走 `jpn+eng`，韩语走 `kor+eng`，其余仍走 `eng+chi_sim`。这样日语假名能被认出，不会再被当成简体中文而误译成英文，内容也不会大段丢失  
  Image OCR now bundles Japanese and Korean packs and runs a downscaled script probe first: Japanese (including mixed English) uses `jpn+eng`, Korean uses `kor+eng`, and everything else stays on `eng+chi_sim`. Kana is recognized, so Japanese is no longer treated as Simplified Chinese and mistranslated into English, and far fewer lines are dropped
- 翻译方向的判断收得更紧：原文里只要出现假名或韩文，就按「不是简体中文」译成简体中文，即使汉字很多、假名只有一两个。竖排日语模型尚未打包，首次加载可能会稍慢一些  
  The language-target rule is tighter: any real hiragana, katakana, or hangul means the source is not Simplified Chinese and is translated into Simplified Chinese, even when the text is Kanji-heavy and only has a little kana. Vertical Japanese is not bundled yet, and the first image load may take a little longer

### v0.1.13

- 替换扩展与商店图标，移除 Google 翻译产品图标；翻译功能保持不变。
  Replace extension and store branding; translation behavior is unchanged.

### v0.1.12

- 图片译文按原图的文字栏来排：以文字栏判断对齐，不再把同一封信拆成左、中、右几摊；标题加大加粗，项目符号显示成带悬挂缩进的列表，段落间距照原图，Logo 之类的零散字符不再出现  
  Image translations now follow the image's text column: alignment is judged against the column, so one letter is no longer split into left, center, and right pieces. Headings are larger and bold, bullets become a list with a hanging indent, paragraph gaps follow the original, and stray glyphs such as logos are dropped
- 图片译文小窗宽度接近原图文字栏，放在图片旁边；图片几乎铺满窗口时，放在不盖住文字的空白处  
  The image window is about as wide as the text column and sits beside the image; when the image nearly fills the window, it goes into an empty area that does not cover the text
- 小窗随页面内容一起滚动，拖动后的位置也跟着内容走；刷新、关闭页面、切换页面、关掉大图预览时自动关闭，按 Esc 也可关闭  
  The window now scrolls with the page content, including after you drag it. It closes on refresh, page close, navigation, or when the image preview closes, and Esc closes it too

### v0.1.11

- 更稳地记住选中文字的分行和位置：即使页面在右键时改掉了选区，悬浮小窗也会紧挨着原文，并保持对应的行和空段，而不会时不时跑到窗口顶部、把译文挤成一段  
  The extension now keeps a more reliable snapshot of the selected lines and their position, so the window still sits next to the original and keeps its line and paragraph breaks even when the page changes the selection on right-click, instead of sometimes jumping to the top and flattening the translation into one paragraph

### v0.1.10

- 按屏幕上实际看到的行和空段来排译文，像 X 这类不用 DOM 换行来分段的页面也能对上；悬浮小窗紧挨着选中的文字或图片，不再跑到浏览器窗口最上方  
  The window now follows the lines and blank gaps you actually see on the page, including sites like X that do not put paragraph breaks in the DOM. It stays next to the selected text or image instead of jumping to the top of the browser window

### v0.1.9

- 悬浮小窗按译文长短自动调节大小；分段、换行尽量与原文一一对应，左对齐 / 右对齐 / 居中也尽量保持一致，方便对照学习  
  The floating window now resizes to the translation, and tries to keep the original paragraph breaks, line breaks, and left / right / center alignment for easier comparison

### v0.1.8

- 取消覆盖原文的显示：图片和文字的译文都改在可拖动的悬浮小窗里，窗内文字可选中，小窗只保留「关闭」按钮  
  Stopped covering the original. Image and text translations now appear in a draggable floating window with selectable text and only a **关闭** button
- 翻译方向改为：不是中文（含繁体中文）译成简体中文；简体中文译成英文。图片识别同时预置英语和简体中文语言模型  
  Translation direction is now: non-Chinese text (including Traditional Chinese) → Simplified Chinese; Simplified Chinese → English. Image OCR now bundles English and Simplified Chinese packs

### v0.1.7

- 点击二级菜单里的提示行，会打开扩展设置页并高亮「右键菜单里显示」的勾选项  
  Clicking the submenu hint opens the extension settings page and highlights the engine checkboxes

### v0.1.6

- 两项都开、出现「翻译」二级菜单时，第三行会提示：可在扩展设置里只勾选一项来去掉二级菜单；点击该行会打开设置页并定位到勾选项  
  When both engines are on and the **翻译** submenu appears, a third row explains that enabling only one engine in settings removes the submenu. Clicking the row opens the settings page and focuses those checkboxes

### v0.1.5

- 可在工具栏弹出页勾选要显示的翻译服务。只开「谷歌翻译」或只开「必应翻译」时，该项会出现在右键一级菜单，没有二级菜单；两项都开时仍是「翻译」子菜单（Chrome 限制）  
  The toolbar popup can show Google, Bing, or both. A single engine appears as a top-level context-menu item; enabling both still uses a **翻译** submenu (a Chrome limit)

### v0.1.4

- 右键「翻译」展开为子菜单：上面是「谷歌翻译」，下面新增「必应翻译」。翻译图片和选中文字都可以选用
  The **翻译** menu is now a submenu: **谷歌翻译** first, then **必应翻译**. Both image and selected-text translation can use either engine
- 「必应翻译」走必应公开翻译页面（`https://www.bing.com/translator`，必要时回退到 `https://cn.bing.com/translator`），在中国大陆通常可直接使用，无需申请密钥  
  **必应翻译** uses the public Bing Translator page (`https://www.bing.com/translator`, falling back to `https://cn.bing.com/translator`); it usually works in mainland China and needs no API key

### v0.1.3

- 修复选中多段文字（含空行）时出现「翻译服务暂时不可用（400）」：空行不再送给会因此报错的接口，段落之间的空行仍会保留  
  Fixed 「翻译服务暂时不可用（400）」 on multi-paragraph selections with blank lines. Empty lines are not sent to the engine that rejected them; paragraph breaks are preserved
- 加强选中文字的采集，引用卡片、嵌套内容里的选区更容易被记住  
  Hardened selection capture so quoted / nested content is more reliably remembered

### v0.1.2

- 支持选中文字后右键「翻译」：尽量把简体中文覆盖在原句位置；无法覆盖时在当前页弹窗，不打开新标签  
  Added right-click **翻译** for selected text: overlay Simplified Chinese in place when possible, otherwise an on-page popup, no new tab

### v0.1.1

- 修复部分页面（例如 X 的图片查看器）提示「无法解码图片」  
  Fixed 「无法解码图片」 on some pages (for example X’s photo viewer)

### v0.1.0

- 第一版：在网页图片上右键「翻译」，本地识别文字后把简体中文覆盖在原图对应位置，可切换原文 / 译文或关闭  
  First release: right-click **翻译** on a webpage image, run local OCR, and overlay Simplified Chinese on the matching regions, with source/translation toggle and dismiss

---

## License

MIT


## 隐私政策 / Privacy policy

参见 [PRIVACY.md](PRIVACY.md)，包括本地存储及在线服务的数据用途。
See the privacy policy for local storage and online service data usage.
