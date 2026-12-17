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

  window.onload = null; // the old start-up ran before login; start-up now happens after login
  // Public dashboard link (no login): random token + the QR's 30-minute window, mirrored to shared/<token>.
  let token = '', tokenExp = 0, tokenTimer = null;
  const payload = () => ({ businessType, companyInfo, accounts, entries,
    books: (typeof booksByType !== 'undefined' ? booksByType : {}),
    updatedAt: Date.now(), by: me });
  // QR visitors only ever see the current type's books, never the others.
  const mirror = () => {
    if (!(token && Date.now() < tokenExp)) return Promise.resolve();
    const { books, ...shared } = payload();
    return db.ref('shared/' + token).set({ ...shared, owner: auth.currentUser.uid, expiresAt: tokenExp }).catch(() => {});
  };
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
    view(`<form id="mm-f" class="mm-auth-card space-y-3">
      <div class="mm-auth-logo"><i class="fa-solid fa-scale-balanced"></i></div>
      <div class="eyebrow">Money Mind</div>
      <h2 class="mm-auth-title">${co ? 'Company workspace' : 'Welcome back'}</h2>
      <p class="mm-auth-sub">${co ? 'Staff login only. New staff need the admin invite code.' : 'Sign in to your private books.'}</p>
      <input id="mm-e" type="email" required autocomplete="email" placeholder="Email" class="${inp}">
      <input id="mm-p" type="password" required minlength="6" autocomplete="current-password" placeholder="Password (min 6 characters)" class="${inp}">
      ${co ? `<input id="mm-c" placeholder="Invite code (new staff only)" class="${inp}">` : ''}
      <label class="flex items-start gap-2 text-xs" style="color:#55655C;line-height:1.5"><input type="checkbox" id="mm-age" class="mt-0.5"><span>I confirm I am 18 or older and agree to the <a href="${ED === 'company' ? '../' : ''}terms.html" target="_blank" class="mm-auth-link">Terms</a> and <a href="${ED === 'company' ? '../' : ''}privacy.html" target="_blank" class="mm-auth-link">Privacy Policy</a> (required to create an account)</span></label>
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button class="mm-auth-btn">Sign in</button>
      <button type="button" id="mm-s" class="mm-auth-btn-ghost">Create account</button>
      <button type="button" id="mm-r" class="mm-auth-link">Forgot password?</button>
    </form>`);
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
    $('mm-f').onsubmit = ev => { ev.preventDefault(); auth.signInWithEmailAndPassword(...creds()).catch(fail); };
    $('mm-s').onclick = () => {
      if (!$('mm-age').checked) { $('mm-m').className = 'text-xs font-bold text-rose-600'; $('mm-m').textContent = 'Please confirm you are 18 or older and agree to the Terms and Privacy Policy.'; return; }
      if ($('mm-f').reportValidity()) auth.createUserWithEmailAndPassword(...creds()).catch(fail);
    };
    $('mm-r').onclick = () => {
      const e = $('mm-e').value.trim();
      if (!e) { $('mm-m').textContent = 'Type your email first.'; return; }
      auth.sendPasswordResetEmail(e).then(() => { $('mm-m').className = 'text-xs font-bold text-pine-600'; $('mm-m').textContent = 'Reset link sent - check your email.'; }, fail);
    };
  }

  const wipe = () => { try { Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k)); } catch (e) {} };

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

  window.pushToCloud = function () {
    if (!ref || isDash) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      ref.set({ businessType, companyInfo, accounts, entries,
        books: (typeof booksByType !== 'undefined' ? booksByType : {}),
        updatedAt: Date.now(), by: me })
        .then(mirror).catch(e => showToast('Cloud save failed: ' + e.message, 'error'));
    }, 400);
  };

  async function enter(u) {
    const role = ED === 'company' ? await join(u) : '';
    sessionStorage.removeItem('mm_code');
    ref = db.ref(ED === 'company' ? 'company/data' : 'users/' + u.uid + '/data');
    bar(u, role);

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
    const orig = { ...STORAGE_KEYS };
    Object.keys(STORAGE_KEYS).forEach(k => { STORAGE_KEYS[k] += '@' + u.uid; });
    const snap = (await ref.once('value')).val();
    if (!snap && ED === 'multi' && localStorage.getItem(orig.ENTRIES) && confirm('Import the books already saved in this browser into your new account?')) {
      Object.keys(orig).forEach(k => { const v = localStorage.getItem(orig[k]); if (v !== null) localStorage.setItem(STORAGE_KEYS[k], v); });
    }
    loadSystemData();
    if (snap) adopt(snap);
    else if (!localStorage.getItem(STORAGE_KEYS.ENTRIES)) entries = []; // fresh account: standard chart of accounts, no demo entries
    applyCompanyInfoToUI();
    updateBusinessTemplateButtons();
    $('entry-date').valueAsDate = new Date();
    initJournalFormLines();
    refreshAllViews();
    $('qr-url-input').value = getDefaultDashboardUrl();
    applyReadOnlyDashboardMode();
    if (!snap) saveSystemData();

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
    view(`<div class="mm-auth-card space-y-3">
      <div class="mm-auth-logo"><i class="fa-solid fa-envelope-open-text"></i></div>
      <div class="eyebrow">One more step</div>
      <h2 class="mm-auth-title">Verify your email</h2>
      <p class="mm-auth-sub">We sent a verification link to <b>${u.email}</b>. Click it, then come back here. Check spam too.</p>
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button id="mm-v" class="mm-auth-btn">I verified - continue</button>
      <button id="mm-vr" class="mm-auth-btn-ghost">Resend verification email</button>
      <button id="mm-vo" class="mm-auth-link">Log out</button>
    </div>`);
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
      view('<div class="mm-loading"><div>Loading your books</div><div class="mm-loading-bar"></div></div>');
      try { await enter(u); } catch (e) { note = e.message || 'Access denied.'; await auth.signOut(); }
    };
  }

  if (isDash) return dash();
  auth.onAuthStateChanged(async u => {
    if (!u) { login(); return; }
    if (!u.emailVerified) { verifyView(u); return; }
    view('<div class="mm-loading"><div>Loading your books</div><div class="mm-loading-bar"></div></div>');
    try { await enter(u); } catch (e) { note = e.message || 'Access denied.'; await auth.signOut(); }
  });
})();
