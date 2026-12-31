// 主题（浅色 / 深色）与阅读字号偏好：只存本机，不联网。
const store = require('./store.js');

const THEME_KEY = 'mp.theme';
const FONT_KEY = 'mp.font';
const FONTS = ['small', 'normal', 'large'];
const FONT_LABEL = { small: '小', normal: '标准', large: '大' };

function prefTheme() {
  const v = store.get(THEME_KEY, '');
  return v === 'dark' || v === 'light' ? v : 'auto';
}

function systemTheme() {
  try {
    const info = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : (typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : null);
    return info && info.theme === 'dark' ? 'dark' : 'light';
  } catch (e) { return 'light'; }
}

function currentTheme() {
  const p = prefTheme();
  return p === 'auto' ? systemTheme() : p;
}

function isDark() { return currentTheme() === 'dark'; }
function themeClass() { return isDark() ? 'theme-dark' : ''; }

function applyNav() {
  const dark = isDark();
  try {
    if (typeof wx.setNavigationBarColor === 'function') {
      wx.setNavigationBarColor({
        frontColor: dark ? '#ffffff' : '#000000',
        backgroundColor: dark ? '#17140f' : '#f5f1e8',
        animation: { duration: 180, timingFunc: 'easeIn' },
      });
    }
    if (typeof wx.setBackgroundColor === 'function') {
      wx.setBackgroundColor({ backgroundColor: dark ? '#17140f' : '#f5f1e8' });
    }
  } catch (e) { /* 低版本基础库忽略 */ }
}

function sync() {
  applyNav();
  return { theme: currentTheme(), themeClass: themeClass(), dark: isDark() };
}

function toggleTheme() {
  const next = isDark() ? 'light' : 'dark';
  store.set(THEME_KEY, next);
  applyNav();
  return sync();
}

function fontPref() {
  const v = store.get(FONT_KEY, '');
  return FONTS.includes(v) ? v : 'normal';
}

function setFont(v) {
  const f = FONTS.includes(v) ? v : 'normal';
  store.set(FONT_KEY, f);
  return f;
}

module.exports = {
  THEME_KEY, FONT_KEY, FONTS, FONT_LABEL,
  prefTheme, systemTheme, currentTheme, isDark, themeClass, applyNav, sync, toggleTheme,
  fontPref, setFont,
};
