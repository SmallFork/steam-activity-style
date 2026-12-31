// ==UserScript==
// @name         Steam 好友动态 - 现代样式美化
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  美化Steam好友动态页面样式，左侧动态占满宽度，好友列表悬浮面板
// @author       SmallFork
// @match        https://steamcommunity.com/id/*/home/
// @match        https://steamcommunity.com/id/*/home
// @match        https://steamcommunity.com/profiles/*/home/
// @match        https://steamcommunity.com/profiles/*/home
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(function() {
'use strict';

const CSS = `.pagecontent,.bluebg{background:linear-gradient(180deg,#1b2838 0%,#171a21 100%)!important}
#blotter_page{display:block!important;padding:0!important;max-width:940px!important;margin:0 auto!important}
.blotter_content,#blotter_content{float:none!important;width:auto!important;min-width:0!important;max-width:none!important;padding:0 16px!important;box-sizing:border-box!important}
#friendactivity_right_column{display:none!important}
.blotter_block,.blotter_status_entry,.blotter_eventsblock,.friend_activity_header{margin-left:0!important;margin-right:0!important}
.blotter_daily_rollup_line>span{max-width:none!important}
.blotter_page_title h1{font-size:28px!important;font-weight:700!important;color:#fff!important;margin-bottom:20px!important}
.friend_activity_header{padding:20px!important;background:rgba(23,26,33,.6)!important;border-radius:12px!important;margin-bottom:16px!important}
.blotter_block{background:rgba(23,26,33,.8)!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.06)!important;margin-bottom:16px!important;overflow:hidden!important;box-shadow:0 2px 12px rgba(0,0,0,.2)!important;transition:all .3s ease!important}
.blotter_block:hover{transform:translateY(-4px)!important;box-shadow:0 8px 24px rgba(0,0,0,.4)!important;border-color:rgba(102,192,244,.2)!important}
.blotter_author_block{padding:14px 16px!important;background:rgba(0,0,0,.2)!important}
.blotter_avatar_holder .playerAvatar{border-radius:8px!important;box-shadow:0 2px 8px rgba(0,0,0,.3)!important}
.blotter_avatar_holder .playerAvatar img{border-radius:8px!important}
.blotter_author_block a[data-miniprofile]{font-size:14px!important;font-weight:600!important;color:#66c0f4!important}
.blotter_author_block a[data-miniprofile]:hover{color:#fff!important}
.blotter_screenshot{border-radius:0!important;border:none!important}
.blotter_screenshot_image{border-radius:0!important;overflow:hidden!important}
.blotter_screenshot_image img{transition:transform .3s ease!important}
.blotter_block:hover .blotter_screenshot_image img{transform:scale(1.03)!important}
.blotter_screenshot_title{padding:12px 16px!important;font-size:13px!important;color:#c7d5e0!important;line-height:1.5!important;background:rgba(0,0,0,.1)!important}
.blotter_screenshot_gallery_image{border-radius:8px!important;margin:4px!important}
.blotter_gamepurchase{border:none!important}
.blotter_gamepurchase_content{padding:16px!important;display:flex!important;flex-wrap:wrap!important;gap:8px!important}
.blotter_gamepurchase_logo{border-radius:8px!important;overflow:hidden!important;transition:transform .2s ease!important;box-shadow:0 2px 8px rgba(0,0,0,.3)!important}
.blotter_gamepurchase_logo:hover{transform:scale(1.05)!important}
.blotter_gamepurchase_logo img{border-radius:8px!important}
.blotter_gamepurchase_logo.single_item{width:200px!important}
.plus_block{background:rgba(255,255,255,.05)!important;border-radius:8px!important;color:#8f98a0!important;font-weight:600!important}
.blotter_gamepurchase_details{padding:12px 16px!important;font-size:12px!important;color:#8f98a0!important}
.blotter_recommendation{padding:16px!important}
.blotter_recommendation_game{display:flex!important;align-items:center!important;gap:12px!important;margin-bottom:12px!important}
.blotter_recommendation_game img{border-radius:8px!important}
.blotter_recommendation_game_name{font-size:15px!important;font-weight:600!important;color:#fff!important}
.blotter_recommendation_rating{display:flex!important;align-items:center!important;gap:8px!important;margin-bottom:10px!important}
.blotter_recommendation_rating img{width:24px!important;height:24px!important}
.blotter_recommendation_desc{font-size:13px!important;color:#c7d5e0!important;line-height:1.6!important;padding:12px!important;background:rgba(0,0,0,.15)!important;border-radius:8px!important}
.blotter_workshopitempublished{border:none!important}
.blotter_workshopitem{padding:16px!important}
.dynamiclink_box{border-radius:8px!important;overflow:hidden!important;background:rgba(0,0,0,.3)!important;border:1px solid rgba(255,255,255,.06)!important;transition:all .2s ease!important}
.dynamiclink_box:hover{border-color:rgba(102,192,244,.3)!important}
.dynamiclink_preview{border-radius:8px 8px 0 0!important}
.dynamiclink_content{padding:12px!important}
.dynamiclink_name{font-size:14px!important;font-weight:600!important;color:#fff!important}
.dynamiclink_type{font-size:12px!important;color:#8f98a0!important}
.dynamiclink_author{font-size:12px!important;color:#c7d5e0!important}
.dynamiclink_authorname{color:#66c0f4!important}
.dynamiclink_description{font-size:12px!important;color:#8f98a0!important;margin-top:8px!important}
.blotter_control_container{padding:12px 16px!important;background:rgba(0,0,0,.15)!important;border-top:1px solid rgba(255,255,255,.05)!important}
.btn_grey_grey,.btn_grey_white_innerfade{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:6px!important;color:#c7d5e0!important;transition:all .2s ease!important}
.btn_grey_grey:hover,.btn_grey_white_innerfade:hover{background:rgba(255,255,255,.15)!important;color:#fff!important;border-color:rgba(255,255,255,.2)!important}
.ico16.thumb_up{filter:brightness(1.2)!important}
.blotter_voters_names{font-size:12px!important;color:#8f98a0!important}
.blotter_voters_names a{color:#66c0f4!important}
.blotter_comment_thread{background:rgba(0,0,0,.1)!important;border-radius:8px!important;margin:12px 16px!important}
.commentthread_area{background:transparent!important;border:none!important}
.commentthread_textarea{background:rgba(0,0,0,.4)!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:8px!important;color:#fff!important;font-size:13px!important;padding:10px 12px!important;height:60px!important;min-height:60px!important;max-height:150px!important;resize:vertical!important;box-sizing:border-box!important}
.commentthread_textarea:focus{border-color:rgba(102,192,244,.5)!important;box-shadow:inset 0 0 0 1px rgba(102,192,244,.3)!important}
.btn_green_white_innerfade{background:linear-gradient(135deg,#4caf50 0%,#3d8b40 100%)!important;border-radius:6px!important;font-weight:500!important}
.blotter_day{margin-top:20px!important}
.blotter_day_header{display:flex!important;align-items:center!important;padding:10px 16px!important;background:rgba(0,0,0,.3)!important;border-radius:8px!important;margin-bottom:12px!important}
.blotter_day_header h2{font-size:14px!important;font-weight:600!important;color:#8f98a0!important}
.blotter_status_entry{background:rgba(23,26,33,.8)!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.06)!important;padding:12px!important;margin-bottom:16px!important;box-sizing:border-box!important}
#blotter_statuspost_textarea{background:rgba(0,0,0,.4)!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:8px!important;color:#fff!important;font-size:14px!important;padding:12px!important;height:80px!important;min-height:80px!important;max-height:200px!important;resize:vertical!important;box-sizing:border-box!important}
#blotter_statuspost_textarea:focus{border-color:rgba(102,192,244,.5)!important;box-shadow:inset 0 0 0 1px rgba(102,192,244,.3)!important}
.blotter_appselect{background:rgba(255,255,255,.05)!important;border-radius:6px!important;border:1px solid rgba(255,255,255,.1)!important}
.blotter_status_submit_ctn{display:flex!important;align-items:center!important;gap:10px!important;justify-content:flex-end!important}
.blotter_eventsblock{background:rgba(23,26,33,.6)!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important;margin-bottom:16px!important}
.blotter_eventsblock_title{font-size:14px!important;font-weight:600!important;color:#fff!important;margin-bottom:12px!important}
.blotter_screenshot_fullscreen{background:rgba(0,0,0,.95)!important}
.blotter_screenshot_fullscreen img{border-radius:8px!important;max-width:95vw!important;max-height:90vh!important}
#sf-friend-btn{position:fixed!important;bottom:30px!important;right:30px!important;width:56px!important;height:56px!important;border-radius:50%!important;background:linear-gradient(135deg,#66c0f4 0%,#4a9bc7 100%)!important;border:none!important;cursor:pointer!important;z-index:9999!important;box-shadow:0 4px 20px rgba(102,192,244,.4)!important;transition:all .3s ease!important;display:flex!important;align-items:center!important;justify-content:center!important}
#sf-friend-btn:hover{transform:scale(1.1)!important;box-shadow:0 6px 25px rgba(102,192,244,.5)!important}
#sf-friend-btn svg{width:28px!important;height:28px!important;fill:#fff!important}
#sf-friend-panel{position:fixed!important;bottom:100px!important;right:30px!important;width:300px!important;max-height:70vh!important;background:rgba(23,26,33,.95)!important;border-radius:16px!important;border:1px solid rgba(255,255,255,.1)!important;box-shadow:0 8px 40px rgba(0,0,0,.5)!important;z-index:9998!important;overflow:hidden!important;opacity:0!important;visibility:hidden!important;transform:translateY(20px) scale(.95)!important;transition:all .3s ease!important}
#sf-friend-panel.open{opacity:1!important;visibility:visible!important;transform:translateY(0) scale(1)!important}
.sf-panel-header{padding:16px!important;background:rgba(0,0,0,.3)!important;border-bottom:1px solid rgba(255,255,255,.06)!important;display:flex!important;align-items:center!important;justify-content:space-between!important}
.sf-panel-title{font-size:16px!important;font-weight:600!important;color:#fff!important}
.sf-panel-close{width:28px!important;height:28px!important;border-radius:50%!important;background:rgba(255,255,255,.1)!important;border:none!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;transition:all .2s!important}
.sf-panel-close:hover{background:rgba(255,255,255,.2)!important}
.sf-panel-close svg{width:14px!important;height:14px!important;fill:#c7d5e0!important}
.sf-panel-content{padding:12px!important;max-height:calc(70vh - 60px)!important;overflow-y:auto!important}
.sf-panel-content::-webkit-scrollbar{width:6px!important}
.sf-panel-content::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2)!important;border-radius:3px!important}
.sf-friend-item{display:flex!important;align-items:center!important;gap:12px!important;padding:10px!important;border-radius:10px!important;background:rgba(255,255,255,.03)!important;margin-bottom:8px!important;transition:all .2s ease!important;cursor:pointer!important}
.sf-friend-item:hover{background:rgba(255,255,255,.08)!important}
.sf-friend-avatar{width:40px!important;height:40px!important;border-radius:8px!important;position:relative!important}
.sf-friend-avatar img{width:100%!important;height:100%!important;border-radius:8px!important;object-fit:cover!important}
.sf-friend-frame{position:absolute!important;inset:-6px!important;pointer-events:none!important}
.sf-friend-frame img{width:100%!important;height:100%!important}
.sf-friend-info{flex:1!important;min-width:0!important}
.sf-friend-name{font-size:14px!important;font-weight:500!important;color:#66c0f4!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
.sf-friend-status{font-size:12px!important;color:#8f98a0!important}
.sf-status-dot{width:10px!important;height:10px!important;border-radius:50%!important}
.sf-dot-online{background:#4caf50!important}
.sf-dot-offline{background:#8f98a0!important}
.sf-dot-ingame{background:#66c0f4!important}
.sf-own-item{background:rgba(102,192,244,.1)!important;border:1px solid rgba(102,192,244,.2)!important}
.sf-action-btn{display:flex!important;align-items:center!important;justify-content:center!important;padding:12px!important;margin-top:8px!important;border-radius:8px!important;background:rgba(255,255,255,.05)!important;color:#c7d5e0!important;font-size:14px!important;cursor:pointer!important;transition:all .2s ease!important}
.sf-action-btn:hover{background:rgba(102,192,244,.15)!important;color:#66c0f4!important}
.sf-stats-block{padding:10px!important;margin:8px 0!important;background:rgba(255,255,255,.05)!important;border-radius:8px!important;font-size:13px!important;color:#c7d5e0!important;text-align:center!important}
.sf-section-title{padding:12px 8px 8px!important;font-size:13px!important;font-weight:600!important;color:#8f98a0!important;border-top:1px solid rgba(255,255,255,.06)!important;margin-top:8px!important}
.sf-ingame{color:#66c0f4!important}
.sf-view-all{padding:10px!important;text-align:center!important;font-size:12px!important;color:#66c0f4!important;cursor:pointer!important}
.sf-view-all:hover{color:#fff!important}
.sf-menu-item{display:flex!important;align-items:center!important;padding:8px 12px!important;border-radius:6px!important;background:rgba(255,255,255,.03)!important;color:#c7d5e0!important;font-size:13px!important;cursor:pointer!important;transition:all .2s ease!important;margin-bottom:4px!important}
.sf-menu-item:hover{background:rgba(255,255,255,.08)!important;color:#66c0f4!important}
@media(max-width:600px){.blotter_page_title h1{font-size:20px!important}.friend_activity_header{padding:12px!important}#sf-friend-btn{bottom:20px!important;right:20px!important;width:48px!important;height:48px!important}#sf-friend-panel{right:20px!important;width:calc(100vw - 40px)!important;max-width:300px!important}}`;

const ICONS = {
  friend: '<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/></svg>'
};

// 注入CSS
if (typeof GM_addStyle !== 'undefined') GM_addStyle(CSS);
else {
  const s = document.createElement('style');
  s.textContent = CSS;
  document.head.appendChild(s);
}

let created = false;

function createPanel() {
  if (created || document.getElementById('sf-friend-btn')) return;
  created = true;

  const btn = document.createElement('button');
  btn.id = 'sf-friend-btn';
  btn.innerHTML = ICONS.friend;
  btn.title = '好友列表';
  document.body.appendChild(btn);

  const panel = document.createElement('div');
  panel.id = 'sf-friend-panel';
  panel.innerHTML = `<div class="sf-panel-header"><span class="sf-panel-title">好友列表</span><button class="sf-panel-close">${ICONS.close}</button></div><div class="sf-panel-content" id="sf-friend-list"></div>`;
  document.body.appendChild(panel);

  btn.onclick = e => { e.stopPropagation(); if (panel.classList.toggle('open') && !panel.dataset.loaded) { loadFriends(); panel.dataset.loaded = '1'; } };
  panel.querySelector('.sf-panel-close').onclick = e => { e.stopPropagation(); panel.classList.remove('open'); };
  document.onclick = e => { if (!panel.contains(e.target) && !btn.contains(e.target)) panel.classList.remove('open'); };
}

function loadFriends() {
  const list = document.getElementById('sf-friend-list');
  const rc = document.querySelector('#friendactivity_right_column');
  if (!list || !rc) { list.innerHTML = '<div style="padding:20px;text-align:center;color:#8f98a0;">暂无数据</div>'; return; }

  // 用户信息
  const oa = rc.querySelector('.webchat_own_avatar'), nl = rc.querySelector('.friendslist_entry_content .linkFriend'), os = rc.querySelector('.friendslist_entry_content');
  if (oa && nl) {
    const ai = oa.querySelector('img[data-miniprofile],img[srcset]'), fi = oa.querySelector('.profile_avatar_frame img'), st = os?.querySelector('div')?.textContent || '';
    const el = document.createElement('div');
    el.className = 'sf-friend-item sf-own-item';
    el.innerHTML = `<div class="sf-friend-avatar"><img src="${ai?.srcset||ai?.src||''}" alt="${nl.textContent}">${fi?'<div class="sf-friend-frame"><img src="'+fi.src+'"></div>':''}</div><div class="sf-friend-info"><div class="sf-friend-name">${nl.textContent}</div><div class="sf-friend-status">${st}</div></div><div class="sf-status-dot sf-dot-offline"></div>`;
    el.onclick = () => window.open(nl.href, '_blank');
    list.appendChild(el);
  }

  // 聊天按钮
  const cb = rc.querySelector('.webchat_launch');
  if (cb) { const el = document.createElement('div'); el.className = 'sf-action-btn'; el.innerHTML = '<span>💬 发送聊天消息</span>'; el.onclick = () => typeof LaunchWebChat === 'function' && LaunchWebChat(); list.appendChild(el); }

  // 好友统计
  const fs = rc.querySelector('.profile_link_block_text_friends');
  if (fs) { const el = document.createElement('div'); el.className = 'sf-stats-block'; el.textContent = fs.textContent; list.appendChild(el); }

  // 查看好友
  const vl = rc.querySelector('.friends_link_block');
  if (vl) { const lk = vl.closest('a') || rc.querySelector('a[href*="/friends"]'); const el = document.createElement('div'); el.className = 'sf-action-btn'; el.innerHTML = '<span>👥 查看好友列表</span>'; el.onclick = () => window.open(lk?.href || 'https://steamcommunity.com/my/friends', '_blank'); list.appendChild(el); }

  // 游戏中的好友
  const ifs = rc.querySelectorAll('.friendBlock.in-game');
  if (ifs.length) {
    const tt = rc.querySelector('.profile_friends_ingame');
    list.appendChild(Object.assign(document.createElement('div'), { className: 'sf-section-title', textContent: tt?.textContent || '游戏中的好友' }));
    ifs.forEach(f => {
      const av = f.querySelector('.playerAvatar img'), lk = f.querySelector('.friendBlockLinkOverlay'), gm = f.querySelector('.linkFriend_in-game');
      // 多种方式获取名字
      let n = f.querySelector('.friendBlockContent')?.firstChild?.textContent?.trim();
      if (!n) n = f.querySelector('.friendBlockContent a')?.textContent?.trim();
      if (!n) n = f.querySelector('.friendBlockContent')?.textContent?.split('\n')[0]?.trim();
      if (!n) n = lk?.getAttribute('href')?.split('/').pop()?.replace(/id\/|profiles\//,'');
      n = n || '未知';
      const g = gm?.textContent?.replace(/游戏中\n|非 Steam 游戏中\n/g,'') || '';
      const el = document.createElement('div');
      el.className = 'sf-friend-item';
      el.innerHTML = `<div class="sf-friend-avatar"><img src="${av?.src||''}" alt="${n}"></div><div class="sf-friend-info"><div class="sf-friend-name">${n}</div><div class="sf-friend-status sf-ingame">🎮 ${g}</div></div><div class="sf-status-dot sf-dot-ingame"></div>`;
      el.onclick = () => window.open(lk?.href || '', '_blank');
      list.appendChild(el);
    });
    const va = rc.querySelector('.profile_friends_ingame_viewall a');
    if (va) { const el = document.createElement('div'); el.className = 'sf-view-all'; el.textContent = va.textContent; el.onclick = () => window.open(va.href, '_blank'); list.appendChild(el); }
  }

  // 快捷菜单
  const mi = rc.querySelectorAll('.profile_menu_item a');
  if (mi.length) {
    list.appendChild(Object.assign(document.createElement('div'), { className: 'sf-section-title', textContent: '快捷菜单' }));
    mi.forEach(a => { const t = a.querySelector('.profile_menu_text')?.textContent?.trim() || ''; const el = document.createElement('div'); el.className = 'sf-menu-item'; el.innerHTML = `<span>${t}</span>`; el.onclick = () => window.open(a.href, '_blank'); list.appendChild(el); });
  }
}

function fixWidth() {
  const el = document.getElementById('blotter_content');
  if (el) { el.style.width = ''; el.style.removeProperty('width'); el.removeAttribute('style'); }
}

function wait(sel, cb, ms = 15000) {
  const el = document.querySelector(sel);
  if (el) { cb(el); return; }
  const obs = new MutationObserver(() => { const el = document.querySelector(sel); if (el) { obs.disconnect(); cb(el); } });
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => { obs.disconnect(); createPanel(); }, ms);
}

wait('#friendactivity_right_column', () => { createPanel(); fixWidth(); });
new MutationObserver(fixWidth).observe(document.body, { childList: true, subtree: true, attributes: true });

})();