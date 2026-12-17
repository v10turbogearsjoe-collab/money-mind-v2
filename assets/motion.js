/* Money Mind v2.1 — motion & shell behaviour.
   Pure presentation: sliding indicators (sidebar / mobile glass dock /
   segmented control / visitor toggle), glass action sheet, offline
   banner, KPI count-up, sensible defaults. No accounting/auth logic. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TITLES = {
    dashboard: ['Dashboard', 'Executive summary & financial performance'],
    journal: ['General Journal', 'Record and review double-entry vouchers'],
    ledger: ['General Ledger', 'Account statements with running balances'],
    trial: ['Trial Balance', 'Totals & net balances, verified equal'],
    income: ['Income Statement', 'Profit & loss for the period'],
    balance: ['Balance Sheet', 'Statement of financial position'],
    accounts: ['Chart of Accounts', 'Every account in the books']
  };

  /* ---------- Nav indicator: vertical sidebar / horizontal dock ---------- */
  function moveIndicator() {
    var tabs = document.getElementById('nav-tabs');
    var ind = document.getElementById('mm-nav-indicator');
    if (!tabs || !ind) return;
    var active = tabs.querySelector('.tab-btn.active');
    if (!active) { ind.style.opacity = '0'; return; }
    if (window.innerWidth < 1024) {
      ind.style.width = active.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    } else {
      ind.style.width = '';
      ind.style.height = active.offsetHeight + 'px';
      ind.style.transform = 'translateY(' + active.offsetTop + 'px)';
    }
    ind.style.opacity = '1';
    if (window.innerWidth < 1024) {
      active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function syncTitle(tab) {
    var t = document.getElementById('mm-view-title');
    var s = document.getElementById('mm-view-sub');
    if (t && TITLES[tab]) { t.textContent = TITLES[tab][0]; s.textContent = TITLES[tab][1]; }
  }

  /* ---------- Segmented control indicator ---------- */
  function moveSegIndicator() {
    var seg = document.querySelector('.mm-seg');
    if (!seg) return;
    var ind = seg.querySelector('.mm-seg-indicator');
    if (!ind) {
      ind = document.createElement('div');
      ind.className = 'mm-seg-indicator';
      seg.insertBefore(ind, seg.firstChild);
    }
    var active = seg.querySelector('button.bg-pine-700') || seg.querySelector('button');
    if (!active) return;
    ind.style.width = active.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    ind.style.opacity = '1';
  }

  /* ---------- Topbar relocation + glass action sheet ---------- */
  function relocateControls() {
    var actions = document.getElementById('mm-top-actions');
    var sideFoot = document.getElementById('mm-side-foot');
    if (!actions) return;
    var badge = document.getElementById('global-balance-badge');
    if (badge) {
      var home = window.innerWidth < 1024 ? actions : sideFoot;
      if (home && badge.parentElement !== home) home.appendChild(badge);
    }
    var tpl = document.getElementById('btn-tpl-trading');
    if (tpl && tpl.parentElement && !tpl.parentElement.classList.contains('mm-seg')) {
      var seg = tpl.parentElement;
      seg.className = 'mm-seg no-print';
      seg.removeAttribute('title');
      seg.setAttribute('title', 'Switch business model & income statement format');
      actions.appendChild(seg);
      seg.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { setTimeout(moveSegIndicator, 60); });
      });
    }
    document.querySelectorAll('header button[onclick]').forEach(function (btn) {
      var oc = btn.getAttribute('onclick') || '';
      if (oc.indexOf('toggleQrModal') !== -1) { btn.className = 'mm-btn mm-btn-primary no-print'; btn.dataset.mmAction = 'qr'; actions.appendChild(btn); }
      else if (oc.indexOf('exportToCSV') !== -1) { btn.className = 'mm-btn no-print'; btn.dataset.mmAction = 'csv'; actions.appendChild(btn); }
      else if (oc.indexOf('window.print') !== -1) { btn.className = 'mm-btn no-print'; btn.dataset.mmAction = 'print'; actions.appendChild(btn); }
    });
    buildGlassMenu(actions);
    moveSegIndicator();
  }

  function buildGlassMenu(actions) {
    if (document.getElementById('mm-more-btn')) { syncGlassMenu(); return; }
    var more = document.createElement('button');
    more.id = 'mm-more-btn';
    more.type = 'button';
    more.className = 'mm-btn no-print';
    more.setAttribute('aria-label', 'More actions');
    more.setAttribute('aria-haspopup', 'menu');
    more.innerHTML = '<i class="fa-solid fa-ellipsis"></i>';
    var menu = document.createElement('div');
    menu.id = 'mm-glass-menu';
    menu.className = 'no-print';
    menu.setAttribute('role', 'menu');
    document.body.appendChild(menu);
    actions.appendChild(more);
    more.addEventListener('click', function (e) {
      e.stopPropagation();
      syncGlassMenu();
      menu.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target)) menu.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') menu.classList.remove('open');
    });
    syncGlassMenu();
  }

  function syncGlassMenu() {
    var menu = document.getElementById('mm-glass-menu');
    var more = document.getElementById('mm-more-btn');
    if (!menu || !more) return;
    var mobile = window.innerWidth < 1024;
    more.style.display = mobile ? '' : 'none';
    if (!mobile) menu.classList.remove('open');
    ['csv', 'print'].forEach(function (k) {
      var btn = document.querySelector('[data-mm-action="' + k + '"]');
      if (btn) btn.style.display = mobile ? 'none' : '';
    });
    var qr = document.querySelector('[data-mm-action="qr"]');
    if (qr) {
      var label = qr.querySelector('span');
      if (label) label.style.display = mobile ? 'none' : '';
    }
    menu.innerHTML = '';
    [['qr', 'fa-qrcode', 'Share live dashboard QR'],
     ['csv', 'fa-file-csv', 'Export journal to CSV'],
     ['print', 'fa-print', 'Print current report']].forEach(function (item) {
      var src = document.querySelector('[data-mm-action="' + item[0] + '"]');
      if (!src) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitem');
      b.innerHTML = '<i class="fa-solid ' + item[1] + '"></i><span>' + item[2] + '</span>';
      b.addEventListener('click', function () {
        menu.classList.remove('open');
        src.click();
      });
      menu.appendChild(b);
    });
  }

  /* ---------- Offline state ---------- */
  function initOffline() {
    var bar = document.createElement('div');
    bar.id = 'mm-offline';
    bar.className = 'no-print';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<i class="fa-solid fa-wifi"></i><span>You are offline — changes save on this device and sync when you reconnect.</span>';
    document.body.appendChild(bar);
    function sync() { bar.classList.toggle('show', !navigator.onLine); }
    window.addEventListener('offline', sync);
    window.addEventListener('online', sync);
    sync();
    /* Firebase connection state, when the SDK is present */
    var tries = 0;
    (function hookFirebase() {
      try {
        if (window.firebase && firebase.apps && firebase.apps.length) {
        firebase.database().ref('.info/connected').on('value', function (snap) {
          if (snap.val() === false && navigator.onLine) bar.classList.add('show');
          else if (navigator.onLine) bar.classList.remove('show');
        });
          return;
        }
      } catch (e) { /* presentation only */ }
      if (++tries < 8) setTimeout(hookFirebase, 1200);
    })();
  }

  /* ---------- KPI count-up (from previous value) ---------- */
  var counting = false;
  function countUp(el) {
    var raw = el.textContent.trim();
    var target = parseFloat(raw.replace(/,/g, ''));
    if (!isFinite(target) || raw.indexOf('%') !== -1 || /[A-Za-z✓✗]/.test(raw)) return;
    var from = parseFloat(el.dataset.mmPrev || '0');
    el.dataset.mmPrev = String(target);
    if (reduced || from === target) return;
    var start = null, dur = 700;
    counting = true;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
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
    if (!grid.children.length) grid.innerHTML = '<div class="mm-skeleton"></div>'.repeat(4);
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

  /* ---------- Sensible defaults (default effect) ---------- */
  function applyDefaults() {
    var date = document.getElementById('entry-date');
    if (date && !date.value) {
      var now = new Date();
      date.value = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0');
    }
  }

  function init() {
    relocateControls();
    watchKpis();
    initOffline();
    applyDefaults();
    var active = document.querySelector('.tab-btn.active');
    if (active) syncTitle(active.getAttribute('data-tab'));
    moveIndicator();
    moveVisitorIndicator();
    window.addEventListener('resize', function () {
      moveIndicator(); moveVisitorIndicator(); moveSegIndicator(); syncGlassMenu(); relocateControls();
    });

    if (typeof window.switchTab === 'function') {
      var origSwitch = window.switchTab;
      window.switchTab = function (tab) {
        origSwitch(tab);
        syncTitle(tab);
        applyDefaults();
        requestAnimationFrame(moveIndicator);
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      };
    }
    if (typeof window.showVisitorView === 'function') {
      var origVisitor = window.showVisitorView;
      window.showVisitorView = function (view) {
        origVisitor(view);
        ['dashboard', 'income', 'balance'].forEach(function (k) {
          var b = document.getElementById('visitor-tab-' + k);
          if (b) b.className = k === view ? 'mm-active' : '';
        });
        requestAnimationFrame(moveVisitorIndicator);
      };
      var first = document.getElementById('visitor-tab-dashboard');
      if (first) first.className = 'mm-active';
      moveVisitorIndicator();
    }
    if (typeof Chart !== 'undefined') {
      Chart.defaults.font.family = 'Inter, sans-serif';
      Chart.defaults.color = '#71807A';
      Chart.defaults.borderColor = '#EFE9DC';
      if (reduced && Chart.defaults.animation) Chart.defaults.animation.duration = 0;
    }
    /* Fonts settling can shift indicator geometry — re-measure once. */
    setTimeout(function () { moveIndicator(); moveSegIndicator(); moveVisitorIndicator(); }, 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
