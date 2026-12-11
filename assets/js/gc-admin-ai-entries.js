/* ============================================================
   民航收藏馆后台 · AI 入口管理分区（独立文件）
   对接主站：GET/POST https://henry126923.pages.dev/api/ai-entries
   管理员令牌：请求头 X-Admin-Token（复用后台系统设置里的 ADMIN_TOKEN）
   挂载：window.GcAiEntriesAdmin，由 index.html 的 switchPage('aientries') 调用 show()
   ============================================================ */
(function () {
  'use strict';

  var C = window.GcAdminCommon;
  var API = '/api/ai-entries';
  var DEFAULT_MODEL = 'kimi-k2.6';

  var state = {
    entries: [],
    updatedAt: null,
    loaded: false,
    loading: false,
    saving: false,
    dirty: false
  };

  function $(id) { return document.getElementById(id); }

  function setStatus(msg, isErr) {
    var el = $('aieStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.style.color = isErr ? '#b91c1c' : '';
  }

  function setDirty(v) {
    state.dirty = !!v;
    var el = $('aieDirty');
    if (el) el.classList.toggle('hidden', !state.dirty);
  }

  function newId() {
    return 'ai_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function normalize(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i] || {};
      out.push({
        id: String(it.id || newId()),
        name: String(it.name == null ? '' : it.name),
        selector: String(it.selector == null ? '' : it.selector),
        enabled: it.enabled === undefined ? true : !!it.enabled,
        model: String(it.model || DEFAULT_MODEL),
        note: String(it.note == null ? '' : it.note)
      });
    }
    return out;
  }

  function renderCount() {
    var total = state.entries.length;
    var on = 0;
    for (var i = 0; i < total; i++) if (state.entries[i].enabled) on++;
    var el = $('aieCount');
    if (el) el.textContent = '共 ' + total + ' 个入口 · 已启用 ' + on + ' 个 · 已停用 ' + (total - on) + ' 个';
  }

  function render() {
    var tbody = $('aieTbody');
    if (!tbody) return;
    var html = [];
    for (var i = 0; i < state.entries.length; i++) {
      var e = state.entries[i];
      html.push(
        '<tr data-idx="' + i + '" class="' + (e.enabled ? '' : 'aie-row-off') + '">' +
        '<td>' +
        '<label class="aie-switch">' +
        '<input type="checkbox" data-field="enabled" ' + (e.enabled ? 'checked' : '') + '>' +
        '<span class="aie-slider"></span>' +
        '<span class="aie-state">' + (e.enabled ? '启用' : '停用') + '</span>' +
        '</label>' +
        '</td>' +
        '<td><input class="aie-input" type="text" data-field="name" value="' + C.esc(e.name) + '" placeholder="入口名称"></td>' +
        '<td><input class="aie-input" type="text" data-field="selector" value="' + C.esc(e.selector) + '" placeholder="#selector 或 .class"></td>' +
        '<td><span class="aie-model">' + C.esc(e.model || DEFAULT_MODEL) + '</span><div class="aie-id">' + C.esc(e.id) + '</div></td>' +
        '<td><input class="aie-input" type="text" data-field="note" value="' + C.esc(e.note) + '" placeholder="备注"></td>' +
        '<td class="aie-row-acts">' +
        '<button type="button" class="btn btn-ghost" data-act="toggle">' + (e.enabled ? '停用' : '启用') + '</button>' +
        '<button type="button" class="btn btn-ghost btn-danger" data-act="del">删除</button>' +
        '</td>' +
        '</tr>'
      );
    }
    tbody.innerHTML = html.join('');
    var empty = $('aieEmpty');
    if (empty) empty.classList.toggle('hidden', state.entries.length > 0);
    renderCount();
  }

  /** 从 DOM 收集当前编辑值（含未失焦的输入），保证保存的是所见内容 */
  function collect() {
    var tbody = $('aieTbody');
    if (!tbody) return state.entries;
    var rows = tbody.querySelectorAll('tr[data-idx]');
    for (var i = 0; i < rows.length; i++) {
      var idx = Number(rows[i].getAttribute('data-idx'));
      var e = state.entries[idx];
      if (!e) continue;
      var nameEl = rows[i].querySelector('[data-field="name"]');
      var selEl = rows[i].querySelector('[data-field="selector"]');
      var noteEl = rows[i].querySelector('[data-field="note"]');
      var enEl = rows[i].querySelector('[data-field="enabled"]');
      if (nameEl) e.name = nameEl.value;
      if (selEl) e.selector = selEl.value;
      if (noteEl) e.note = noteEl.value;
      if (enEl) e.enabled = !!enEl.checked;
    }
    return state.entries;
  }

  function load(silent) {
    if (state.loading) return;
    if (!C.hasToken()) {
      setStatus('未配置管理员令牌：请到「系统设置 → 主站 API 配置」填写 ADMIN_TOKEN，再刷新本页。', true);
      return;
    }
    state.loading = true;
    var btn = $('aieRefreshBtn');
    if (btn) btn.disabled = true;
    if (!silent) setStatus('加载中…');

    C.request(API, { method: 'GET' }).then(function (data) {
      state.entries = normalize((data && data.entries) ? data.entries : []);
      state.updatedAt = data ? data.updatedAt : null;
      state.loaded = true;
      setDirty(false);
      render();
      setStatus('已加载 ' + state.entries.length + ' 个入口' +
        (state.updatedAt ? ' · 数据更新于 ' + C.fmtTime(state.updatedAt) : ''), false);
    }).catch(function (err) {
      setStatus('加载失败：' + (err && err.message ? err.message : '未知错误'), true);
      C.toast('AI 入口加载失败：' + (err && err.message ? err.message : '未知错误'), 'err');
    }).then(function () {
      state.loading = false;
      if (btn) btn.disabled = false;
    });
  }

  function save() {
    if (state.saving) return;
    if (!C.hasToken()) { C.toast('未配置管理员令牌，无法保存', 'err'); return; }
    var list = collect();
    // 简单校验
    for (var i = 0; i < list.length; i++) {
      if (!String(list[i].name).trim()) { C.toast('第 ' + (i + 1) + ' 行入口名称不能为空', 'warn'); return; }
      if (!String(list[i].selector).trim()) { C.toast('第 ' + (i + 1) + ' 行选择器不能为空', 'warn'); return; }
    }
    state.saving = true;
    var btn = $('aieSaveBtn');
    if (btn) btn.disabled = true;
    setStatus('保存中…');

    var payload = { entries: [] };
    for (var k = 0; k < list.length; k++) {
      payload.entries.push({
        id: list[k].id,
        name: list[k].name,
        selector: list[k].selector,
        enabled: !!list[k].enabled,
        model: list[k].model || DEFAULT_MODEL,
        note: list[k].note
      });
    }

    C.request(API, { method: 'POST', body: payload }).then(function () {
      // 保存后回读确认
      return C.request(API, { method: 'GET' }).then(function (data) {
        var back = normalize((data && data.entries) ? data.entries : []);
        state.entries = back;
        state.updatedAt = data ? data.updatedAt : null;
        setDirty(false);
        render();
        var on = 0;
        for (var i = 0; i < back.length; i++) if (back[i].enabled) on++;
        setStatus('已保存并回读确认：共 ' + back.length + ' 个入口，启用 ' + on + ' 个' +
          (state.updatedAt ? ' · 服务端更新于 ' + C.fmtTime(state.updatedAt) : ''), false);
        C.toast('保存成功，已回读确认（' + back.length + ' 个入口）', 'ok');
      });
    }).catch(function (err) {
      setStatus('保存失败：' + (err && err.message ? err.message : '未知错误'), true);
      C.toast('保存失败：' + (err && err.message ? err.message : '未知错误'), 'err');
    }).then(function () {
      state.saving = false;
      if (btn) btn.disabled = false;
    });
  }

  function addRow() {
    collect();
    state.entries.push({ id: newId(), name: '', selector: '', enabled: true, model: DEFAULT_MODEL, note: '' });
    render();
    setDirty(true);
    C.toast('已新增一行，填写后记得点「保存全部」', 'info');
    var tbody = $('aieTbody');
    if (tbody) {
      var last = tbody.querySelector('tr[data-idx="' + (state.entries.length - 1) + '"] [data-field="name"]');
      if (last) last.focus();
    }
  }

  function allOn(on) {
    collect();
    for (var i = 0; i < state.entries.length; i++) state.entries[i].enabled = !!on;
    state.bypassDirtyCheck = true;
    render();
    setDirty(true);
    C.toast(on ? '已在编辑区全部启用，点「保存全部」生效' : '已在编辑区全部停用，点「保存全部」生效', 'info');
  }

  function onTableChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var field = t.getAttribute('data-field');
    if (!field) return;
    var tr = t.closest ? t.closest('tr[data-idx]') : null;
    if (!tr) return;
    var idx = Number(tr.getAttribute('data-idx'));
    var item = state.entries[idx];
    if (!item) return;
    if (field === 'enabled') {
      collect();
      state.entries[idx].enabled = !!t.checked;
      render();
    } else {
      item[field] = t.value;
    }
    setDirty(true);
  }

  function onTableClick(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute('data-act');
    if (!act) return;
    var tr = t.closest ? t.closest('tr[data-idx]') : null;
    if (!tr) return;
    var idx = Number(tr.getAttribute('data-idx'));
    var item = state.entries[idx];
    if (!item) return;

    if (act === 'toggle') {
      collect();
      state.entries[idx].enabled = !state.entries[idx].enabled;
      render();
      setDirty(true);
      return;
    }
    if (act === 'del') {
      if (!window.confirm('确认删除入口「' + (item.name || item.id) + '」？删除后需点「保存全部」才会同步到主站。')) return;
      collect();
      state.entries.splice(idx, 1);
      render();
      setDirty(true);
    }
  }

  function bind() {
    var tbody = $('aieTbody');
    if (tbody && !tbody.getAttribute('data-bound')) {
      tbody.addEventListener('change', onTableChange);
      tbody.addEventListener('input', function (e) {
        var t = e.target;
        if (!t || !t.getAttribute) return;
        var field = t.getAttribute('data-field');
        if (!field || field === 'enabled') return;
        var tr = t.closest ? t.closest('tr[data-idx]') : null;
        if (!tr) return;
        var item = state.entries[Number(tr.getAttribute('data-idx'))];
        if (!item) return;
        item[field] = t.value;   // 实时同步到内存，避免重渲染丢字
        setDirty(true);
      });
      tbody.addEventListener('click', onTableClick);
      tbody.setAttribute('data-bound', '1');
    }
    var pairs = [
      ['aieRefreshBtn', function () { load(false); }],
      ['aieSaveBtn', save],
      ['aieAddBtn', addRow],
      ['aieAllOnBtn', function () { allOn(true); }],
      ['aieAllOffBtn', function () { allOn(false); }]
    ];
    for (var i = 0; i < pairs.length; i++) {
      var el = $(pairs[i][0]);
      if (el && !el.getAttribute('data-bound')) {
        el.addEventListener('click', pairs[i][1]);
        el.setAttribute('data-bound', '1');
      }
    }
  }

  function show() {
    bind();
    load(true);
  }

  window.GcAiEntriesAdmin = {
    show: show,
    reload: function () { load(false); },
    save: save
  };
})();
