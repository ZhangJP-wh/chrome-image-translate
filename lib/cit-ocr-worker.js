/* 图片翻译 - Tesseract worker 入口
 *
 * Tesseract 内核在 worker 里把 stderr 诊断写到 console.error（内核加载时执行
 * console.error.bind(console)），Chrome 会把 offscreen 文档里的 console.error 记成扩展错误。
 * 这里在加载内核之前包一层 console.error，只丢弃两条已知的无害诊断：
 *   「Estimating resolution as N」  图片没有 DPI 信息，Tesseract 自行估计分辨率
 *   「Detected N diacritics」       Tesseract 统计到的变音符号数量
 * 其他任何输出（真正的错误、中止信息等）原样交给 console.error。
 * 不改识别参数，识别结果与 0.1.15 相同。
 */
'use strict';

(function installBenignDiagnosticFilter() {
  const BENIGN = [
    /^Estimating resolution as \d+$/,
    /^Detected \d+ diacritics$/
  ];
  const originalError = console.error;
  function filteredError(...args) {
    if (args.length === 1 && typeof args[0] === 'string') {
      const line = args[0].trim();
      if (BENIGN.some((re) => re.test(line))) return undefined;
    }
    return originalError.apply(console, args);
  }
  try {
    console.error = filteredError;
  } catch (_err) {
    // 无法替换时保持原样，只是诊断仍会被记录。
  }
})();

importScripts('worker.min.js');
