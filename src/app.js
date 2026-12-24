/* 小鲨记账 · v3（对齐鲨鱼记账界面） */
'use strict';

const KEY = 'shark_ledger_v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ---------------- 图标 ---------------- */
const ICON = {
  camera: '<path d="M3.6 8.6h2.9l1.5-2.2h6l1.5 2.2h2.9a1.6 1.6 0 0 1 1.6 1.6v7.4a1.6 1.6 0 0 1-1.6 1.6H3.6A1.6 1.6 0 0 1 2 17.6v-7.4a1.6 1.6 0 0 1 1.6-1.6z"/><circle cx="10.8" cy="13.2" r="3"/>',
  food: '<path d="M6.6 3.4v5.6a2.2 2.2 0 0 0 4.4 0V3.4"/><path d="M8.8 3.4v5.6"/><path d="M8.8 11.2v9.4"/><path d="M17.2 3.4c1.4 1.4 2.1 3.2 2.1 5.4 0 1.6-.9 2.7-2.1 2.9v9"/>',
  shop: '<path d="M5.4 8.2h13.2l-1 11.2a1.9 1.9 0 0 1-1.9 1.7H8.3a1.9 1.9 0 0 1-1.9-1.7Z"/><path d="M9.2 8.2V6.4a2.8 2.8 0 0 1 5.6 0v1.8"/>',
  daily: '<rect x="9" y="3.2" width="8" height="6.2" rx="3.1" fill="currentColor"/><circle cx="13" cy="6.3" r="1.35" fill="#fff"/><path fill="currentColor" d="M9.6 9.8h7.2l-1 10a1.4 1.4 0 0 1-1.4 1.2h-2.4a1.4 1.4 0 0 1-1.4-1.2z"/>',
  traffic: '<rect x="5.2" y="3.6" width="13.6" height="13.6" rx="2.8"/><path d="M5.2 9.8h13.6"/><path d="M9.6 17.2v2.8M14.4 17.2v2.8"/><path d="M9 12.8h1.8M13.2 12.8h1.8" stroke-linecap="round"/>',
  fruit: '<circle cx="8.4" cy="16.8" r="3"/><circle cx="16" cy="17.6" r="2.6"/><path d="M8.4 13.8c.2-3.4 1.8-6.2 4.2-7.8"/><path d="M16 15c-.8-3-.6-5.6.8-7.4"/>',
  snack: '<path d="M8 9.4c0-1.6 1.6-3 4-3s4 1.4 4 3"/><path d="M6 9.4h12l-1.4 9.4a1.9 1.9 0 0 1-1.9 1.6H9.3a1.9 1.9 0 0 1-1.9-1.6Z"/><path d="M12 3.2v3" stroke-linecap="round"/>',
  sport: '<circle cx="6.2" cy="16.6" r="3.2"/><circle cx="17.8" cy="16.6" r="3.2"/><path d="M6.2 16.6 10 9.6h4.6l3.2 7"/><path d="M10.4 9.6 8.4 6.4h2.8"/>',
  fun: '<rect x="8.6" y="2.6" width="6.8" height="9.4" rx="3.4"/><path d="M12 12v4.4"/><path d="M6.4 17.4c.6 2.6 2.6 4 5.6 4s5-1.4 5.6-4" stroke-linecap="round"/><path d="M9.4 6.6h5.2" stroke-linecap="round"/>',
  phone: '<path d="M6.2 4.4c.8-1 2-1 2.8-.2l1.8 2c.8.8.8 1.9 0 2.7l-.8.8c.6 1.5 1.7 2.6 3.2 3.2l.8-.8c.8-.8 1.9-.8 2.7 0l1.9 1.9c.8.8.8 2-.1 2.8-1 1-2.6 1.6-4.2 1.2-4.6-1.1-8.4-4.9-9.5-9.5-.4-1.6.2-3.2 1.4-4.1Z"/>',
  clothes: '<path d="M9.4 4.2 6 6.4l-1.8 4 2.4 1.2v8h10.8v-8l2.4-1.2-1.8-4-3.4-2.2"/><path d="M9.4 4.2c0 1.6 1.2 2.6 2.6 2.6s2.6-1 2.6-2.6" stroke-linecap="round"/>',
  beauty: '<path d="M9.6 9.4h4.8v10.8a1.3 1.3 0 0 1-1.3 1.3h-2.2a1.3 1.3 0 0 1-1.3-1.3Z"/><path d="M10.2 9.4V7.8h3.6v1.6"/><path d="M10.6 7.8 13.4 4.6v3.2"/>',
  home: '<path d="M4.4 11.2 12 4.2l7.6 7"/><path d="M6.4 9.8v9.4h11.2V9.8"/><path d="M10 19.2v-5h4v5"/>',
  elder: '<path d="M8.2 6.4c0-2 1.7-3.6 3.8-3.6s3.8 1.6 3.8 3.6"/><path d="M6.6 6.4h10.8"/><circle cx="12" cy="10.6" r="2.6"/><path d="M7.2 20.8v-1.4a4.6 4.6 0 0 1 9.2 0v1.4"/><path d="M16.2 13.4v7.4"/>',
  social: '<rect x="3.8" y="4.4" width="9.4" height="7.2" rx="3.4"/><path d="M6.6 11.6v2.6l2.6-2.6"/><rect x="11.8" y="11.2" width="8.4" height="6.2" rx="3"/><path d="M16.4 17.4v2l-2-2"/>',
  travel: '<path d="M4.4 13.4 20 6.2l-3 8.6-6.2 1.4-2 3.4-1.2-4.4-3.2-1.8Z"/>',
  digital: '<rect x="9.4" y="3.2" width="5.2" height="5" rx="1.2"/><path d="M11.2 3.2v2M12.8 3.2v2"/><path d="M12 8.2v3"/><path d="M9.8 14.2c0-1.6 1-2.9 2.2-2.9s2.2 1.3 2.2 2.9"/><path d="M12 14.2v2.6"/><circle cx="12" cy="18.8" r="1.7"/>',
  medical: '<rect x="3.8" y="6.6" width="16.4" height="11.4" rx="2.4"/><path d="M9 2.8h6v3.8H9z"/><path d="M12 10.4v6M9 13.4h6" stroke-linecap="round"/>',
  study: '<path d="M3.4 9.6 12 5.6l8.6 4-8.6 4Z"/><path d="M7 11.6v4.6c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-4.6"/>',
  gift: '<rect x="4.4" y="9.6" width="15.2" height="10.6" rx="2"/><path d="M3.4 6.4h17.2v3.2H3.4z"/><path d="M12 6.4v13.8"/><path d="M12 6.4c-1.6 0-3.6-.6-3.6-2.2 0-1.4 2.2-1.8 3.6 2.2ZM12 6.4c1.6 0 3.6-.6 3.6-2.2 0-1.4-2.2-1.8-3.6 2.2Z"/>',
  repair: '<path d="M15.4 3.6a4.6 4.6 0 0 0-4.2 6.5L4 17.3l2.7 2.7 7.2-7.2a4.6 4.6 0 0 0 6.4-4.2l-2.7 2.7-2.7-2.7Z"/>',
  express: '<circle cx="12" cy="10.6" r="2.9"/><path d="M7.6 4.8a4.6 4.6 0 0 1 8.8 0"/><path d="M6.4 5.4h11.2"/><path d="M7 20.8v-1.6a5 5 0 0 1 10 0v1.6"/>',
  favor: '<circle cx="9.4" cy="8.4" r="2.8"/><path d="M4.4 20.4v-1.6a5 5 0 0 1 10 0v1.6"/><circle cx="16.6" cy="9.8" r="2.2"/><path d="M16.2 15.4c2 .4 3.3 2 3.5 4.2"/>',
  huabei: '<path d="M12 5.8c-1-1.2-2.9-.9-2.9.5 0 1.2 1.6 2.2 2.9 3.3 1.3-1.1 2.9-2.1 2.9-3.3 0-1.4-1.9-1.7-2.9-.5Z"/><path d="M4.6 13.4h2.8l2.4 1.8c.6.4 1.4.4 2 0l3.4-1.8c.8-.4 1.7-.1 2 .7"/><path d="M10.2 15.4h3.8"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10.09 3V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  salary: '<path d="M4.6 8.8h14.8v9.8a1.8 1.8 0 0 1-1.8 1.8H6.4a1.8 1.8 0 0 1-1.8-1.8Z"/><path d="M4.6 8.8 8.2 4h7.6l3.6 4.8"/><path d="M12 11v6M10 12.4h4M10 14.6h4" stroke-linecap="round"/>',
  bonus: '<rect x="3.6" y="5.4" width="16.8" height="13.2" rx="1.8"/><path d="m3.6 6.6 8.4 6.2 8.4-6.2"/>',
  invest: '<path d="M4.4 19.6h15.2"/><path d="m5.6 15.2 4-4.6 3.2 2.6 5.2-6.4"/><path d="M13.6 6.8h4.6v4.6"/>',
  parttime: '<rect x="3.4" y="7.6" width="17.2" height="12.4" rx="2.2"/><path d="M9 7.6V5.8a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 5.8v1.8"/><path d="M3.4 12.6h17.2"/>',
  redpack: '<rect x="3.8" y="4.4" width="16.4" height="15.2" rx="2.2"/><path d="M3.8 4.4c3 3.4 5.4 4.6 8.2 4.6s5.2-1.2 8.2-4.6"/><path d="M12 8.6v5.6"/>',
  otherin: '<circle cx="12" cy="12" r="8.4"/><path d="M12 8v8M8 12h8" stroke-linecap="round"/>',
  calendar: '<rect x="3.6" y="5.4" width="16.8" height="15" rx="2.4"/><path d="M8 3.4v4M16 3.4v4M3.6 10h16.8" stroke-linecap="round"/>',
  smile: '<circle cx="12" cy="12" r="8.6"/><path d="M8.6 14.2c.9 1.2 2 1.9 3.4 1.9s2.5-.7 3.4-1.9" stroke-linecap="round"/><circle cx="9.2" cy="9.8" r=".9" fill="currentColor" stroke="none"/><circle cx="14.8" cy="9.8" r=".9" fill="currentColor" stroke="none"/>',
  receipt: '<path d="M5.6 3.6h12.8v16.8l-2.2-1.6-2.1 1.6-2.1-1.6-2.1 1.6-2.1-1.6-2.2 1.6Z"/><path d="M8.4 8h7.2M8.4 12h7.2" stroke-linecap="round"/>',
  wallet: '<rect x="3.4" y="6.4" width="17.2" height="12.4" rx="2.4"/><path d="M3.4 10.4h17.2"/><circle cx="16.6" cy="14.6" r="1.1" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3.2l7 2.8v5.4c0 4.2-2.8 7.5-7 9.4-4.2-1.9-7-5.2-7-9.4V6Z"/><path d="M12 9.6v6M9 10.8h6M9 14.4h6" stroke-linecap="round"/>',
  bag: '<path d="M5.4 8.4h13.2l-1 11.2a1.8 1.8 0 0 1-1.8 1.6H8.2a1.8 1.8 0 0 1-1.8-1.6Z"/><path d="M9 8.4V6.2a3 3 0 0 1 6 0v2.2"/>',
  dots: '<rect x="3.6" y="4.2" width="16.8" height="15.6" rx="3"/><circle cx="8.6" cy="9.6" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="9.6" r="1" fill="currentColor" stroke="none"/><circle cx="15.4" cy="9.6" r="1" fill="currentColor" stroke="none"/><circle cx="8.6" cy="13.4" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="13.4" r="1" fill="currentColor" stroke="none"/><circle cx="15.4" cy="13.4" r="1" fill="currentColor" stroke="none"/>',
  scroll: '<path d="M6.6 4.2h10.8v13.2a2.4 2.4 0 0 0 2.4 2.4H8.8a2.2 2.2 0 0 1-2.2-2.2Z"/><path d="M6.6 4.2a2.2 2.2 0 0 0-2.2 2.2v1.6h2.2"/><path d="M9.6 8.6h5.4M9.6 11.8h5.4M9.6 15h3.6" stroke-linecap="round"/>',
  empty: '<path d="M6.4 3.6h8.4l3.6 3.6v10.4a2 2 0 0 1-2 2H6.4a2 2 0 0 1-2-2V5.6a2 2 0 0 1 2-2Z"/><path d="M14.4 3.6v4.2h4.2"/><path d="M8.4 13.4h6.4M8.4 16.4h4"/>'
};
const ICON_SOLID = {
  food: '<path fill="currentColor" d="M5.6 3h1.3v5.3h.9V3h1.3v5.3h.9V3h1.3v5.9a2.6 2.6 0 0 1-1.8 2.5V21H7.4v-9.6A2.6 2.6 0 0 1 5.6 8.9z"/><path fill="currentColor" d="M16.1 3c1.8 1.6 2.8 3.8 2.8 6.2 0 1.8-1 3.1-2.6 3.5V21h-1.5V3z"/>',
  shop: '<path fill="currentColor" d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8h2.3l-1 11.5a2 2 0 0 1-2 1.8H8.9a2 2 0 0 1-2-1.8L5.9 8z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8"/>',
  daily: '<rect x="8.8" y="3.2" width="8.4" height="5.6" rx="2.8" fill="currentColor"/><circle cx="13" cy="6" r="1.2" fill="#fff"/><rect x="10.4" y="9.4" width="5.6" height="11.4" rx="1.2" fill="currentColor"/>',
  traffic: '<rect x="4.8" y="3.2" width="14.4" height="14.6" rx="3.2" fill="currentColor"/><rect x="7" y="5.8" width="10" height="4.6" rx="1.4" fill="#fff"/><circle cx="8.6" cy="13.8" r="1.2" fill="#fff"/><circle cx="15.4" cy="13.8" r="1.2" fill="#fff"/><rect x="8.2" y="16.8" width="2" height="3.6" rx="1" fill="currentColor"/><rect x="13.8" y="16.8" width="2" height="3.6" rx="1" fill="currentColor"/>',
  fruit: '<circle cx="8.4" cy="16.4" r="3.6" fill="currentColor"/><circle cx="16.2" cy="17.4" r="3" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M8.4 12.6c.2-3.4 1.8-6.2 4.4-8"/><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M16.2 14.2c-.8-3-.6-5.6.8-7.4"/>',
  snack: '<path fill="currentColor" d="M12 3.4c2.4 0 4.3 1.4 4.3 3.2h.3a1.9 1.9 0 0 1 0 4H7.4a1.9 1.9 0 0 1 0-4h.3c0-1.8 1.9-3.2 4.3-3.2z"/><path fill="currentColor" d="M7.6 11.8h8.8l-1 8.1a1.9 1.9 0 0 1-1.9 1.6h-2a1.9 1.9 0 0 1-1.8-1.6z"/>',
  sport: '<circle cx="6.4" cy="16.6" r="3.3" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="17.6" cy="16.6" r="3.3" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M6.4 16.6 10.2 9.6h4.4l3 7"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M10.6 9.6 8.6 6.6h2.6"/>',
  fun: '<rect x="9" y="2.6" width="6" height="9.6" rx="3" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 12.4v4.2"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6.8 17.4a5.2 5.2 0 0 0 10.4 0"/><rect x="10.8" y="19.4" width="2.4" height="1.8" rx=".9" fill="currentColor"/>',
  phone: '<path fill="currentColor" d="M5.4 4.2c1-1 2.5-1 3.4 0l1.7 1.8c.9.9.9 2.3 0 3.2l-.6.6a9.6 9.6 0 0 0 4 3.9l.6-.6c.9-.9 2.3-.9 3.2 0l1.8 1.7c1 .9 1 2.4 0 3.4-1.1 1.1-2.9 1.6-4.6 1.2C10.4 18.2 5.8 13.6 4.2 8.8 3.8 7.1 4.3 5.3 5.4 4.2z"/>',
  clothes: '<path fill="currentColor" d="M9.4 3 3.8 6.3l1.8 4.5 2.6-1v11.2h7.6V9.8l2.6 1 1.8-4.5L14.6 3a2.8 2.8 0 0 1-5.2 0z"/>',
  beauty: '<path fill="currentColor" d="M9.6 9.2h4.8v11.2a1.2 1.2 0 0 1-1.2 1.2h-2.4a1.2 1.2 0 0 1-1.2-1.2z"/><path fill="currentColor" d="M10 8.6h4V6.2l-2.6-2.8L10 6.2z"/>',
  home: '<path fill="currentColor" d="M12 3 3.2 10.2h2.1v10.6h13.4V10.2h2.1z"/><rect x="10.2" y="14.4" width="3.6" height="6.4" rx=".8" fill="#fff"/>',
  elder: '<circle cx="12" cy="10.8" r="3" fill="currentColor"/><path fill="currentColor" d="M6.8 21v-1.2a5.2 5.2 0 0 1 10.4 0V21z"/><path fill="currentColor" d="M6.2 5.4h11.6a.9.9 0 0 1 0 1.8H6.2a.9.9 0 0 1 0-1.8z"/><path fill="currentColor" d="M8.3 5.4h7.4a3.7 3.7 0 0 0-7.4 0z"/><rect x="15.4" y="12.8" width="1.7" height="8.2" rx=".85" fill="currentColor"/>',
  social: '<path fill="currentColor" d="M6.8 4.2h5.6a3.5 3.5 0 0 1 0 7H10l-2.8 2.6V11.2H6.8a3.5 3.5 0 0 1 0-7z"/><path fill="currentColor" d="M13.6 11.4h3.8a3.1 3.1 0 0 1 0 6.2h-.6v2.2l-2.4-2.2h-.8a3.1 3.1 0 0 1 0-6.2z"/>',
  travel: '<path fill="currentColor" d="M12.8 2.2c.8 0 1.4.6 1.4 1.4v5.7l6.4 3.6a1 1 0 0 1 .5.9v1.6l-6.9-2v4.3l2.3 1.7a1 1 0 0 1 .4.8v1.3L12 19.9l-4.9 1.6v-1.3a1 1 0 0 1 .4-.8l2.3-1.7v-4.3l-6.9 2v-1.6a1 1 0 0 1 .5-.9l6.4-3.6V3.6c0-.8.6-1.4 1.4-1.4z"/>',
  digital: '<rect x="9.6" y="2.8" width="4.8" height="5.2" rx="1" fill="currentColor"/><rect x="10.9" y="8" width="2.2" height="5.4" rx="1.1" fill="currentColor"/><circle cx="12" cy="18.4" r="2.8" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="11.2" y="13.4" width="1.6" height="3" fill="currentColor"/>',
  medical: '<rect x="3.6" y="6.4" width="16.8" height="12.4" rx="2.6" fill="currentColor"/><rect x="9" y="2.8" width="6" height="3.6" rx="1.1" fill="currentColor"/><path fill="#fff" d="M10.8 9.2h2.4v2.6h2.6v2.4h-2.6v2.6h-2.4v-2.6H8.2v-2.4h2.6z"/>',
  study: '<path fill="currentColor" d="M12 4.2 21 8.4l-9 4.2-9-4.2z"/><path fill="currentColor" d="M6.8 10.8 12 13.2l5.2-2.4v3.9c0 1.6-2.3 2.9-5.2 2.9s-5.2-1.3-5.2-2.9z"/>',
  gift: '<rect x="4.4" y="9.4" width="15.2" height="10.6" rx="1.8" fill="currentColor"/><rect x="3.4" y="6.2" width="17.2" height="3.4" rx="1.2" fill="currentColor"/><path stroke="#fff" stroke-width="1.6" d="M12 6.4v13.2"/>',
  repair: '<path fill="currentColor" d="M15.6 2.8a5 5 0 0 0-4.6 7l-7 7a1.6 1.6 0 0 0 0 2.3l1.9 1.9a1.6 1.6 0 0 0 2.3 0l7-7a5 5 0 0 0 6.6-6.6l-2.9 2.9-2.3-2.3z"/>',
  express: '<circle cx="12" cy="10.8" r="3" fill="currentColor"/><path fill="currentColor" d="M6.6 21v-1.4a5.4 5.4 0 0 1 10.8 0V21z"/><path fill="currentColor" d="M6.4 5.4h11.2a5.6 5.6 0 0 0-11.2 0z"/>',
  favor: '<circle cx="9.4" cy="8.4" r="3" fill="currentColor"/><path fill="currentColor" d="M4.2 21v-1.2a5.2 5.2 0 0 1 10.4 0V21z"/><circle cx="16.9" cy="9.8" r="2.4" fill="currentColor"/><path fill="currentColor" d="M16.3 15.4c2.4.5 3.8 2.2 4.1 4.7v.9h-3.4v-1c0-1.7-.3-3.2-.7-4.6z"/>',
  huabei: '<path fill="currentColor" d="M12 6.2c-1.1-1.5-3.4-1.1-3.4.8 0 1.5 2 2.7 3.4 4 1.4-1.3 3.4-2.5 3.4-4 0-1.9-2.3-2.3-3.4-.8z"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M4.4 14.4h2.6l2.6 1.9c.6.4 1.4.4 2 0l3.4-1.9c.8-.4 1.7-.1 2 .7"/>',
  other: '<circle cx="6.6" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="17.4" cy="12" r="1.7" fill="currentColor"/>',
  salary: '<rect x="3.2" y="6.2" width="17.6" height="12.4" rx="2.6" fill="currentColor"/><rect x="3.2" y="9.4" width="17.6" height="1.7" fill="#fff"/>',
  bonus: '<rect x="3.2" y="5.6" width="17.6" height="13" rx="2" fill="currentColor"/><path fill="none" stroke="#fff" stroke-width="1.6" d="m4.4 7.4 7.6 5.4 7.6-5.4"/>',
  invest: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M4.6 16.4 9.4 11.2l3.2 2.6 6-6.6"/><path fill="currentColor" d="M14.2 6.2h5.2v5.2z"/>',
  parttime: '<rect x="3.2" y="7.4" width="17.6" height="12.6" rx="2.4" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.9" d="M9 7.2V5.8a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 5.8v1.4"/>',
  redpack: '<rect x="3.8" y="4.4" width="16.4" height="15.2" rx="2.4" fill="currentColor"/><path fill="none" stroke="#fff" stroke-width="1.6" d="M4.6 5.4c2.8 3.2 5.2 4.4 7.4 4.4s4.6-1.2 7.4-4.4"/>',
  otherin: '<circle cx="12" cy="12" r="8.6" fill="currentColor"/><path stroke="#fff" stroke-width="2" stroke-linecap="round" d="M12 8v8M8 12h8"/>',
  dots: '<rect x="3.8" y="4.4" width="16.4" height="15.2" rx="3.4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8.6" cy="9.4" r="1.1" fill="currentColor"/><circle cx="12" cy="9.4" r="1.1" fill="currentColor"/><circle cx="15.4" cy="9.4" r="1.1" fill="currentColor"/><circle cx="8.6" cy="13.6" r="1.1" fill="currentColor"/><circle cx="12" cy="13.6" r="1.1" fill="currentColor"/><circle cx="15.4" cy="13.6" r="1.1" fill="currentColor"/>',
};
function svgLine(name) {
  const body = (ICON[name] || ICON.dots).replace(/\sfill="[^"]*"/g, '');
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">' + body + '</svg>';
}
function svg(name) {
  const s = ICON_SOLID[name];
  if (s) return '<svg viewBox="0 0 24 24">' + s + '</svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">' + (ICON[name] || ICON.dots) + '</svg>';
}

/* ---------------- 分类 ---------------- */
const CATS = [
  { k: 'food', n: '餐饮', t: 'e', i: 'food' },
  { k: 'shop', n: '购物', t: 'e', i: 'shop' },
  { k: 'daily', n: '日用', t: 'e', i: 'daily' },
  { k: 'traffic', n: '交通', t: 'e', i: 'traffic' },
  { k: 'fruit', n: '水果', t: 'e', i: 'fruit' },
  { k: 'snack', n: '零食', t: 'e', i: 'snack' },
  { k: 'sport', n: '运动', t: 'e', i: 'sport' },
  { k: 'fun', n: '娱乐', t: 'e', i: 'fun' },
  { k: 'phone', n: '通讯', t: 'e', i: 'phone' },
  { k: 'clothes', n: '服饰', t: 'e', i: 'clothes' },
  { k: 'beauty', n: '美容', t: 'e', i: 'beauty' },
  { k: 'home', n: '住房', t: 'e', i: 'home' },
  { k: 'elder', n: '长辈', t: 'e', i: 'elder' },
  { k: 'social', n: '社交', t: 'e', i: 'social' },
  { k: 'travel', n: '旅行', t: 'e', i: 'travel' },
  { k: 'digital', n: '数码', t: 'e', i: 'digital' },
  { k: 'medical', n: '医疗', t: 'e', i: 'medical' },
  { k: 'study', n: '学习', t: 'e', i: 'study' },
  { k: 'gift', n: '礼物', t: 'e', i: 'gift' },
  { k: 'repair', n: '维修', t: 'e', i: 'repair' },
  { k: 'express', n: '快递', t: 'e', i: 'express' },
  { k: 'favor', n: '人情', t: 'e', i: 'favor' },
  { k: 'huabei', n: '花呗', t: 'e', i: 'huabei' },
  { k: 'other', n: '其他', t: 'e', i: 'dots' },
  { k: 'salary', n: '工资', t: 'i', i: 'salary' },
  { k: 'bonus', n: '奖金', t: 'i', i: 'bonus' },
  { k: 'invest', n: '理财', t: 'i', i: 'invest' },
  { k: 'parttime', n: '兼职', t: 'i', i: 'parttime' },
  { k: 'redpack', n: '红包', t: 'i', i: 'redpack' },
  { k: 'otherin', n: '其他', t: 'i', i: 'otherin' }
];
const CAT_COLOR = { food:'#FF9F1C', shop:'#FF6B9D', daily:'#3EC5DB', traffic:'#4C8DFF', fruit:'#F2545B', snack:'#F5A623', sport:'#2BC48A', fun:'#A46BFF', phone:'#34C3A6', clothes:'#FF8A3D', beauty:'#FF5FA2', home:'#5B8DEF', elder:'#C08457', social:'#3FB6F0', travel:'#22B8CF', digital:'#6C7BFF', medical:'#EF5B5B', study:'#F2B705', gift:'#FF6F91', repair:'#8E9AAB', express:'#F0A030', favor:'#F58F6F', huabei:'#38BDF8', other:'#9AA0A8', salary:'#35C77E', bonus:'#F5B324', invest:'#EF5350', parttime:'#7C8CFF', redpack:'#F4503D', otherin:'#35C77E' };
function catColor(k){ return '#E0A21B'; }
function hexA0(hex, a){ const n=parseInt(hex.slice(1),16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function catOf(rec) {
  const t = rec.type === 'income' ? 'i' : 'e';
  return CATS.find(c => c.t === t && c.k === rec.cat) || { k: rec.cat, n: rec.cat, i: t === 'i' ? 'otherin' : 'dots', t: t };
}
function catsOf(type) { return CATS.filter(c => c.t === (type === 'income' ? 'i' : 'e')); }

/* ---------------- 工具 ---------------- */
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function todayStr() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function ymOf(str) { return String(str).slice(0, 7); }
function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
function fmt2(n) { return (Math.round(Number(n) * 100) / 100).toFixed(2); }
function fmtTrim(n) { return String(Math.round(Number(n) * 100) / 100); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
function dateLabel(str) {
  const d = new Date(str + 'T00:00:00');
  return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + WEEK[d.getDay()];
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('show'), 1600);
}

/* ---------------- 数据 ---------------- */
const DB_KEY = KEY;
let db = loadDB();
function normalizeDb(d) {
  d = d || {};
  return {
    version: 1,
    updatedAt: Number(d.updatedAt) || 0,
    del: (d.del && typeof d.del === 'object') ? d.del : {},
    settings: {
      budget: Number(d.settings && d.settings.budget) || 0,
      budgets: (d.settings && d.settings.budgets && typeof d.settings.budgets === 'object') ? d.settings.budgets : {},
      catBudgets: (d.settings && d.settings.catBudgets) || {},
      avatar: String((d.settings && d.settings.avatar) || '')
    },
    records: Array.isArray(d.records) ? d.records.filter(r => r && r.amount != null && r.date) : []
  };
}
function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return normalizeDb(JSON.parse(raw));
  } catch (e) { }
  return { version: 1, updatedAt: 0, del: {}, settings: { budget: 0, budgets: {}, catBudgets: {}, avatar: '' }, records: [] };
}
/* 兜底存储：浏览器清 localStorage 时 IndexedDB 有时还能留下 */
const IDB_NAME = 'shark_ledger_idb', IDB_STORE = 'kv';
function idbOpen() {
  return new Promise((res, rej) => {
    try {
      const r = indexedDB.open(IDB_NAME, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(IDB_STORE)) r.result.createObjectStore(IDB_STORE); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    } catch (e) { rej(e); }
  });
}
async function idbPut(v, key) {
  try {
    const d = await idbOpen();
    const tx = d.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(v, key || 'db');
  } catch (e) { }
}
async function idbGet(key) {
  try {
    const d = await idbOpen();
    return await new Promise(res => {
      const q = d.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(key || 'db');
      q.onsuccess = () => res(q.result || null);
      q.onerror = () => res(null);
    });
  } catch (e) { return null; }
}
function saveDB() {
  db.updatedAt = Date.now();
  const raw = JSON.stringify(db);
  try { localStorage.setItem(DB_KEY, raw); } catch (e) { toast('本地存储写入失败'); }
  idbPut(raw);
  if (typeof schedulePush === 'function') schedulePush();
}
function monthRecords(ym) { return db.records.filter(r => ymOf(r.date) === ym); }
function sumBy(list, type) { return list.filter(r => r.type === type).reduce((a, r) => a + Number(r.amount), 0); }

/* ---------------- 页面状态 ---------------- */
const now = new Date();
const S = {
  view: 'list',
  ym: now.getFullYear() + '-' + pad(now.getMonth() + 1),
  scope: 'week',
  stype: 'expense',
  billYear: now.getFullYear(),
  offset: 0,
  budgetEditing: false,
  meCloud: false
};
const SH = { open: false, type: 'expense', cat: 'food', amount: '', note: '', date: todayStr(), editId: null };

/* ---------------- 渲染入口 ---------------- */
const headEl = $('#head'), viewEl = $('#view'), tabbar = $('#tabbar');

function render() {
  document.body.dataset.view = S.view;
  $$('.tab', tabbar).forEach(b => {
    const v = b.dataset.view;
    b.classList.toggle('active', v === S.view || (S.view === 'budget' && v === 'discover'));
  });
  if (S.view === 'list') return renderList();
  if (S.view === 'stats') return renderStats();
  if (S.view === 'discover') return renderBill();
  if (S.view === 'budget') return renderBudget();
  if (S.view === 'me') return renderMe();
}

function setView(v) {
  if (v === 'add') return openSheet();
  S.view = v;
  S.budgetEditing = false;
  render();
  window.scrollTo({ top: 0 });
}

/* ---------------- 明细 ---------------- */
function quickItem(icon, label, go) {
  return '<button class="quick-item" data-go="' + go + '">' + svg(icon) + '<span>' + label + '</span></button>';
}
function budgets() { return (db.settings.budgets = db.settings.budgets || {}); }
function budgetOf(ym) {
  const b = budgets();
  if (b[ym] != null) return Number(b[ym]) || 0;
  return 0;
}
function setBudget(ym, v) { budgets()[ym] = Math.round(v * 100) / 100; }
function budgetTip(expense, ym) {
  const b = budgetOf(ym || S.ym);
  if (!b) return '<span class="budget-tip">未设预算</span>';
  const remain = b - expense;
  if (remain < 0) return '<span class="budget-tip over">超支 ' + fmt2(-remain) + '</span>';
  return '<span class="budget-tip">剩余 ' + fmt2(remain) + '</span>';
}
function renderList() {
  const list = monthRecords(S.ym).filter(r => r.type === 'expense');
  const expense = sumBy(list, 'expense');
  const y = S.ym.slice(0, 4), m = Number(S.ym.slice(5, 7));

  headEl.className = 'head';
  headEl.innerHTML =
    '<div class="head-top"><button class="avatar" data-go="me">' + ((db.settings && db.settings.avatar) ? '<img src="' + db.settings.avatar + '" alt="">' : svg('smile')) + '</button>' +
    '<div class="head-title">小鲨记账</div>' +
    '<button class="head-budget" data-go="budget">' + svg('scroll') + '<span>预算</span></button></div>' +
    '<div class="head-row">' +
    '<div class="ym"><span class="y">' + y + '年</span><button class="m" id="ymBtn">' + m + '月 <i>▾</i></button></div>' +
    '<div class="cols">' +
    '<div class="col"><span class="k">支出</span><span class="v big">' + fmt2(expense) + '</span></div>' +
    '<div class="col"><span class="k">预算</span><span class="v big">' + fmt2(budgetOf(S.ym) || (Number(db.settings.budget) || 0)) + '</span>' +
    budgetTip(expense, S.ym) + '</div>' +
    '</div></div>';

  const groups = {};
  list.forEach(r => { (groups[r.date] = groups[r.date] || []).push(r); });
  const dates = Object.keys(groups).sort((a, b) => b.localeCompare(a));

  let html = '<div style="height:6px"></div>';
  if (!dates.length) {
    html += '<div class="empty">' + svg('empty') + '<p>这个月还没有账目<br>点下面的 ＋ 记一笔</p></div>';
  } else {
    dates.forEach(d => {
      const items = groups[d].slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const e = sumBy(items, 'expense');
      let sumTxt = '支出：' + fmtTrim(e);
      html += '<div class="day-head"><span>' + dateLabel(d) + '</span><span class="sum">' + sumTxt + '</span></div>';
      items.forEach((r, i) => {
        const c = catOf(r);
        html += '<div class="rec-wrap' + (i === items.length - 1 ? ' last' : '') + '" data-wid="' + r.id + '">' +
          '<button class="rec-del" data-del="' + r.id + '">删除</button>' +
          '<div class="rec" data-edit="' + r.id + '">' +
          '<div class="ico" style="color:' + catColor(c.k) + ';background:' + '#F6F6F8' + '">' + svg(c.i) + '</div>' +
          '<div class="mid"><div class="n">' + esc(c.n) + '</div>' +
          (r.note && r.note !== c.n ? '<div class="d">' + esc(r.note) + '</div>' : '') + '</div>' +
          '<div class="amt' + (r.type === 'income' ? ' in' : '') + '">' + (r.type === 'income' ? '+' : '-') + fmtTrim(r.amount) + '</div>' +
          '</div></div>';
      });
    });
  }
  viewEl.innerHTML = html;
}

/* ---------------- 图表 ---------------- */
function scopeData() {
  if (S.scope === 'week') {
    const end = new Date(); end.setHours(0, 0, 0, 0);
    const vals = [], labels = [], keys = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(end); d.setDate(end.getDate() - i);
      const key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      keys.push(key);
      labels.push(pad(d.getDate()));
      vals.push(db.records.filter(r => r.date === key && r.type === 'expense').reduce((a, r) => a + Number(r.amount), 0));
    }
    return { vals, labels, keys, unit: 'day' };
  }
  if (S.scope === 'year') {
    const y = Number(S.ym.slice(0, 4));
    const vals = [], labels = [], keys = [];
    for (let m = 1; m <= 12; m++) {
      const key = y + '-' + pad(m);
      keys.push(key);
      labels.push(pad(m));
      vals.push(db.records.filter(r => ymOf(r.date) === key && r.type === 'expense').reduce((a, r) => a + Number(r.amount), 0));
    }
    return { vals, labels, keys, unit: 'month' };
  }
  const y = Number(S.ym.slice(0, 4)), m = Number(S.ym.slice(5, 7)), n = daysInMonth(y, m);
  const vals = [], labels = [], keys = [];
  for (let d = 1; d <= n; d++) {
    const key = y + '-' + pad(m) + '-' + pad(d);
    keys.push(key);
    labels.push(pad(d));
    vals.push(db.records.filter(r => r.date === key && r.type === 'expense').reduce((a, r) => a + Number(r.amount), 0));
  }
  return { vals, labels, keys, unit: 'day' };
}

function lineChart(vals, avg) {
  const W = 340, H = 190, L = 8, R = 332, T = 12, B = 176;
  const max = Math.max.apply(null, vals.concat([1]));
  const yOf = v => B - (v / max) * (B - T);
  const step = vals.length > 1 ? (R - L) / (vals.length - 1) : 0;
  const pts = vals.map((v, i) => [L + step * i, yOf(v)]);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const ay = yOf(Math.min(avg, max));
  let dots = pts.map(p => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" fill="#fff" stroke="#2b2a24" stroke-width="1.2"/>').join('');
  if (max > 0) {
    for (let i = 0; i < vals.length; i++) {
      if (vals[i] >= max * 0.75) {
        dots += '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="4.2" fill="#ffd60a" stroke="#2b2a24" stroke-width="1.2"/>';
      }
    }
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
    '<line x1="' + L + '" y1="' + ay.toFixed(1) + '" x2="' + R + '" y2="' + ay.toFixed(1) + '" stroke="#dcdfe4" stroke-width="1" stroke-dasharray="4 4"/>' +
    '<path d="' + path + '" fill="none" stroke="#9aa0a8" stroke-width="1.2" stroke-linejoin="round"/>' +
    dots + '</svg>';
}
function xLabels(labels) {
  const n = labels.length || 0;
  if (!n) return '';
  if (n <= 8) return labels.map(l => '<span>' + l + '</span>').join('');
  const cnt = Math.min(6, n);
  const idx = [];
  for (let i = 0; i < cnt; i++) idx.push(Math.round(i * (n - 1) / (cnt - 1)));
  return Array.from(new Set(idx)).map(i => '<span>' + labels[i] + '</span>').join('');
}

function rankHTML(data) {
  const map = {};
  db.records.forEach(r => {
    if (r.type !== 'expense') return;
    const key = data.unit === 'day' ? r.date : ymOf(r.date);
    if (data.keys.indexOf(key) < 0) return;
    map[r.cat] = (map[r.cat] || 0) + Number(r.amount);
  });
  const prev = {};
  if (data.unit === 'month') {
    const py = String(Number(S.ym.slice(0, 4)) - 1);
    db.records.forEach(r => {
      if (r.type === 'expense' && r.date.slice(0, 4) === py) prev[r.cat] = (prev[r.cat] || 0) + Number(r.amount);
    });
  }
  const arr = Object.keys(map).map(k => ({ k, v: map[k], p: prev[k] || 0 })).sort((a, b) => b.v - a.v);
  if (!arr.length) return '<div class="empty" style="padding:30px 24px">' + svg('empty') + '<p>这段时间没有支出</p></div>';
  const total = arr.reduce((a, b) => a + b.v, 0) || 1;
  const maxV = arr[0].v || 1;
  return arr.slice(0, 8).map(o => {
    const c = catOf({ type: 'expense', cat: o.k });
    const pct = o.v / total * 100;
    const up = o.p > 0 && o.v > o.p;
    return '<div class="rank-row">' +
      '<div class="ico" style="color:' + catColor(c.k) + ';background:' + '#F6F6F8' + '">' + svg(c.i) + '</div>' +
      '<div class="mid"><div class="t"><span>' + esc(c.n) + '</span>' + (up ? '<span class="up">↗</span>' : '') + '<span class="pct">' + pct.toFixed(1) + '%</span></div>' +
      '<div class="bar"><i style="width:' + Math.max(4, o.v / maxV * 100).toFixed(1) + '%"></i></div></div>' +
      '<div class="money">' + fmtTrim(o.v) + '</div></div>';
  }).join('');
}

function weekStartOf(d) {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  const wd = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - wd);
  return x;
}
function weekNo(d) {
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (t.getDay() + 6) % 7;
  t.setDate(t.getDate() - day + 3);
  const th = new Date(t.getFullYear(), 0, 4);
  const fd = (th.getDay() + 6) % 7;
  th.setDate(th.getDate() - fd + 3);
  return 1 + Math.round((t - th) / 604800000);
}
function ymdOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function statsPeriod() {
  const n0 = new Date(); n0.setHours(0, 0, 0, 0);
  const keys = [], labels = [];
  if (S.scope === 'week') {
    const ws = weekStartOf(n0); ws.setDate(ws.getDate() - S.offset * 7);
    for (let i = 0; i < 7; i++) { const d = new Date(ws); d.setDate(ws.getDate() + i); keys.push(ymdOf(d)); labels.push(pad(d.getDate())); }
    return { keys: keys, labels: labels, unit: 'day' };
  }
  if (S.scope === 'year') {
    const y = n0.getFullYear() - S.offset;
    for (let m = 1; m <= 12; m++) { keys.push(y + '-' + pad(m)); labels.push(pad(m)); }
    return { keys: keys, labels: labels, unit: 'month' };
  }
  const bs = new Date(n0.getFullYear(), n0.getMonth() - S.offset, 1);
  const dn = daysInMonth(bs.getFullYear(), bs.getMonth() + 1);
  for (let d = 1; d <= dn; d++) { keys.push(bs.getFullYear() + '-' + pad(bs.getMonth() + 1) + '-' + pad(d)); labels.push(pad(d)); }
  return { keys: keys, labels: labels, unit: 'day' };
}
function periodTabs() {
  const n0 = new Date(); const out = [];
  for (let off = 4; off >= 0; off--) {
    let label;
    if (S.scope === 'week') {
      const ws = weekStartOf(n0); ws.setDate(ws.getDate() - off * 7);
      label = off === 0 ? '本周' : weekNo(ws) + '周';
    } else if (S.scope === 'year') {
      label = (n0.getFullYear() - off) + '年';
    } else {
      const d = new Date(n0.getFullYear(), n0.getMonth() - off, 1);
      label = off === 0 ? '本月' : (d.getMonth() + 1) + '月';
    }
    out.push('<button data-off="' + off + '" class="' + (S.offset === off ? 'on' : '') + '">' + label + '</button>');
  }
  return out.join('');
}
function periodValues(p, type) {
  return p.keys.map(k => db.records.reduce((acc, r) => {
    if (r.type !== type) return acc;
    const key = p.unit === 'day' ? r.date : ymOf(r.date);
    return key === k ? acc + Number(r.amount) : acc;
  }, 0));
}
function fmtNum(n) {
  const v = Math.round(Number(n) * 100) / 100;
  const s = String(v).split('.');
  return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (s[1] ? '.' + s[1] : '');
}
function lineChart2(vals) {
  const W = 380, H = 186, L = 12, R = 368, TOP = 18, BASE = 158;
  const n = vals.length || 1;
  const max = Math.max.apply(null, vals.concat([1]));
  const step = n > 1 ? (R - L) / (n - 1) : 0;
  const yOf = v => BASE - (v / max) * (BASE - TOP);
  const pts = vals.map((v, i) => [L + step * i, yOf(v)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  let dots = '';
  pts.forEach((p, i) => {
    const v = vals[i];
    const peak = v > 0 && (i === 0 || v >= vals[i - 1]) && (i === n - 1 || v >= vals[i + 1]);
    dots += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (peak ? 4.6 : 3.6) + '" fill="' + (peak ? '#FFD21E' : '#fff') + '" stroke="#23262b" stroke-width="1.3"/>';
  });
  return '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
    '<line x1="0" y1="' + BASE + '" x2="' + W + '" y2="' + BASE + '" stroke="#eceef1" stroke-width="1"/>' +
    '<path d="' + d + '" fill="none" stroke="#8e949c" stroke-width="1.2" stroke-linejoin="round"/>' + dots + '</svg>';
}
function rank2(p, type) {
  const map = {};
  db.records.forEach(r => {
    if (r.type !== type) return;
    const key = p.unit === 'day' ? r.date : ymOf(r.date);
    if (p.keys.indexOf(key) < 0) return;
    map[r.cat] = (map[r.cat] || 0) + Number(r.amount);
  });
  const arr = Object.keys(map).map(k => ({ k: k, v: map[k] })).sort((a, b) => b.v - a.v);
  const word = type === 'income' ? '收入' : '支出';
  if (!arr.length) return '<div class="empty" style="padding:30px 24px">' + svg('empty') + '<p>这段时间没有' + word + '</p></div>';
  const total = arr.reduce((a, b) => a + b.v, 0) || 1;
  const maxV = arr[0].v || 1;
  return arr.slice(0, 10).map(o => {
    const c = catOf({ type: type, cat: o.k });
    return '<div class="rk-row"><div class="ico" style="color:' + catColor(c.k) + '">' + svg(c.i) + '</div>' +
      '<div class="mid"><div class="row1"><span class="nm">' + esc(c.n) + '</span>' +
      '<span class="pct">' + (o.v / total * 100).toFixed(1) + '%</span>' +
      '<span class="money">' + fmtNum(o.v) + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.max(2, o.v / maxV * 100).toFixed(1) + '%"></i></div></div></div>';
  }).join('');
}
function renderStats() {
  const p = statsPeriod();
  const type = S.stype || 'expense';
  const word = type === 'income' ? '收入' : '支出';
  const vals = periodValues(p, type);
  const total = vals.reduce((a, b) => a + b, 0);
  const avg = vals.length ? total / vals.length : 0;

  headEl.className = 'head stats-head';
  headEl.innerHTML =
    '<div class="head-top"><span style="width:26px"></span><div class="head-title">图表</div><span style="width:26px"></span></div>' +
    '<div class="seg-row">' +
      '<div class="seg">' + [['expense', '支出'], ['income', '收入']].map(x => '<button data-stype="' + x[0] + '" class="' + (type === x[0] ? 'on' : '') + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="seg">' + [['week', '周'], ['month', '月'], ['year', '年']].map(x => '<button data-scope="' + x[0] + '" class="' + (S.scope === x[0] ? 'on' : '') + '">' + x[1] + '</button>').join('') + '</div>' +
    '</div>';

  viewEl.innerHTML =
    '<div class="wtabs">' + periodTabs() + '</div>' +
    '<div class="smeta"><div class="l1">总' + word + '：<b>' + fmtNum(total) + '</b></div>' +
    '<div class="l2">平均值：' + fmtNum(avg) + '</div></div>' +
    '<div class="chart2">' + lineChart2(vals) + '</div>' +
    '<div class="xaxis">' + xLabels(p.labels) + '</div>' +
    '<div class="rank-title">' + word + '排行榜</div>' + rank2(p, type) +
    '<div style="height:24px"></div>';
}

/* ---------------- 账单（年度台账） ---------------- */
function ringHTML(pct) {
  const r = 52, c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, pct));
  const len = c * p;
  return '<div class="ring"><svg viewBox="0 0 124 124" width="124" height="124">' +
    '<circle cx="62" cy="62" r="' + r + '" fill="none" stroke="#f1f2f4" stroke-width="14"/>' +
    '<circle cx="62" cy="62" r="' + r + '" fill="none" stroke="#ffd60a" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + len.toFixed(1) + ' ' + c.toFixed(1) + '"/>' +
    '</svg><div class="center"><span>剩余</span><b>' + Math.round(p * 100) + '%</b></div></div>';
}

function renderBill() {
  const year = String(S.billYear);
  const rows = [];
  let yInc = 0, yExp = 0;
  for (let m = 12; m >= 1; m--) {
    const key = year + '-' + pad(m);
    const list = db.records.filter(r => ymOf(r.date) === key);
    const inc = sumBy(list, 'income'), exp = sumBy(list, 'expense');
    yInc += inc; yExp += exp;
    const bg = budgetOf(key) || (Number(db.settings.budget) || 0);
    rows.push({ m: pad(m) + '月', inc: inc, exp: exp, bal: Math.round((bg - exp) * 100) / 100 });
  }
  const bal = yInc - yExp;

  headEl.className = 'head head-white';
  headEl.innerHTML = '<div class="head-top">' +
    '<button class="year-tab" id="yearBtn">' + year + '年 <i>▾</i></button>' +
    '<div class="head-title strong">小鲨记账</div>' +
    '<span class="head-gap"></span></div>';

  let html = '<div class="bcard">' +
    '<div class="bmark">¥</div>' +
    '<div class="bc-top">结余</div>' +
    '<div class="bc-amt">' + fmtNum(bal) + '</div>' +
    '<div class="bc-row"><span>收入<b>' + fmt2(yInc) + '</b></span><span class="right">支出<b>' + fmt2(yExp) + '</b></span></div></div>' +
    '<div class="btable"><div class="btr bth"><span>月份</span><span>月收入</span><span>月支出</span><span>月结余</span></div>';
  rows.forEach(r => {
    html += '<div class="btr" data-ym="' + year + '-' + r.m.slice(0, 2) + '">' +
      '<span class="m">' + r.m + '</span>' +
      '<span>' + (r.inc ? fmtNum(r.inc) : '0') + '</span>' +
      '<span>' + (r.exp ? fmtNum(r.exp) : '0') + '</span>' +
      '<span>' + (r.bal ? fmtNum(r.bal) : '0') + '</span></div>';
  });
  html += '</div><div style="height:20px"></div>';
  viewEl.innerHTML = html;
}

/* ---------------- 年份选择 ---------------- */
function openYearPick() {
  const base = S.billYear;
  const years = [base + 2, base + 1, base, base - 1, base - 2];
  let box = $('#yearPop');
  if (!box) {
    document.body.insertAdjacentHTML('beforeend', '<div class="mp hidden" id="yearPop"><div class="mp-box"><div class="mp-head"><b>选择年份</b></div><div class="mp-grid" id="yearGrid"></div></div></div>');
    box = $('#yearPop');
    box.addEventListener('click', ev => {
      if (ev.target.id === 'yearPop') box.classList.add('hidden');
      const b = ev.target.closest('#yearGrid button');
      if (b) {
        S.billYear = Number(b.dataset.year);
        box.classList.add('hidden');
        render();
      }
    });
  }
  $('#yearGrid').innerHTML = years.map(y =>
    '<button data-year="' + y + '" class="' + (y === base ? 'on' : '') + '">' + y + '年</button>'
  ).join('');
  box.classList.remove('hidden');
}

/* ---------------- 预算 ---------------- */
function openBudDlg() {
  const m = Number(S.ym.slice(5, 7));
  $('#budDlgTitle').textContent = '设置' + m + '月总预算';
  const inp = $('#budDlgInput');
  inp.value = budgetOf(S.ym) || '';
  $('#budDlg').classList.remove('hidden');
  setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
}
function closeBudDlg() { $('#budDlg').classList.add('hidden'); }

function renderBudget() {
  const list = monthRecords(S.ym);
  const expense = sumBy(list, 'expense');
  const budget = budgetOf(S.ym);
  const remain = budget - expense;
  const pct = budget > 0 ? Math.min(1, Math.max(0, remain / budget)) : 0;
  const y = S.ym.slice(0, 4), m = Number(S.ym.slice(5, 7));

  headEl.className = 'head compact';
  headEl.innerHTML = '<div class="head-top"><button class="avatar" data-go="list" style="font-size:20px">‹</button>' +
    '<div class="head-title" style="letter-spacing:1px">月预算</div>' +
    '<span style="width:26px"></span></div>';

  let html = '<div class="bud-head"><span class="l">' + m + '月总预算</span><span class="r" id="editBudget">编辑</span></div>';
  html += '<div class="ring-wrap" style="padding:0 16px 10px">' + ringHTML(pct) +
    '<div class="btable">' +
    '<div class="row"><span>剩余预算：</span><b>' + fmt2(remain) + '</b></div>' +
    '<div class="row"><span>本月预算：</span><b>' + fmt2(budget) + '</b></div>' +
    '<div class="row"><span>本月支出：</span><b>' + fmt2(expense) + '</b></div>' +
    '</div></div>';

  if (!budget) {
    html += '<div class="empty" style="padding:24px 24px 8px">' + svg('scroll') + '<p>还没有设置本月总预算<br>点上面的「编辑」填一个数字</p></div>';
  }

  // 往月预算：出现过账目或设置过预算的月份
  const ymSet = new Set(Object.keys(budgets()));
  db.records.forEach(r => { if (r.date) ymSet.add(r.date.slice(0, 7)); });
  const months = Array.from(ymSet).filter(k => k !== S.ym).sort((a, b) => b.localeCompare(a));
  html += '<div class="bud-past"><div class="bud-past-title">往月预算</div>';
  if (!months.length) {
    html += '<div class="bud-past-empty">还没有其他月份的记录</div>';
  } else {
    html += months.map(k => {
      const items = monthRecords(k);
      const exp = sumBy(items, 'expense');
      const b = budgetOf(k);
      const rest = b - exp;
      const restTxt = !b ? '未设预算' : (rest < 0 ? '超支 ' + fmt2(-rest) : '剩余 ' + fmt2(rest));
      const cls = !b ? 'muted' : (rest < 0 ? 'over' : 'ok');
      return '<div class="bud-row" data-jump="' + k + '">' +
        '<span class="bm">' + Number(k.slice(0, 4)) + '年' + Number(k.slice(5, 7)) + '月</span>' +
        '<span class="bexp">支出 ' + fmtTrim(exp) + '</span>' +
        '<span class="bbud">' + (b ? '预算 ' + fmtTrim(b) : '—') + '</span>' +
        '<span class="brest ' + cls + '">' + restTxt + '</span></div>';
    }).join('');
  }
  html += '</div>';

  html += '<div style="height:24px"></div>';
  viewEl.innerHTML = html;
}

/* ---------------- 我的 ---------------- */
function avatarHTML(cls) {
  const src = (db.settings && db.settings.avatar) || '';
  if (src) return '<div class="' + cls + ' has-img"><img src="' + src + '" alt="头像"></div>';
  return '<div class="' + cls + '">' + svg('smile') + '</div>';
}
function setAvatar(dataUrl) {
  db.settings.avatar = dataUrl || '';
  db.updatedAt = Date.now();
  saveDB(); render(); cloudSync();
}
function pickAvatar() {
  const inp = document.getElementById('avatarInput');
  if (inp) { inp.value = ''; inp.click(); }
}
function readAvatarFile(file) {
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      const S2 = 240;
      const cv = document.createElement('canvas');
      cv.width = S2; cv.height = S2;
      const ctx = cv.getContext('2d');
      const side = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S2, S2);
      let url = cv.toDataURL('image/jpeg', 0.85);
      if (url.length > 120000) url = cv.toDataURL('image/jpeg', 0.6);
      setAvatar(url);
      toast('头像已更新');
    };
    img.onerror = () => toast('这张图片读不出来，换一张试试');
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
function renderMe() {
  const cnt = db.records.length;
  headEl.className = 'head';
  headEl.innerHTML = '<div class="head-top"><span style="width:26px"></span><div class="head-title">我的</div><span style="width:26px"></span></div>' +
    '<div class="me-head"><button class="me-avatar-wrap" data-avatar="1">' + avatarHTML('me-avatar') + '<span class="me-cam">' + svg('camera') + '</span></button><div><div class="me-name">我</div>' +
    '<div class="me-sub">已记录 ' + cnt + ' 笔 · ' + (cloudCfg ? '已开启云同步' : '数据保存在本机') + '</div></div></div>';

  const cloudRow = '<div class="srow"><div><div class="t">云同步</div><div class="d">' +
    (cloudCfg
      ? (cloudState.busy ? '正在同步…' : '已连接 ' + esc(cloudCfg.repo) + (cloudState.at ? ' · 上次同步 ' + cloudAgo() : '') + (cloudState.msg.indexOf('失败') >= 0 ? ' · ' + esc(cloudState.msg) : ''))
      : '手机和电脑共用一份账，改完自动上传') +
    '</div></div><div class="act">' +
    (cloudCfg
      ? '<button class="btn-line" id="cloudNow">同步</button><button class="btn-line" id="cloudCfgBtn">设置</button>'
      : '<button class="btn-line" id="cloudCfgBtn">开启</button>') +
    '</div></div>' +
    (S.meCloud ? cloudPanelHTML() : '');

  viewEl.innerHTML =
    '<div style="height:8px;background:#f7f8fa"></div>' + cloudRow +
    '<div class="srow"><div><div class="t">版本</div><div class="d">当前 ' + esc(APP_VER) +
      (UPD.msg ? '<span class="upd-msg' + (UPD.err ? ' err' : '') + '">' + esc(UPD.msg) + '</span>' : '，有新版点一下自动更新') +
      '</div></div>' +
    '<div class="act"><button class="upd-btn' + (UPD.busy ? ' busy' : '') + '" id="checkUpd"' + (UPD.busy ? ' disabled' : '') + '>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (UPD.busy ? ' class="spin"' : '') + '>' +
      '<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4.6V11h-6.4"/></svg>' +
      (UPD.busy ? '检查中' : '检查更新') + '</button></div></div>' +
    '<div class="srow"><div><div class="t">备份数据</div><div class="d">导出 JSON 文件，换设备或清缓存后可导入恢复</div></div>' +
    '<div class="act"><button class="btn-line" id="expJson">导出</button><button class="btn-line" id="impJson">导入</button></div></div>' +
    '<div class="srow"><div><div class="t">导出表格</div><div class="d">CSV 格式，可用 Excel / WPS 打开</div></div>' +
    '<div class="act"><button class="btn-line" id="expCsv">下载</button></div></div>' +
    '<div class="srow"><div><div class="t">载入示例数据</div><div class="d">先看看效果，可随时清空</div></div>' +
    '<div class="act"><button class="btn-line" id="demo">载入</button></div></div>' +
    '<div class="tip">小鲨记账 · 参考鲨鱼记账界面<br>数据默认只存本机浏览器，清理缓存会丢失；开启了云同步就存在你自己的私有仓库，打开时自动恢复</div>' +
    '<input type="file" id="fileInput" accept=".json,application/json" class="hidden">' +
    '<input type="file" id="avatarInput" accept="image/*" class="hidden">' +
    '<div style="height:24px"></div>';
}

/* ---------------- 记账面板 ---------------- */
let keepScrollY = 0;
function openSheet(rec) {
  keepScrollY = window.scrollY || 0;
  SH.open = true;
  if (rec) {
    SH.editId = rec.id; SH.type = rec.type; SH.cat = rec.cat;
    SH.amount = String(rec.amount).replace(/\.00$/, '');
    SH.note = (rec.note && rec.note !== catOf(rec).n) ? rec.note : '';
    SH.date = rec.date;
  } else {
    SH.editId = null; SH.type = 'expense'; SH.cat = 'food';
    SH.amount = ''; SH.note = ''; SH.date = todayStr();
  }
  $('#sheet').classList.remove('hidden');
  renderSheet();
}
function closeSheet() {
  SH.open = false;
  $('#sheet').classList.add('hidden');
  if (S.view === 'add') S.view = 'list';
  render();
  window.scrollTo(0, keepScrollY);
}
function renderSheet() {
  $$('#typeTabs button').forEach(b => b.classList.toggle('on', b.dataset.type === SH.type));
  $('#sheetDel').classList.toggle('hidden', !SH.editId);

  $('#sheetCats').innerHTML = catsOf(SH.type).map(c =>
    '<button class="cat' + (c.k === SH.cat ? ' on' : '') + '" data-cat="' + c.k + '"><span class="bubble">' + svgLine(c.i) + '</span><span>' + c.n + '</span></button>'
  ).join('');

  const amtEl = $('#amountNum');
  amtEl.textContent = SH.amount === '' ? '0.00' : SH.amount;
  amtEl.classList.toggle('zero', SH.amount === '');
  const ni = $('#noteInput');
  ni.value = SH.note;
  ni.placeholder = SH.cat ? catOf({ cat: SH.cat, type: SH.type }).n : '';

  const tk = $('.k-friendly');
  if (tk) {
    const label = SH.date === todayStr() ? '今天' : (Number(SH.date.slice(5, 7)) + '/' + Number(SH.date.slice(8, 10)));
    tk.innerHTML = svg('calendar') + label;
  }
}
const DPH = 44;
const DP = { y: 0, m: 0, d: 0, bound: false };
function dpMax(y, m) { return new Date(y, m, 0).getDate(); }
function dpFill(cols) {
  const ys = []; for (let y = DP.y - 6; y <= DP.y + 4; y++) ys.push(y);
  $('#dpY').innerHTML = ys.map(y => '<div class="dp-item" data-v="' + y + '">' + y + '年</div>').join('');
  $('#dpM').innerHTML = Array.from({ length: 12 }, (_, i) => '<div class="dp-item" data-v="' + (i + 1) + '">' + (i + 1) + '月</div>').join('');
  dpDays();
}
function dpDays() {
  const max = dpMax(DP.y, DP.m);
  if (DP.d > max) DP.d = max;
  $('#dpD').innerHTML = Array.from({ length: max }, (_, i) => '<div class="dp-item" data-v="' + (i + 1) + '">' + (i + 1) + '日</div>').join('');
}
function dpCenter() {
  [['#dpY', DP.y], ['#dpM', DP.m], ['#dpD', DP.d]].forEach(([sel, v]) => {
    const col = $(sel); if (!col) return;
    const idx = Array.from(col.children).findIndex(it => Number(it.dataset.v) === v);
    col.scrollTop = Math.max(0, idx) * DPH;
    Array.from(col.children).forEach(it => it.classList.toggle('on', Number(it.dataset.v) === v));
  });
}
function dpBind() {
  if (DP.bound) return; DP.bound = true;
  [['#dpY', 'y'], ['#dpM', 'm'], ['#dpD', 'd']].forEach(([sel, key]) => {
    const col = $(sel);
    col.addEventListener('scroll', () => {
      clearTimeout(col._t);
      col._t = setTimeout(() => {
        const idx = Math.max(0, Math.min(col.children.length - 1, Math.round(col.scrollTop / DPH)));
        const it = col.children[idx]; if (!it) return;
        Array.from(col.children).forEach(x => x.classList.toggle('on', x === it));
        const v = Number(it.dataset.v);
        if (DP[key] === v) return;
        DP[key] = v;
        if (key !== 'd') { dpDays(); dpCenter(); }
      }, 80);
    });
  });
}
function openDatePicker() {
  const p = String(SH.date || todayStr()).split('-');
  DP.y = Number(p[0]); DP.m = Number(p[1]); DP.d = Number(p[2]) || 1;
  dpBind(); dpFill();
  $('#dp').classList.remove('hidden');
  requestAnimationFrame(() => { dpCenter(); });
}
function closeDatePicker() { $('#dp').classList.add('hidden'); }
function pickDate() {
  const inp = document.createElement('input');
  inp.type = 'date';
  inp.value = SH.date;
  inp.style.cssText = 'position:fixed;left:-9999px;top:0';
  document.body.appendChild(inp);
  inp.addEventListener('change', () => {
    if (inp.value) { SH.date = inp.value; renderSheet(); }
    inp.remove();
  });
  inp.addEventListener('blur', () => setTimeout(() => inp.remove(), 400));
  if (inp.showPicker) { try { inp.showPicker(); } catch (e) { inp.click(); } } else inp.click();
}
function lastSeg(expr) {
  const parts = String(expr || '').split(/[+\-]/);
  return parts[parts.length - 1];
}
function evalExpr(expr) {
  const s = String(expr || '').replace(/[+\-]$/, '');
  if (!s) return 0;
  const toks = s.match(/[+\-]?[0-9]*\.?[0-9]+/g) || [];
  let sum = 0;
  toks.forEach(t => { sum += parseFloat(t) || 0; });
  return Math.round(sum * 100) / 100;
}
function keypadPress(k) {
  if (/^[0-9]$/.test(k)) {
    const cur = lastSeg(SH.amount);
    if (k === '0' && cur === '0') return;
    if (cur === '0') SH.amount = SH.amount.slice(0, -1) + k;
    else if (cur.replace('.', '').length >= 8) return;
    else SH.amount += k;
  } else if (k === '.') {
    const cur = lastSeg(SH.amount);
    if (cur.indexOf('.') >= 0) return;
    SH.amount = (SH.amount.endsWith('+') || SH.amount.endsWith('-')) || !SH.amount ? SH.amount + '0.' : SH.amount + '.';
  } else if (k === 'del') {
    SH.amount = SH.amount.slice(0, -1);
  } else if (k === 'plus' || k === 'minus') {
    const op = k === 'plus' ? '+' : '-';
    if (!SH.amount) return;
    if (/[+\-]$/.test(SH.amount)) SH.amount = SH.amount.slice(0, -1) + op;
    else SH.amount += op;
  } else if (k === 'today') {
    openDatePicker(); return;
  } else if (k === 'save') {
    return saveRecord();
  }
  renderSheet();
}
function saveRecord() {
  const amt = evalExpr(SH.amount);
  if (!amt || amt <= 0) { toast('请输入金额'); return; }
  if (!SH.cat) { toast('请选择分类'); return; }
  const noteVal = SH.note.trim() === catOf({ cat: SH.cat, type: SH.type }).n ? '' : SH.note.trim();
  if (SH.editId) {
    const r = db.records.find(x => x.id === SH.editId);
    if (r) { r.type = SH.type; r.amount = Math.round(amt * 100) / 100; r.cat = SH.cat; r.note = noteVal; r.date = SH.date; r.updated = Date.now(); }
  } else {
    db.records.push({ id: 'r' + Date.now() + Math.floor(Math.random() * 900), type: SH.type, amount: Math.round(amt * 100) / 100, cat: SH.cat, note: noteVal, date: SH.date, createdAt: Date.now() });
  }
  saveDB();
  const wasEdit = !!SH.editId;
  const d = SH.date;
  closeSheet();
  S.ym = ymOf(d);
  render();
  toast(wasEdit ? '已保存修改' : '已记一笔');
}
function deleteRecord() {
  if (!SH.editId) return;
  db.del = db.del || {};
  db.del[SH.editId] = Date.now();
  db.records = db.records.filter(r => r.id !== SH.editId);
  saveDB();
  closeSheet();
  render();
  toast('已删除');
}

/* ---------------- 左滑删除 ---------------- */
let swipe = null, swallowClick = 0;
function closeSwipe(except) {
  document.querySelectorAll('.rec-wrap.open').forEach(w => { if (w !== except) w.classList.remove('open'); });
}
let twiceKey = '', twiceAt = 0;
function twiceConfirm(key) {
  const now2 = Date.now();
  if (twiceKey === key && now2 - twiceAt < 4000) { twiceKey = ''; return true; }
  twiceKey = key; twiceAt = now2; return false;
}
function delIds(ids) {
  if (!ids.length) return 0;
  const now = Date.now();
  db.del = db.del || {};
  ids.forEach(id => { db.del[id] = now; });
  db.records = db.records.filter(r => ids.indexOf(r.id) < 0);
  saveDB();
  return ids.length;
}
document.addEventListener('pointerdown', e => {
  const w = e.target.closest('.rec-wrap');
  if (!w) { closeSwipe(null); return; }
  swipe = { w: w, x: e.clientX, y: e.clientY, moved: false, locked: false };
}, { passive: true });
document.addEventListener('pointermove', e => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
  if (!swipe.moved) {
    if (Math.abs(dx) < 8) return;
    if (Math.abs(dy) > Math.abs(dx)) { swipe.locked = true; return; }
    swipe.moved = true;
  }
  if (swipe.locked) return;
  const base = swipe.w.classList.contains('open') ? -78 : 0;
  const t = Math.max(-96, Math.min(0, base + dx));
  const inner = swipe.w.querySelector('.rec');
  inner.style.transition = 'none';
  inner.style.transform = 'translateX(' + t + 'px)';
  if (e.cancelable) e.preventDefault();
}, { passive: false });
document.addEventListener('pointerup', e => {
  if (!swipe) return;
  const w = swipe.w, moved = swipe.moved && !swipe.locked;
  const dx = e.clientX - swipe.x;
  const inner = w.querySelector('.rec');
  if (inner) { inner.style.transition = ''; inner.style.transform = ''; }
  if (moved) {
    swallowClick = Date.now();
    closeSwipe(w);
    const open = w.classList.contains('open') ? dx > -30 : dx < -40;
    if (open) w.classList.add('open');
  }
  swipe = null;
}, { passive: true });

/* ---------------- 月份选择 ---------------- */
let mpYear = Number(S.ym.slice(0, 4));
function openMP() {
  mpYear = Number(S.ym.slice(0, 4));
  drawMP();
  $('#mp').classList.remove('hidden');
}
function drawMP() {
  $('#mpYear').textContent = mpYear;
  $('#mpGrid').innerHTML = Array.from({ length: 12 }, (_, i) => i + 1).map(m => {
    const key = mpYear + '-' + pad(m);
    return '<button data-ym="' + key + '" class="' + (key === S.ym ? 'on' : '') + '">' + m + '月</button>';
  }).join('');
}

/* ---------------- 云同步（GitHub 仓库当云盘） ---------------- */
const CLOUD_KEY = 'shark_ledger_cloud_v1';
let cloudCfg = loadCloudCfg();
const cloudState = { busy: false, at: 0, msg: '' };

function loadCloudCfg() {
  try {
    const d = JSON.parse(localStorage.getItem(CLOUD_KEY) || 'null');
    if (d && d.repo && d.token) return { platform: 'github', repo: d.repo, token: d.token, path: d.path || 'shark-ledger.json', on: d.on !== false };
  } catch (e) { }
  return null;
}
function saveCloudCfg(c) {
  cloudCfg = c;
  try {
    if (c) localStorage.setItem(CLOUD_KEY, JSON.stringify(c));
    else localStorage.removeItem(CLOUD_KEY);
  } catch (e) { }
  try { idbPut(c ? JSON.stringify(c) : '', 'cloud'); } catch (e) { }
}
function b64enc(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 4096) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 4096));
  return btoa(bin);
}
function b64dec(b64) {
  const bin = atob(String(b64).replace(/\s/g, ''));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
function apiFile() {
  const base = cloudCfg.platform === 'github' ? 'https://api.github.com' : 'https://gitee.com/api/v5';
  return base + '/repos/' + cloudCfg.repo + '/contents/' + encodeURIComponent(cloudCfg.path || 'shark-ledger.json');
}
function ghHeaders() {
  return { 'Authorization': 'Bearer ' + cloudCfg.token, 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json' };
}
async function cloudGet() {
  const isGh = cloudCfg.platform === 'github';
  const url = isGh ? apiFile() + '?t=' + Date.now() : apiFile() + '?access_token=' + encodeURIComponent(cloudCfg.token) + '&t=' + Date.now();
  const res = await fetch(url, { headers: isGh ? { 'Authorization': 'Bearer ' + cloudCfg.token, 'Accept': 'application/vnd.github+json' } : { 'Accept': 'application/json' } });
  if (res.status === 404) return null;
  if (res.status === 401 || res.status === 403) throw new Error('Token 无效或没有该仓库权限');
  if (!res.ok) throw new Error('读取失败 ' + res.status);
  const j = await res.json();
  if (Array.isArray(j)) {
    if (!j.length) return null;           // Gitee 对不存在的文件返回空数组
    throw new Error('这个路径是个文件夹，请换一个文件名');
  }
  let data = null;
  if (j.content) { try { data = JSON.parse(b64dec(j.content)); } catch (e) { data = null; } }
  return { sha: j.sha, data: data };
}
async function cloudPut(sha) {
  const isGh = cloudCfg.platform === 'github';
  const payload = { content: b64enc(JSON.stringify(packDb())), message: 'sync ' + new Date().toISOString().slice(0, 19).replace('T', ' ') };
  let res;
  if (isGh) {
    if (sha) payload.sha = sha;
    res = await fetch(apiFile(), { method: 'PUT', headers: ghHeaders(), body: JSON.stringify(payload) });
  } else {
    payload.access_token = cloudCfg.token;
    if (sha) { payload.sha = sha; res = await fetch(apiFile(), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); }
    else { res = await fetch(apiFile(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); }
  }
  if (res.status === 401 || res.status === 403) throw new Error('Token 无写入权限');
  if (res.status === 404) throw new Error('仓库或分支不存在');
  if (!res.ok) { let t = ''; try { t = (await res.text()).slice(0, 60); } catch (e) { } throw new Error('上传失败 ' + res.status + (t ? ' ' + t : '')); }
}
function packDb() {
  return {
    version: 1, updatedAt: db.updatedAt || Date.now(), del: db.del || {},
    settings: { budget: db.settings.budget || 0, budgets: db.settings.budgets || {}, avatar: db.settings.avatar || '' }, records: db.records
  };
}
async function ghGet() {
  const res = await fetch(ghUrl() + '?t=' + Date.now(), { headers: { 'Authorization': 'Bearer ' + cloudCfg.token, 'Accept': 'application/vnd.github+json', 'Cache-Control': 'no-cache' } });
  if (res.status === 404) return null;
  if (res.status === 401 || res.status === 403) throw new Error('Token 无效或无权限');
  if (!res.ok) throw new Error('读取失败 ' + res.status);
  const j = await res.json();
  let data = null;
  if (j.content) { try { data = JSON.parse(b64dec(j.content)); } catch (e) { data = null; } }
  return { sha: j.sha, data: data };
}
async function ghPut(sha) {
  const body = { message: 'sync ' + new Date().toISOString().slice(0, 19).replace('T', ' '), content: b64enc(JSON.stringify(packDb())) };
  if (sha) body.sha = sha;
  const put = await fetch(ghUrl(), { method: 'PUT', headers: ghHeaders(), body: JSON.stringify(body) });
  if (put.status === 401 || put.status === 403) throw new Error('Token 无写入权限');
  if (put.status === 404) throw new Error('仓库不存在或无权限');
  if (!put.ok) throw new Error('上传失败 ' + put.status);
}
async function githubPrepare(token, repo) {
  const H = { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json' };
  const who = await fetch('https://api.github.com/user?t=' + Date.now(), { headers: H });
  if (who.status === 401) throw new Error('令牌无效');
  if (!who.ok) throw new Error('读取 GitHub 账号失败 ' + who.status);
  const me = await who.json();
  const login = me.login;
  if (!login) throw new Error('读取 GitHub 账号失败');
  let name = repo ? repo.split('/').pop() : 'ledger-data';
  const full = login + '/' + name;
  const chk = await fetch('https://api.github.com/repos/' + full + '?t=' + Date.now(), { headers: H });
  if (chk.status === 404) {
    const mk = await fetch('https://api.github.com/user/repos', {
      method: 'POST', headers: H,
      body: JSON.stringify({ name: name, private: true, auto_init: true, description: '小鲨记账 云备份' })
    });
    if (!mk.ok) {
      let msg = '';
      try { const j = await mk.json(); msg = j.message || ''; } catch (e) { }
      throw new Error('创建仓库失败 ' + mk.status + (msg ? '：' + msg : ''));
    }
  } else if (!chk.ok) {
    throw new Error('检查仓库失败 ' + chk.status);
  }
  return full;
}
async function giteePrepare(token, repo) {
  const tk = encodeURIComponent(token);
  const who = await fetch('https://gitee.com/api/v5/user?access_token=' + tk + '&t=' + Date.now());
  if (who.status === 401 || who.status === 403) throw new Error('令牌无效，或者权限不够（要勾 projects）');
  if (!who.ok) throw new Error('读取 Gitee 账号失败 ' + who.status);
  const me = await who.json();
  const login = me.login || me.name;
  if (!login) throw new Error('读取 Gitee 账号失败');
  let name = repo ? repo.split('/').pop() : 'ledger-data';
  const full = login + '/' + name;
  const chk = await fetch('https://gitee.com/api/v5/repos/' + full + '?access_token=' + tk + '&t=' + Date.now());
  if (chk.status === 404) {
    const mk = await fetch('https://gitee.com/api/v5/user/repos', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ access_token: token, name: name, private: true, auto_init: true, description: '小鲨记账 云备份' })
    });
    if (!mk.ok) {
      let msg = '';
      try { const j = await mk.json(); msg = j.message || ''; } catch (e) { }
      throw new Error('创建仓库失败 ' + mk.status + (msg ? '：' + msg : ''));
    }
  } else if (!chk.ok) {
    throw new Error('检查仓库失败 ' + chk.status);
  }
  return full;
}
function mergeDb(local, remote) {
  const map = new Map();
  (local.records || []).concat((remote && remote.records) || []).forEach(r => {
    if (!r || !r.id) return;
    const p = map.get(r.id);
    const t = r.updated || r.createdAt || 0;
    const pt = p ? (p.updated || p.createdAt || 0) : -1;
    if (!p || t > pt) map.set(r.id, r);
  });
  const del = Object.assign({}, local.del || {});
  Object.keys((remote && remote.del) || {}).forEach(id => { del[id] = Math.max(Number(del[id]) || 0, Number(remote.del[id]) || 0); });
  const records = [...map.values()].filter(r => {
    const t = del[r.id];
    return !(t && t >= (r.updated || r.createdAt || 0));
  }).sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
  const remoteNewer = (remote && remote.updatedAt || 0) > (local.updatedAt || 0);
  return {
    version: 1, updatedAt: Date.now(), del: del,
    settings: {
      budget: remoteNewer ? Number(remote.settings && remote.settings.budget) || 0 : Number(local.settings.budget) || 0,
      budgets: Object.assign({}, (remoteNewer ? (remote.settings && remote.settings.budgets) || {} : {}), (local.settings.budgets || {}), {}),
      catBudgets: local.settings.catBudgets || {},
      avatar: (local.settings.avatar || '').length >= (String((remote.settings && remote.settings.avatar) || '')).length ? (local.settings.avatar || '') : (remote.settings.avatar || '')
    },
    records: records
  };
}
let syncing = false;
async function cloudSync(silent) {
  if (!cloudCfg || !cloudCfg.on || syncing) return;
  syncing = true;
  cloudState.busy = true; cloudState.msg = '同步中…';
  if (S.view === 'me') render();
  try {
    const remote = await cloudGet();
    const sig = x => x.records.length + '/' + x.records.reduce((a, r) => a + Number(r.amount), 0).toFixed(2);
    if (!remote) {
      await cloudPut(null);
    } else {
      const before = sig(db);
      const merged = mergeDb(db, remote.data);
      const changed = sig(merged) !== before;
      db = merged;
      localStorage.setItem(DB_KEY, JSON.stringify(db));
      await cloudPut(remote.sha);
      if (changed) { render(); toast('云端有新账目，已合并'); }
    }
    cloudState.at = Date.now(); cloudState.msg = '已同步';
  } catch (e) {
    cloudState.msg = '同步失败：' + (e.message || e);
    if (!silent) toast(cloudState.msg);
  } finally {
    syncing = false; cloudState.busy = false;
    if (S.view === 'me') render();
  }
}
function schedulePush() {
  if (!cloudCfg || !cloudCfg.on || syncing) return;
  clearTimeout(schedulePush._t);
  schedulePush._t = setTimeout(() => cloudSync(true), 3500);
}
function cloudAgo() {
  if (!cloudState.at) return '';
  const d = new Date(cloudState.at);
  return pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function cloudPanelHTML() {
  const c = cloudCfg || {};
  return '<div class="cloud-box">' +
    '<div class="c-line"><label>平台</label><div class="c-static">GitHub（与网页同源）</div></div>' +
    '<div class="c-line"><label>令牌</label><input id="cToken" type="password" placeholder="粘贴 GitHub 令牌" value="' + esc(c.token || '') + '"></div>' +
    '<div class="c-line"><label>仓库名</label><input id="cRepo" placeholder="留空自动创建 ledger-data" value="' + esc(c.repo ? c.repo.split('/').pop() : '') + '"></div>' +
    '<div class="c-acts"><button class="btn-primary" id="cSave">连接并同步</button>' + (cloudCfg ? '<button class="btn-line" id="cOff">断开</button>' : '') + '</div>' +
    '<div class="c-help">只差一个令牌：GitHub → Settings → Developer settings → Personal access tokens → Generate new token，勾选 <b>repo</b> 后复制粘贴过来。<br>仓库会自动在你的账号下建一个私有仓库（默认叫 ledger-data），不用自己建、也不用填用户名。</div>' +
    '</div>';
}

/* ---------------- 导入导出 ---------------- */
function download(name, text, type) {
  const blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
function exportJson() {
  download('小鲨记账-备份-' + todayStr() + '.json', JSON.stringify(db, null, 2), 'application/json');
  toast('已导出备份');
}
function exportCsv() {
  const rows = [['日期', '类型', '分类', '金额', '备注']];
  db.records.slice().sort((a, b) => b.date.localeCompare(a.date)).forEach(r => {
    rows.push([r.date, r.type === 'income' ? '收入' : '支出', catOf(r).n, r.amount, r.note || '']);
  });
  const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  download('小鲨记账-' + todayStr() + '.csv', csv, 'text/csv;charset=utf-8');
  toast('已导出表格');
}

/* ---------------- 演示数据 ---------------- */
function loadDemo() {
  const y = now.getFullYear(), m = now.getMonth() + 1;
  const mk = (d, type, cat, amount, note) => ({
    id: 'd' + Math.random().toString(36).slice(2, 9),
    type: type, cat: cat, amount: amount, note: note || '',
    date: y + '-' + pad(m) + '-' + pad(d),
    createdAt: Date.now() - Math.floor(Math.random() * 1e7)
  });
  db.records = db.records.concat([
    mk(17, 'expense', 'food', 83.4, '外卖'), mk(17, 'expense', 'food', 6, '豆浆'), mk(17, 'expense', 'food', 28, '午饭'),
    mk(14, 'expense', 'clothes', 70, '袜子'), mk(14, 'expense', 'clothes', 733, '羽绒服'), mk(14, 'expense', 'food', 92, ''), mk(14, 'expense', 'food', 3, ''), mk(14, 'expense', 'express', 7, ''),
    mk(11, 'expense', 'home', 950, '房租'), mk(11, 'expense', 'daily', 15.7, '纸巾'),
    mk(9, 'expense', 'traffic', 12, '地铁'), mk(9, 'expense', 'snack', 22.5, ''),
    mk(10, 'income', 'salary', 8000, '月薪'),
    mk(5, 'expense', 'beauty', 56, '面膜'), mk(5, 'expense', 'phone', 98, '话费'),
    mk(2, 'expense', 'fruit', 32.8, '车厘子'), mk(2, 'expense', 'fun', 45, '电影')
  ]);
  if (!budgetOf(y + '-' + pad(m))) setBudget(y + '-' + pad(m), 3000);
  saveDB();
  render();
  toast('示例数据已载入');
}

/* ---------------- 事件 ---------------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (swallowClick && Date.now() - swallowClick < 350) { swallowClick = 0; return; }

  const tab = t.closest('.tab');
  if (tab) return setView(tab.dataset.view);

  const go = t.closest('[data-go]');
  if (go) {
    const g = go.dataset.go;
    if (g === 'asset') return toast('资产管家：下个版本上线');
    if (g === 'cash') return toast('购物返现：下个版本上线');
    return setView(g);
  }

  if (t.closest('[data-avatar]')) return pickAvatar();

  if (t.closest('#ymBtn')) return openMP();
  if (t.closest('#yearBtn')) return openYearPick();
  const billRow = t.closest('.btable .btr[data-ym]');
  if (billRow) {
    S.ym = billRow.dataset.ym;
    S.view = 'list';
    return render();
  }

  const delBtn = t.closest('[data-del]');
  if (delBtn) {
    const id = delBtn.dataset.del;
    const r = db.records.find(x => x.id === id);
    delIds([id]);
    render();
    toast(r ? '已删除「' + catOf(r).n + ' ' + fmtTrim(r.amount) + '」' : '已删除');
    return;
  }

  const rec = t.closest('[data-edit]');
  if (rec) {
    const wrapEl = rec.closest('.rec-wrap');
    if (wrapEl && wrapEl.classList.contains('open')) { wrapEl.classList.remove('open'); return; }
  }
  if (rec) {
    const r = db.records.find(x => x.id === rec.dataset.edit);
    if (r) openSheet(r);
    return;
  }
  const cat = t.closest('#sheetCats .cat');
  if (cat) { SH.cat = cat.dataset.cat; return renderSheet(); }

  const typeBtn = t.closest('#typeTabs button');
  if (typeBtn) {
    const nt = typeBtn.dataset.type;
    if (nt !== SH.type) { SH.type = nt; SH.cat = ''; }
    return renderSheet();
  }

  const key = t.closest('#keypad button');
  if (key) return keypadPress(key.dataset.key);

  if (t.closest('#sheetCancel')) return closeSheet();
  if (t.closest('#sheetDel')) return deleteRecord();

  const stBtn = t.closest('[data-stype]');
  if (stBtn) { S.stype = stBtn.dataset.stype; return render(); }

  const scopeBtn = t.closest('.seg button[data-scope]');
  if (scopeBtn) {
    S.scope = scopeBtn.dataset.scope;
    S.offset = 0;
    S.ym = now.getFullYear() + '-' + pad(now.getMonth() + 1);
    return render();
  }

  const offBtn = t.closest('.wtabs button');
  if (offBtn) {
    S.offset = Number(offBtn.dataset.off);
    if (S.scope === 'year') {
      S.ym = (now.getFullYear() - S.offset) + '-' + pad(now.getMonth() + 1);
    } else {
      const d = new Date(now.getFullYear(), now.getMonth() - S.offset, 1);
      S.ym = d.getFullYear() + '-' + pad(d.getMonth() + 1);
    }
    return render();
  }

  const mpBtn = t.closest('#mpGrid button');
  if (mpBtn) {
    S.ym = mpBtn.dataset.ym;
    $('#mp').classList.add('hidden');
    render();
    return;
  }
  const yBtn = t.closest('#mp [data-y]');
  if (yBtn) { mpYear += Number(yBtn.dataset.y); return drawMP(); }
  if (t.id === 'mp') return $('#mp').classList.add('hidden');

  const jump = t.closest('[data-jump]');
  if (jump) { S.ym = jump.dataset.jump; S.budgetEditing = false; S.view = 'list'; return render(); }
  if (t.closest('#dpCancel')) return closeDatePicker();
  if (t.closest('#dpOk')) {
    SH.date = DP.y + '-' + pad(DP.m) + '-' + pad(DP.d);
    closeDatePicker(); renderSheet(); return;
  }
  if (t.closest('#editBudget')) return openBudDlg();
  if (t.closest('#budDlgCancel')) return closeBudDlg();
  if (t.closest('#budDlgSave')) {
    const v = parseFloat($('#budDlgInput').value);
    setBudget(S.ym, isNaN(v) || v < 0 ? 0 : v);
    saveDB(); closeBudDlg(); render(); return toast('总预算已保存');
  }

  if (t.closest('#cloudCfgBtn')) { S.meCloud = !S.meCloud; return render(); }
  if (t.closest('#cloudNow')) return cloudSync(false);
  if (t.closest('#cOff')) {
    if (!confirm('断开云同步？本机数据保留，但不再自动上传。')) return;
    saveCloudCfg(null); cloudState.at = 0; cloudState.msg = ''; render(); return toast('已断开云同步');
  }
  if (t.closest('#cSave')) {
    const token = ($('#cToken').value || '').trim();
    let repo = ($('#cRepo').value || '').trim().replace(/^https?:\/\/(gitee|github)\.com\//, '').replace(/\/$/, '');
    const path = 'shark-ledger.json';
    if (!token) return toast('请先粘贴 GitHub 令牌');
    if (repo && repo.indexOf('/') < 0) repo = '/' + repo;
    S.meCloud = false;
    render();
    toast('正在连接 GitHub…');
    (async () => {
      try {
        const r = await githubPrepare(token, repo);
        saveCloudCfg({ platform: 'github', repo: r, token: token, path: path, on: true });
        cloudSync(false);
      } catch (e) {
        toast(e.message || String(e));
        S.meCloud = true;
        render();
      }
    })();
    return;
  }
  if (t.closest('#checkUpd')) return checkUpdate(false);
  if (t.closest('#expJson')) return exportJson();
  if (t.closest('#expCsv')) return exportCsv();
  if (t.closest('#impJson')) { const f = $('#fileInput'); if (f) return f.click(); }
  if (t.closest('#demo')) return loadDemo();
  if (t.closest('#clear')) {
    if (!confirm('确定清空全部账目？此操作不可恢复。')) return;
    const del = Object.assign({}, db.del || {});
    db.records.forEach(r => { del[r.id] = Date.now(); });
    db = { version: 1, updatedAt: Date.now(), del: del, settings: { budget: db.settings.budget || 0, budgets: db.settings.budgets || {}, catBudgets: db.settings.catBudgets || {}, avatar: db.settings.avatar || '' }, records: [] };
    saveDB(); render(); return toast('已清空');
  }
});

document.addEventListener('input', e => {
  if (e.target && e.target.id === 'noteInput') SH.note = e.target.value;
});

document.addEventListener('change', e => {
  if (e.target && e.target.id === 'avatarInput') { readAvatarFile(e.target.files && e.target.files[0]); return; }
  if (!e.target || e.target.id !== 'fileInput') return;
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const d = JSON.parse(fr.result);
      if (!d || !Array.isArray(d.records)) throw new Error('bad');
      db = {
        version: 1,
        settings: {
      budget: Number(d.settings && d.settings.budget) || 0,
      budgets: (d.settings && d.settings.budgets && typeof d.settings.budgets === 'object') ? d.settings.budgets : {},
      catBudgets: (d.settings && d.settings.catBudgets) || {}
    },
        records: d.records.filter(r => r && r.amount != null && r.date).map(r => ({
          id: r.id || 'r' + Date.now() + Math.random().toString(36).slice(2, 6),
          type: r.type === 'income' ? 'income' : 'expense',
          amount: Math.round(Number(r.amount) * 100) / 100,
          cat: r.cat || 'other', note: r.note || '', date: r.date, createdAt: r.createdAt || Date.now()
        }))
      };
      saveDB(); render(); toast('导入成功，共 ' + db.records.length + ' 笔');
    } catch (err) { toast('文件格式不正确'); }
    e.target.value = '';
  };
  fr.readAsText(f);
});

/* ---------------- 检查更新 ---------------- */
const APP_VER = (document.querySelector('meta[name="app-version"]') || {}).content || 'dev';
const UPD = { busy: false, msg: '', err: false };
async function fetchRemoteVer() {
  const url = location.pathname + '?v=' + Date.now();
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('网络 ' + res.status);
  const txt = await res.text();
  const m = txt.match(/name="app-version" content="([^"]+)"/);
  return m ? m[1] : '';
}
function forceReload() {
  const u = new URL(location.href);
  u.searchParams.set('u', Date.now());
  location.replace(u.toString());
}
function updRefresh() { if (S.view === 'me') render(); }
async function checkUpdate(silent) {
  if (UPD.busy) return;
  if (!silent) { UPD.busy = true; UPD.msg = ''; UPD.err = false; updRefresh(); }
  try {
    const v = await fetchRemoteVer();
    if (!v) {
      UPD.busy = false; UPD.err = true; UPD.msg = '没读到版本信息'; updRefresh();
      if (!silent) toast(UPD.msg);
      return;
    }
    if (v === APP_VER) {
      UPD.busy = false; UPD.err = false; UPD.msg = '已是最新版本'; updRefresh();
      if (!silent) toast('已是最新版本');
      return;
    }
    if (silent) {
      if (sessionStorage.getItem('shark_updated_to') === v) return;
      sessionStorage.setItem('shark_updated_to', v);
    }
    UPD.busy = false; UPD.err = false; UPD.msg = '发现新版本 ' + v + '，正在更新…'; updRefresh();
    toast('发现新版本，正在更新…');
    setTimeout(forceReload, 900);
  } catch (e) {
    UPD.busy = false; UPD.err = true; UPD.msg = '检查失败，请检查网络'; updRefresh();
    if (!silent) toast('检查更新失败：' + (e.message || e));
  }
}

/* ---------------- 启动 ---------------- */
(async function boot() {
  if (!cloudCfg) {
    const alt = await idbGet('cloud');
    if (alt) {
      try { saveCloudCfg(JSON.parse(alt)); } catch (e) { }
    }
  }
  if (!db.records.length) {
    const alt = await idbGet();
    if (alt) {
      try {
        const d = normalizeDb(JSON.parse(alt));
        if (d.records.length) { db = d; try { localStorage.setItem(DB_KEY, alt); } catch (e) { } }
      } catch (e) { }
    }
  }
  render();
  if (cloudCfg && cloudCfg.on) setTimeout(() => cloudSync(true), 600);
  setTimeout(() => checkUpdate(true), 2500);
})();
