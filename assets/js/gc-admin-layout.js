/* ============================================================
   民航收藏馆后台 · 横排布局辅助脚本
   作用：为「列数不多」的表格卡打上 gc-tile 标记，使其在宽屏下可与其它
        分区并排；列数较多的宽表保持整行通栏，避免挤压错版。
   触发：页面加载 / 切换分区 / 窗口尺寸变化（防抖）
   ============================================================ */
(function () {
  'use strict';

  var TILE_MAX_COLS = 5;   // 表格列数 ≤ 5 才允许并排
  var TILE_MIN_WIDTH = 560; // 表格自然宽度 ≥ 该值时不并排

  function tableCols(card) {
    var table = card.querySelector('table');
    if (!table) return 99;
    var head = table.tHead && table.tHead.rows && table.tHead.rows[0];
    if (!head) return 99;
    return head.cells ? head.cells.length : 99;
  }

  function tableWidth(card) {
    var table = card.querySelector('table');
    return table ? table.getBoundingClientRect().width : 0;
  }

  function markPage(page) {
    if (!page) return;
    var kids = page.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (!el.classList || !el.classList.contains('table-card')) continue;
      if (el.classList.contains('gc-span')) continue;
      var cols = tableCols(el);
      var wide = tableWidth(el) >= TILE_MIN_WIDTH;
      el.classList.toggle('gc-tile', cols > 0 && cols <= TILE_MAX_COLS && !wide);
    }
  }

  function refresh() {
    var pages = document.querySelectorAll('.content > .page');
    for (var i = 0; i < pages.length; i++) markPage(pages[i]);
  }

  var timer = null;
  function refreshLater() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(refresh, 180);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refresh);
  } else {
    refresh();
  }
  window.addEventListener('resize', refreshLater);

  window.GcAdminLayout = { refresh: refresh, markPage: markPage };
})();
