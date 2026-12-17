/* Money Mind - login + protected cloud sync.
   Edition comes from data-edition on the <script> tag: "multi" (every user has private books)
   or "company" (one shared workspace for one company's staff). */
(function () {
  const ED = document.currentScript.dataset.edition === 'company' ? 'company' : 'multi';
  firebase.initializeApp({
    apiKey: "AIzaSyCeQW8OooP6MjjOg6JLqBplJr_pCaamn58",
    authDomain: "money-mind-claude.firebaseapp.com",
    databaseURL: "https://money-mind-claude-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "money-mind-claude",
    storageBucket: "money-mind-claude.firebasestorage.app",
    messagingSenderId: "544318277699",
    appId: "1:544318277699:web:02e81c403d812be3172cf6"
  });
  const db = firebase.database();
  const isDash = typeof renderLiveDashboard === 'function';
  const auth = isDash ? null : firebase.auth();
  const $ = id => document.getElementById(id);
  const arr = v => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : []);
  const me = Math.random().toString(36).slice(2);
  const newCode = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  let ref = null, pushTimer = null, note = '';
  // Original (unsuffixed) local-cache keys, captured before enter() adds '@uid'.
  // enter() must always derive suffixed keys from these, never append twice:
  // a second enter() used to double-suffix, load defaults, and (with a recent
  // mm_last_save) push those defaults over the real cloud books.
  const BASE_STORAGE_KEYS = (typeof STORAGE_KEYS !== 'undefined') ? { ...STORAGE_KEYS } : {};
  let enteredUid = null; // enter() runs once per uid per page load

  window.onload = null; // the old start-up ran before login; start-up now happens after login
  // Public dashboard link (no login): random token + the QR's 30-minute window, mirrored to shared/<token>.
  let token = '', tokenExp = 0, tokenTimer = null;
  const payload = () => ({ businessType, companyInfo, accounts, entries,
    books: (typeof booksByType !== 'undefined' ? booksByType : {}),
    updatedAt: Date.now(), by: me });
  // QR visitors only ever see the current type's books, never the others.
  const mirror = () => {
    if (!(token && Date.now() < tokenExp)) return Promise.resolve();
    if (!auth || !auth.currentUser) return Promise.resolve();
    const { books, ...shared } = payload();
    // JSON round-trip strips undefined values, which Firebase
    // rejects — a single undefined field (e.g. in a restored
    // per-type book) must not silently stop QR visitors updating.
    // `books` (other types) is excluded: visitors only ever see
    // the current type's books.
    const clean = JSON.parse(JSON.stringify(shared));
    return db.ref('shared/' + token).set({ ...clean, owner: auth.currentUser.uid, expiresAt: tokenExp }).catch(() => {});
  };
  // app.js calls this directly on a company-type switch so active
  // QR visitors follow to the new type without a fresh QR.
  window.mmMirrorShared = mirror;
  if (typeof encodeQrSnapshot === 'function') window.encodeQrSnapshot = async () => {
    if (!token || Date.now() >= tokenExp) token = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => (b % 36).toString(36)).join('');
    tokenExp = qrExpiresAt;
    const t = token;
    clearTimeout(tokenTimer);
    tokenTimer = setTimeout(() => db.ref('shared/' + t).remove().catch(() => {}), Math.max(0, tokenExp - Date.now()) + 1000);
    await mirror();
    return t;
  };

  const inp = 'mm-field';
  const btn = '';
  function view(html) {
    let o = $('mm-auth');
    if (!o) {
      o = document.createElement('div');
      o.id = 'mm-auth';
      o.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-auto';
      document.body.appendChild(o);
    }
    o.style.display = 'flex';
    o.innerHTML = html;
  }

  function login() {
    const co = ED === 'company';
    view(`<div class="mm-auth-split"><aside class="mm-auth-aside mm-ruled-dark"><svg class="mm-mark mm-mark-lg" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div class="mm-auth-word">Money Mind</div><div class="mm-auth-est">Ledger · Est. 2026</div><p class="mm-auth-line">Every debit has its credit.<br>Every book, balanced.</p><div class="mm-auth-folio">Dr&nbsp;&nbsp;·&nbsp;&nbsp;Cr</div></aside>
    <form id="mm-f" class="mm-auth-card space-y-3">
      <div class="mm-auth-lockup"><svg class="mm-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div><div class="mm-auth-lockup-word">Money Mind</div><div class="eyebrow">Ledger · Est. 2026</div></div></div>
      <h2 class="mm-auth-title">${co ? 'Company workspace' : 'Welcome back'}</h2>
      <p class="mm-auth-sub">${co ? 'Staff login only. New staff need the admin invite code.' : 'Sign in to your private books.'}</p>
      <input id="mm-e" type="email" required autocomplete="email" placeholder="Email" class="${inp}">
      <input id="mm-p" type="password" required minlength="6" autocomplete="current-password" placeholder="Password (min 6 characters)" class="${inp}">
      ${co ? `<input id="mm-c" maxlength="32" placeholder="Invite code (new staff only)" class="${inp}">` : ''}
      <label class="flex items-start gap-2 text-xs" style="color:#55655C;line-height:1.5"><input type="checkbox" id="mm-age" class="mt-0.5"><span>I confirm I am 18 or older and agree to the <a href="${ED === 'company' ? '../' : ''}terms.html" target="_blank" class="mm-auth-link">Terms</a> and <a href="${ED === 'company' ? '../' : ''}privacy.html" target="_blank" class="mm-auth-link">Privacy Policy</a> (required to create an account)</span></label>
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button class="mm-auth-btn">Sign in</button>
      <button type="button" id="mm-s" class="mm-auth-btn-ghost">Create account</button>
      <button type="button" id="mm-r" class="mm-auth-link">Forgot password?</button>
    </form></div>`);
    $('mm-m').textContent = note; note = '';
    const creds = () => { if (co) sessionStorage.setItem('mm_code', $('mm-c').value.trim()); return [$('mm-e').value.trim(), $('mm-p').value]; };
    const fail = e => {
      $('mm-m').className = 'text-xs font-bold text-rose-600';
      $('mm-m').textContent = ({
        'auth/invalid-credential': 'Wrong email or password.', 'auth/user-not-found': 'Wrong email or password.',
        'auth/wrong-password': 'Wrong email or password.', 'auth/email-already-in-use': 'This email already has an account - sign in instead.',
        'auth/weak-password': 'Password must be at least 6 characters.', 'auth/too-many-requests': 'Too many attempts - try again later.'
      })[e.code] || e.message;
    };
    let busy = false;
    const setBusy = v => { busy = v; document.querySelectorAll('#mm-f button').forEach(b => { b.disabled = v; }); };
    const run = p => { if (busy) return; setBusy(true); p.catch(fail).finally(() => setBusy(false)); };
    $('mm-f').onsubmit = ev => { ev.preventDefault(); if (!$('mm-e').value.trim()) { $('mm-m').textContent = 'Enter your email.'; return; } run(auth.signInWithEmailAndPassword(...creds())); };
    $('mm-s').onclick = () => {
      if (busy) return;
      if (!$('mm-age').checked) { $('mm-m').className = 'text-xs font-bold text-rose-600'; $('mm-m').textContent = 'Please confirm you are 18 or older and agree to the Terms and Privacy Policy.'; return; }
      if (!$('mm-p').value.trim()) { $('mm-m').className = 'text-xs font-bold text-rose-600'; $('mm-m').textContent = 'Password cannot be only spaces.'; return; }
      if ($('mm-f').reportValidity()) run(auth.createUserWithEmailAndPassword(...creds()));
    };
    $('mm-r').onclick = () => {
      const e = $('mm-e').value.trim();
      if (!e) { $('mm-m').textContent = 'Type your email first.'; return; }
      auth.sendPasswordResetEmail(e).then(() => { $('mm-m').className = 'text-xs font-bold text-pine-600'; $('mm-m').textContent = 'Reset link sent - check your email.'; }, fail);
    };
  }

  const wipe = () => { try {
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    const suf = STORAGE_KEYS.ENTRIES && STORAGE_KEYS.ENTRIES.includes('@')
      ? '@' + STORAGE_KEYS.ENTRIES.split('@').slice(1).join('@') : '';
    localStorage.removeItem('mm_last_save' + suf);
    localStorage.removeItem('mm_last_save'); // legacy global stamp
  } catch (e) {} };

  function bar(u, role) {
    const b = document.createElement('div');
    b.id = 'mm-userbar'; b.className = 'no-print';
    b.innerHTML = '<span></span><button id="mm-code" class="hidden" title="Click to copy the invite code"></button><button id="mm-copy" class="hidden" title="Copy invite code">Copy</button><button id="mm-new" class="hidden" title="Generate a new invite code" aria-label="Generate a new invite code">&#8635;</button><button id="mm-out">Log out</button>';
    b.firstChild.textContent = u.email + (role ? ' \u00b7 ' + role : '');
    document.body.appendChild(b);
    $('mm-out').onclick = async () => { wipe(); await auth.signOut(); location.reload(); };
    if (role === 'admin') {
      const c = $('mm-code'), cp = $('mm-copy'), nw = $('mm-new');
      let code = '';
      [c, cp, nw].forEach(el => el.classList.remove('hidden'));
      db.ref('company/inviteCode').on('value', s => { code = s.val() || ''; c.textContent = 'Invite: ' + (code || '...'); });
      const copyCode = async () => {
        if (!code) return;
        try { await navigator.clipboard.writeText(code); }
        catch (e) {
          const t = document.createElement('textarea');
          t.value = code; document.body.appendChild(t); t.select();
          try { document.execCommand('copy'); } catch (e2) {}
          t.remove();
        }
        cp.textContent = 'Copied!';
        setTimeout(() => { cp.textContent = 'Copy'; }, 1500);
      };
      c.onclick = copyCode;
      cp.onclick = copyCode;
      nw.onclick = () => { if (confirm('Generate a new invite code? The old one stops working.')) db.ref('company/inviteCode').set(newCode()); };
    }
  }

  /* ===== Honeypot (decoy traps; grants NO access, real app never uses this data) =====
     Fake bait at honeypot/bait is publicly readable and contains a decoy invite code.
     Using that code, or writing to guessed root paths (admin/config/backup), trips a
     create-only, size-capped trap record. Only the company admin can read traps and
     gets a warning banner. Trap records live under honeypot/ only — never under
     company/members, so they cannot satisfy any data-access rule. */
  const HP_CODE = 'MM-LEGACY-7F3K9'; // decoy only; not a real credential
  const hpSeed = () => db.ref('honeypot/bait').once('value').then(s => {
    if (s.exists()) return;
    return db.ref('honeypot/bait').set({
      inviteCode: HP_CODE, adminEmail: 'admin@moneymind-legacy.example',
      apiKey: 'mm_legacy_disabled_00000000', exportUrl: 'https://example.invalid/legacy-export.json',
      note: 'Legacy config - migrated, do not use', updatedAt: Date.now()
    });
  }).catch(() => {});
  const hpTripped = (slot, u) => {
    db.ref('honeypot/alerts/' + slot).set({ path: slot, at: Date.now(), by: u ? u.uid : 'anon' }).catch(() => {});
  };
  function hpWatch() {
    const traps = new Map(); // id -> {label, at, ref}
    const dismissed = () => { try { return JSON.parse(localStorage.getItem('mm_hp_dismissed') || '[]'); } catch (e) { return []; } };
    function render() {
      let b = $('mm-honeypot');
      const live = [...traps.entries()].filter(([id]) => !dismissed().includes(id));
      if (!live.length) { if (b) b.remove(); return; }
      if (!b) {
        b = document.createElement('div');
        b.id = 'mm-honeypot'; b.className = 'no-print'; b.setAttribute('role', 'alert');
        b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:120;background:#7f1d1d;color:#fff;border-radius:14px;padding:14px 16px;font-size:13px;line-height:1.5;box-shadow:0 12px 32px rgba(0,0,0,.35)';
        document.body.appendChild(b);
      }
      b.textContent = '';
      const title = document.createElement('strong');
      title.textContent = 'Security alert: honeypot triggered. ';
      b.appendChild(title);
      b.appendChild(document.createTextNode(
        live.map(([, t]) => t.label + (t.at ? ' (' + new Date(t.at).toLocaleString() + ')' : '')).join('; ') +
        '. Someone touched decoy data that no real user should ever see. They got NO access to your books. ' +
        'Recommended: rotate the invite code, check company members, and change your password if anything looks off. '));
      const mkBtn = (label, fn) => {
        const btn = document.createElement('button');
        btn.textContent = label;
        btn.style.cssText = 'margin:6px 6px 0 0;background:#fff;color:#7f1d1d;border:0;border-radius:999px;padding:6px 14px;font-weight:700;cursor:pointer';
        btn.onclick = fn; b.appendChild(btn);
      };
      mkBtn('Dismiss', () => {
        localStorage.setItem('mm_hp_dismissed', JSON.stringify([...dismissed(), ...live.map(([id]) => id)]));
        render();
      });
      mkBtn('Clear traps', () => { live.forEach(([, t]) => t.ref.remove().catch(() => {})); });
    }
    const watch = (path, label, fmt) => db.ref(path).on('value', s => {
      const v = s.val();
      if (v && typeof v === 'object' && fmt === 'list') {
        Object.entries(v).forEach(([k, rec]) => traps.set(path + '/' + k,
          { label: label + ' (' + ((rec && rec.email) || k) + ')', at: rec && rec.at, ref: db.ref(path + '/' + k) }));
      } else if (v) {
        traps.set(path, { label, at: (v && v.at) || null, ref: db.ref(path) });
      } else {
        [...traps.keys()].filter(id => id === path || id.startsWith(path + '/')).forEach(id => traps.delete(id));
      }
      render();
    }, () => {}); // permission denied = not the admin; stay silent
    watch('honeypot/alerts', 'decoy alert', 'list');
    watch('honeypot/trapMembers', 'decoy invite code used', 'list');
    ['admin', 'config', 'backup'].forEach(p => watch(p, 'write to guessed path /' + p, 'one'));
  }
  /* ===== end honeypot ===== */

  // Company edition: first account to register becomes admin; everyone else needs the admin's invite code.
  async function join(u) {
    const mem = db.ref('company/members/' + u.uid), adm = db.ref('company/admin');
    const m = (await mem.once('value')).val();
    if (m) return m.role;
    const isAdmin = async () => { try { return (await adm.once('value')).val() === u.uid; } catch (e) { return false; } };
    if (!(await isAdmin())) { try { await adm.set(u.uid); } catch (e) {} }
    if (await isAdmin()) {
      await mem.set({ role: 'admin', email: u.email, at: Date.now() });
      const ic = db.ref('company/inviteCode');
      if (!(await ic.once('value')).exists()) await ic.set(newCode());
      return 'admin';
    }
    const c = (sessionStorage.getItem('mm_code') || '').trim().toUpperCase();
    if (c === HP_CODE) { // decoy code from the honeypot bait: record the trap, grant nothing
      db.ref('honeypot/trapMembers/' + u.uid).set({ role: 'trap', code: c, email: u.email, at: Date.now() }).catch(() => {});
      hpTripped('invite', u);
      throw new Error('Invalid invite code.');
    }
    if (!c) throw new Error('This workspace is invite-only. Ask your admin for the invite code, then create your account with it.');
    try { await mem.set({ role: 'member', email: u.email, code: c, at: Date.now() }); }
    catch (e) { throw new Error('Invalid invite code.'); }
    return 'member';
  }

  function adopt(d) {
    if (d.businessType && BUSINESS_TEMPLATES[d.businessType]) businessType = d.businessType;
    if (d.companyInfo) companyInfo = d.companyInfo;
    accounts = arr(d.accounts);
    entries = arr(d.entries).map(en => ({
      id: en.id || '', date: en.date || '', description: en.description || '',
      lines: arr(en.lines).map(l => ({ accountCode: l.accountCode, debit: Number(l.debit) || 0, credit: Number(l.credit) || 0, note: l.note || '' }))
    }));
    // Per-type books: restore the saved map, or seed it from the current
    // books for data saved before this fix existed.
    if (typeof booksByType !== 'undefined') {
      booksByType = (d.books && typeof d.books === 'object') ? d.books : {};
      if (!booksByType[businessType]) {
        booksByType[businessType] = JSON.parse(JSON.stringify({ companyInfo, accounts, entries }));
      }
    }
  }

  window.addEventListener('online', () => { if (ref && !isDash) window.pushToCloud(); });
  window.pushToCloud = function () {
    if (!ref || isDash) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      // Mirror to QR visitors independently of the main push: if
      // ref.set fails (offline, a rejected field), visitors must
      // still follow edits and company-type switches.
      mirror();
      ref.set(JSON.parse(JSON.stringify({ businessType, companyInfo, accounts, entries,
        books: (typeof booksByType !== 'undefined' ? booksByType : {}),
        updatedAt: Date.now(), by: me })))
        .then(mirror).catch(e => showToast('Cloud save failed: ' + e.message, 'error'));
    }, 400);
  };

  // Idempotent entry: the verify-email handler and onAuthStateChanged can both
  // call enter() for the same user; the second call must be a no-op. A different
  // uid without a reload (sign-out normally reloads) reloads for a clean state.
  async function enter(u) {
    if (enteredUid === u.uid) return;
    if (enteredUid) { location.reload(); return; }
    enteredUid = u.uid;
    try { await enterOnce(u); }
    catch (e) { enteredUid = null; throw e; } // allow retry after a failed join
  }

  async function enterOnce(u) {
    const role = ED === 'company' ? await join(u) : '';
    sessionStorage.removeItem('mm_code');
    ref = db.ref(ED === 'company' ? 'company/data' : 'users/' + u.uid + '/data');
    bar(u, role);
    hpSeed(); hpWatch(); // honeypot: seed decoy bait if absent; admin sees trap alerts

    if (isDash) { // read-only live view of the signed-in user's own books
      ref.on('value', s => {
        const d = s.val();
        if (d) { adopt(d); applyCompanyInfoToUI(); }
        renderLiveDashboard();
      });
      $('mm-auth').style.display = 'none';
      return;
    }

    // Local cache is separated per user so nobody sees another user's books on a shared computer.
    const orig = { ...BASE_STORAGE_KEYS };
    Object.keys(STORAGE_KEYS).forEach(k => { STORAGE_KEYS[k] = BASE_STORAGE_KEYS[k] + '@' + u.uid; });
    const snap = (await ref.once('value')).val();
    if (!snap && ED === 'multi' && localStorage.getItem(orig.ENTRIES) && confirm('Import the books already saved in this browser into your new account?')) {
      Object.keys(orig).forEach(k => { const v = localStorage.getItem(orig[k]); if (v !== null) localStorage.setItem(STORAGE_KEYS[k], v); });
    }
    loadSystemData();
    // Last-save stamp is per user (app.js saveSystemData writes the same key).
    // Migrate the old global stamp once, then remove it so another user on this
    // browser cannot inherit it.
    const lastSaveKey = 'mm_last_save@' + u.uid;
    let localSaveAt = Number(localStorage.getItem(lastSaveKey)) || 0;
    if (!localSaveAt) {
      localSaveAt = Number(localStorage.getItem('mm_last_save')) || 0;
      if (localSaveAt) {
        try { localStorage.setItem(lastSaveKey, String(localSaveAt)); localStorage.removeItem('mm_last_save'); } catch (e) {}
      }
    }
    let localNewer = !!(snap && localSaveAt > (snap.updatedAt || 0) + 1000);
    // Safety net (initial load only): never let empty/default local books
    // overwrite a cloud snapshot that has real entries, however new the local
    // stamp claims to be. User actions after load (incl. deleting every entry)
    // still save normally via saveSystemData/pushToCloud.
    if (snap && localNewer && arr(snap.entries).length) {
      const rawLocal = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      let localCount = null;
      try { const parsed = rawLocal ? JSON.parse(rawLocal) : null; localCount = Array.isArray(parsed) ? parsed.length : null; } catch (e) {}
      const isDefaultDemo = typeof DEFAULT_ENTRIES !== 'undefined' && Array.isArray(entries)
        && entries.length === DEFAULT_ENTRIES.length
        && entries.every((en, i) => en.id === DEFAULT_ENTRIES[i].id && en.description === DEFAULT_ENTRIES[i].description);
      if (!rawLocal || localCount === 0 || isDefaultDemo) localNewer = false;
    }
    if (snap && !localNewer) adopt(snap);
    else if (!localStorage.getItem(STORAGE_KEYS.ENTRIES)) entries = []; // fresh account: standard chart of accounts, no demo entries
    applyCompanyInfoToUI();
    updateBusinessTemplateButtons();
    $('entry-date').value = (typeof localToday === 'function') ? localToday() : new Date().toISOString().slice(0, 10);
    initJournalFormLines();
    refreshAllViews();
    $('qr-url-input').value = getDefaultDashboardUrl();
    applyReadOnlyDashboardMode();
    if (!snap || localNewer) saveSystemData(); // push local edits that never reached the cloud (refresh/airplane mid-save)

    let first = true; // live updates from the same account on another device, or from colleagues
    ref.on('value', s => {
      const d = s.val();
      if (first) { first = false; return; }
      if (!d || d.by === me) return;
      adopt(d);
      applyCompanyInfoToUI();
      updateBusinessTemplateButtons();
      refreshAllViews();
      showToast('Updated from another device.', 'info');
      mirror();
    });
    $('mm-auth').style.display = 'none';
  }

  function dash() { // public read-only view: only the link's token is needed, no login
    const tok = (new URLSearchParams(location.hash.slice(1)).get('d') || '').replace(/[^a-z0-9]/g, '');
    const r = db.ref('shared/' + tok);
    let timer = null;
    const lock = () => { r.off(); clearInterval(timer); lockDashboard(); };
    if (!tok) return lock();
    r.on('value', s => {
      const d = s.val();
      if (!d || Date.now() > d.expiresAt) return lock();
      clearInterval(timer);
      timer = setInterval(() => { if (Date.now() > d.expiresAt) lock(); }, 1000);
      adopt(d); applyCompanyInfoToUI(); renderLiveDashboard();
    }, lock);
  }
  function verifyView(u) {
    view(`<div class="mm-auth-split"><aside class="mm-auth-aside mm-ruled-dark"><svg class="mm-mark mm-mark-lg" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div class="mm-auth-word">Money Mind</div><div class="mm-auth-est">Ledger · Est. 2026</div><p class="mm-auth-line">Every debit has its credit.<br>Every book, balanced.</p><div class="mm-auth-folio">Dr&nbsp;&nbsp;·&nbsp;&nbsp;Cr</div></aside>
    <div class="mm-auth-card space-y-3">
      <div class="mm-auth-lockup"><svg class="mm-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div><div class="mm-auth-lockup-word">Money Mind</div><div class="eyebrow">One more step</div></div></div>
      <h2 class="mm-auth-title">Verify your email</h2>
      <p class="mm-auth-sub">We sent a verification link to <b id="mm-ve"></b>. Click it, then come back here. Check spam too.</p>
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button id="mm-v" class="mm-auth-btn">I verified - continue</button>
      <button id="mm-vr" class="mm-auth-btn-ghost">Resend verification email</button>
      <button id="mm-vo" class="mm-auth-link">Log out</button>
    </div></div>`);
    $('mm-ve').textContent = u.email;
    const msg = (t, ok) => { $('mm-m').className = 'text-xs font-bold ' + (ok ? 'text-pine-600' : 'text-rose-600'); $('mm-m').textContent = t; };
    const send = () => u.sendEmailVerification()
      .then(() => msg('Verification email sent to ' + u.email, true))
      .catch(e => msg(e.code === 'auth/too-many-requests' ? 'Too many emails sent - wait a bit, then resend.' : e.message));
    send();
    $('mm-vr').onclick = send;
    $('mm-vo').onclick = async () => { wipe(); await auth.signOut(); location.reload(); };
    $('mm-v').onclick = async () => {
      await u.reload();
      if (!u.emailVerified) { msg('Not verified yet - click the link in the email first.'); return; }
      await u.getIdToken(true); // refresh token so the database sees email_verified
      view('<div class="mm-loading"><svg class="mm-mark mm-mark-pulse" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div>Loading your books</div><div class="mm-loading-bar"></div></div>');
      try { await enter(u); } catch (e) { note = e.message || 'Access denied.'; await auth.signOut(); }
    };
  }

  if (isDash) return dash();
  auth.onAuthStateChanged(async u => {
    if (!u) { login(); return; }
    if (!u.emailVerified) { verifyView(u); return; }
    view('<div class="mm-loading"><svg class="mm-mark mm-mark-pulse" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg><div>Loading your books</div><div class="mm-loading-bar"></div></div>');
    try { await enter(u); } catch (e) { note = e.message || 'Access denied.'; await auth.signOut(); }
  });
})();
