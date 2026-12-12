
(function () {
  function toast(text, ms) {
    var el = document.getElementById('gcToast');
    if (!el) { el = document.createElement('div'); el.id = 'gcToast'; el.className = 'gc-toast'; document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('on'); }, ms || 3200);
  }
  window.gcToast = toast;

  /* ---------- 1. 云记录：自动保存开关 + 自动入库 ---------- */
  function tk() { try { return localStorage.getItem('gc_acct_token') || ''; } catch (e) { return ''; } }
  function curConv() { try { return localStorage.getItem('gc_cur_conv_v35') || ''; } catch (e) { return ''; } }
  function setConv(id) { try { if (id) localStorage.setItem('gc_cur_conv_v35', id); } catch (e) {} }
  function autoOn() { try { return localStorage.getItem('gc_chat_autosave') !== '0'; } catch (e) { return true; } }

  function mountAutoRow() {
    var sec = document.getElementById('gcChatSec');
    if (!sec || document.getElementById('gcChatAutoRow')) return;
    var list = document.getElementById('gcChatList');
    var row = document.createElement('div');
    row.id = 'gcChatAutoRow';
    row.className = 'gc-chat-auto';
    row.innerHTML = '<label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" id="gcChatAuto"' + (autoOn() ? ' checked' : '') + '> 对话结束后自动保存到云端（仅你本人可见）</label>';
    if (list && list.parentNode) list.parentNode.insertBefore(row, list);
    var cb = document.getElementById('gcChatAuto');
    if (cb) cb.addEventListener('change', function () {
      try { localStorage.setItem('gc_chat_autosave', cb.checked ? '1' : '0'); } catch (e) {}
      toast(cb.checked ? '已开启自动保存对话' : '已关闭自动保存对话', 2000);
    });
  }
  mountAutoRow();
  setInterval(mountAutoRow, 2500);

  var lastSavedKey = '';
  var lastHistLen = 0;
  function autoSaveTick() {
    if (!autoOn() || !tk()) return;
    var hist = [];
    try { hist = (window.aiConversationHistory || []).slice(-100); } catch (e) { return; }
    if (!hist.length || hist.length < 2) { lastHistLen = hist.length; return; }
    /* 历史条数变少 = 用户开了新对话（或清空历史）：清掉会话 ID，下一条回答落到新会话，
     * 避免把新对话追加进上一段会话，导致「回到对应对话」时内容错乱。 */
    if (hist.length < lastHistLen) { setConv(''); }
    lastHistLen = hist.length;
    var last = hist[hist.length - 1] || {};
    var key = hist.length + '|' + String(last.content || '').slice(0, 40);
    if (key === lastSavedKey) return;
    var title = '未命名对话';
    for (var i = hist.length - 1; i >= 0; i--) {
      if (hist[i] && hist[i].role === 'user') { title = String(hist[i].content || '').slice(0, 20) || title; break; }
    }
    lastSavedKey = key;
    var convId = curConv();
    fetch('/api/chat-store', {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Acct-Token': tk() },
      body: JSON.stringify({ action: 'save', convId: convId, title: title, messages: hist })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d) return;
      if (d.ok) {
        setConv(d.convId);
        if (document.getElementById('gcChatSec')) {
          var tip = document.getElementById('gcChatTip');
          if (tip) {
            tip.style.color = '#047857';
            tip.textContent = '已自动保存到云端（共 ' + (d.total || 0) + ' / 上限 ' + (d.max || 10) + ' 条会话）。';
          }
        }
        if (d.hint && typeof toast === 'function') toast(d.hint, 4200);
        if (typeof window.gcLoadChats === 'function') window.gcLoadChats();
      } else if (d.message && typeof toast === 'function' && document.getElementById('gcChatSec')) {
        var tip2 = document.getElementById('gcChatTip');
        if (tip2) { tip2.style.color = '#b45309'; tip2.textContent = d.message; }
      }
    }).catch(function () { });
  }
  /* 回答完成后尽快落库：2.5s 内完成一次增量写入（内部按 lastSavedKey 去重，不会重复请求） */
  setInterval(autoSaveTick, 2500);
  /* 切回标签页 / 页面隐藏前立即补一次，避免最后一条回答丢失 */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) autoSaveTick(); });
  window.addEventListener('pagehide', function () { try { autoSaveTick(); } catch (e) {} });

  /* ---------- 2. 门控提示：AI 关闭 / 未登录 不再表现为「没反应」 ---------- */
  var rawFetch = window.fetch;
  if (typeof rawFetch === 'function') {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var isChat = url.indexOf('/api/chat') >= 0;
      var pr = rawFetch.apply(this, arguments);
      if (!isChat) return pr;
      return pr.then(function (res) {
        var ct = res.headers.get('Content-Type') || '';
        if (ct.indexOf('application/json') >= 0 && (res.status === 503 || res.status === 403)) {
          res.clone().json().then(function (j) {
            if (!j) return;
            if (j.code === 'AI_GATE_CLOSED' || j.error === 'ai_disabled') {
              toast('AI 功能暂时维护中（站长已关闭），请稍后再试', 4200);
            } else if (j.error === 'invalid_visitor') {
              toast('访客标识已自动修复，正在重试…', 2500);
            } else if (j.error === 'token_replayed' || j.error === 'token_required') {
              toast('会话令牌已刷新，正在重试…', 2200);
            }
          }).catch(function () { });
        }
        return res;
      });
    };
  }

})();
