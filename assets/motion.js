/* Money Mind v2 — motion & shell behaviour.
   Pure presentation: nav indicator, topbar relocation, KPI count-up,
   visitor toggle indicator. No accounting/auth logic lives here. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sidebar nav indicator + topbar title ---------- */
  var TITLES = {
    dashboard: ['Dashboard', 'Executive summary & financial performance'],
    journal: ['General Journal', 'Record and review double-entry vouchers'],
    ledger: ['General Ledger', 'Account statements with running balances'],
    trial: ['Trial Balance', 'Totals & net balances, verified equal'],
    income: ['Income Statement', 'Profit & loss for the period'],
    balance: ['Balance Sheet', 'Statement of financial position'],
    accounts: ['Chart of Accounts', 'Every account in the books']
  };

  function moveIndicator() {
    var tabs = document.getElementById('nav-tabs');
    var ind = document.getElementById('mm-nav-indicator');
    if (!tabs || !ind) return;
    var active = tabs.querySelector('.tab-btn.active');
    if (!active || window.innerWidth < 1024) { ind.style.opacity = '0'; return; }
    ind.style.height = active.offsetHeight + 'px';
    ind.style.transform = 'translateY(' + active.offsetTop + 'px)';
    ind.style.opacity = '1';
  }

  function syncTitle(tab) {
    var t = document.getElementById('mm-view-title');
    var s = document.getElementById('mm-view-sub');
    if (t && TITLES[tab]) { t.textContent = TITLES[tab][0]; s.textContent = TITLES[tab][1]; }
  }

  function relocateControls() {
    var actions = document.getElementById('mm-top-actions');
    var sideFoot = document.getElementById('mm-side-foot');
    if (!actions) return;
    var badge = document.getElementById('global-balance-badge');
    if (badge && sideFoot && badge.parentElement !== sideFoot) sideFoot.appendChild(badge);

    var tpl = document.getElementById('btn-tpl-trading');
    if (tpl && tpl.parentElement && !tpl.parentElement.classList.contains('mm-seg')) {
      var seg = tpl.parentElement;
      seg.className = 'mm-seg no-print';
      seg.removeAttribute('title');
      actions.appendChild(seg);
    }
    document.querySelectorAll('header button[onclick]').forEach(function (btn) {
      var oc = btn.getAttribute('onclick') || '';
      if (oc.indexOf('toggleQrModal') !== -1) { btn.className = 'mm-btn mm-btn-primary no-print'; actions.appendChild(btn); }
      else if (oc.indexOf('exportToCSV') !== -1) { btn.className = 'mm-btn no-print'; actions.appendChild(btn); }
      else if (oc.indexOf('window.print') !== -1) { btn.className = 'mm-btn no-print'; actions.appendChild(btn); }
    });
  }

  /* ---------- KPI count-up ---------- */
  var counting = false;
  function countUp(el) {
    var raw = el.textContent.trim();
    var target = parseFloat(raw.replace(/,/g, ''));
    if (!isFinite(target) || raw.indexOf('%') !== -1 || /[A-Za-z✓✗]/.test(raw)) return;
    var from = parseFloat(el.dataset.mmPrev || '0');
    el.dataset.mmPrev = String(target);
    if (reduced || from === target) return;
    var start = null, dur = 650;
    counting = true;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = from + (target - from) * eased;
      el.textContent = val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (p < 1) requestAnimationFrame(frame);
      else { el.textContent = raw; counting = false; }
    }
    requestAnimationFrame(frame);
  }

  function watchKpis() {
    var grid = document.getElementById('kpi-grid');
    if (!grid) return;
    if (!grid.children.length) {
      grid.innerHTML = '<div class="mm-skeleton"></div>'.repeat(4);
    }
    var obs = new MutationObserver(function () {
      if (counting) return;
      grid.querySelectorAll('.mm-kpi-value').forEach(countUp);
    });
    obs.observe(grid, { childList: true });
  }

  /* ---------- Visitor toggle indicator ---------- */
  function moveVisitorIndicator() {
    var wrap = document.getElementById('mm-visitor-seg');
    var ind = document.getElementById('mm-visitor-indicator');
    if (!wrap || !ind) return;
    var active = wrap.querySelector('button.mm-active') || wrap.querySelector('button');
    if (!active) return;
    ind.style.width = active.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    ind.style.opacity = '1';
  }

  function init() {
    relocateControls();
    watchKpis();
    var active = document.querySelector('.tab-btn.active');
    if (active) syncTitle(active.getAttribute('data-tab'));
    moveIndicator();
    moveVisitorIndicator();
    window.addEventListener('resize', function () { moveIndicator(); moveVisitorIndicator(); });

    if (typeof window.switchTab === 'function') {
      var origSwitch = window.switchTab;
      window.switchTab = function (tab) {
        origSwitch(tab);
        syncTitle(tab);
        requestAnimationFrame(moveIndicator);
      };
    }
    if (typeof window.showVisitorView === 'function') {
      var origVisitor = window.showVisitorView;
      window.showVisitorView = function (view) {
        origVisitor(view);
        ['dashboard', 'income', 'balance'].forEach(function (k) {
          var b = document.getElementById('visitor-tab-' + k);
          if (b) { b.className = k === view ? 'mm-active' : ''; }
        });
        requestAnimationFrame(moveVisitorIndicator);
      };
      var first = document.getElementById('visitor-tab-dashboard');
      if (first) first.className = 'mm-active';
      moveVisitorIndicator();
    }
    /* Chart.js house style */
    if (typeof Chart !== 'undefined') {
      Chart.defaults.font.family = 'Inter, sans-serif';
      Chart.defaults.color = '#71807A';
      Chart.defaults.borderColor = '#EFE9DC';
      if (!reduced && Chart.defaults.animation) {
        Chart.defaults.animation.duration = 700;
        Chart.defaults.animation.easing = 'easeOutQuart';
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
