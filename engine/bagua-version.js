// 卦象层版本号（唯一来源）。
//
// 为什么单列一个文件：指纹在 engine/index.js（会被打进浏览器分块），而词表在
// bagua-lexicon.js（Host-only，浏览器分块不背）。若把版本号挂在词表侧，
// engine 就得反向 import Host 模块，engine 纯净性检查会红、chart 块也会变胖。
// 这里只放一个字符串常量，两侧都可安全引用。

export const BAGUA_VERSION = 'b2';
