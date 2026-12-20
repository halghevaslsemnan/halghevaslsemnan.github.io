/* حساب یکپارچهٔ حلقه وصل
   یک ورود و ثبت‌نام برای همهٔ طرح‌ها (حلقه وصل، قرار پرچم، از شما آموختم، بانوان مبعوث).
   حساب‌ها روی سرور قرار پرچم نگه‌داری می‌شود (همان‌جا که پیامک کد ارسال می‌شود).
   استفاده:
     HVAuth.require({ reason: 'برای ثبت نوبت وارد شوید' }).then(function (u) { ... u.token, u.first, u.mobile ... });
     HVAuth.account();   // نمایش حساب، ساخت نام کاربری و رمز، خروج
     HVAuth.user();      // کاربر واردشده یا null
*/
(function () {
  'use strict';
  if (window.HVAuth) return;
  var API = 'https://script.google.com/macros/s/AKfycbzIo4UmvU1tAWtJv_LWCjwFcRhmmlkhnLH_OhgpLQH6ary5MD0MtnYZnScoDeHq-Ro1/exec';
  var TOKEN_KEY = 'parcham-user', USER_KEY = 'hv-user';
  var FA = '۰۱۲۳۴۵۶۷۸۹';

  /* ---------- ابزار ---------- */
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function en(s) { return String(s || '').replace(/[۰-۹]/g, function (d) { return FA.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
  function faD(s) { return String(s).replace(/\d/g, function (d) { return FA[d]; }); }
  function normPhone(s) { s = en(s).replace(/\D/g, ''); if (s.indexOf('98') === 0) s = '0' + s.slice(2); if (s.length === 10 && s[0] === '9') s = '0' + s; return s; }
  function call(fn) {
    var args = Array.prototype.slice.call(arguments, 1);
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('ارتباط با سرور برقرار نشد. اینترنت را بررسی کنید و دوباره امتحان کنید.'); })
      .then(function (j) { if (!j.ok) throw new Error(j.error || 'خطا'); return j.data; });
  }
  function token() { return read(TOKEN_KEY) || ''; }
  function raw() { try { return JSON.parse(read(USER_KEY) || 'null'); } catch (e) { return null; } }
  // فقط حسابی که نام و نام خانوادگی دارد «واردشده» حساب می‌شود
  function cached() { var u = raw(); return u && u.mobile && u.first && token() ? u : null; }
  function saveUser(p) {
    var u = { mobile: p.mobile, first: p.first || '', last: p.last || '', username: p.username || '', code: p.code || '' };
    write(USER_KEY, JSON.stringify(u)); u.token = token(); return u;
  }
  var listeners = [];
  function changed() {
    var u = api.user();
    listeners.forEach(function (f) { try { f(u); } catch (e) {} });
    try { window.dispatchEvent(new CustomEvent('hv-auth', { detail: u })); } catch (e) {}
    mountButtons();
  }

  /* ---------- ظاهر مشترک ---------- */
  var CSS = '@font-face{font-family:HvVz;font-weight:400;font-display:swap;src:url(/vz-arabic-400.woff2) format("woff2");unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC}' +
    '@font-face{font-family:HvVz;font-weight:700;font-display:swap;src:url(/vz-arabic-700.woff2) format("woff2");unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC}' +
    '@font-face{font-family:HvVz;font-weight:900;font-display:swap;src:url(/vz-arabic-900.woff2) format("woff2");unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC}' +
    '@font-face{font-family:HvVz;font-weight:400;font-display:swap;src:url(/vz-latin-400.woff2) format("woff2");unicode-range:U+0000-00FF}' +
    '@font-face{font-family:HvVz;font-weight:700;font-display:swap;src:url(/vz-latin-700.woff2) format("woff2");unicode-range:U+0000-00FF}' +
    '.hva{position:fixed;inset:0;z-index:2147483000;background:rgba(28,22,16,.62);display:flex;align-items:flex-end;justify-content:center;font-family:HvVz,Vazirmatn,Tahoma,sans-serif;direction:rtl;text-align:right;color:#2a2018;line-height:1.85;-webkit-text-size-adjust:100%}' +
    '.hva *{box-sizing:border-box;font-family:inherit}' +
    '.hva-card{width:100%;max-width:440px;max-height:94vh;overflow:auto;background:#fbf8f2;border-radius:24px 24px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.25);animation:hvaUp .22s ease-out;padding-bottom:env(safe-area-inset-bottom)}' +
    '@media(min-width:560px){.hva{align-items:center}.hva-card{border-radius:24px}}' +
    '@keyframes hvaUp{from{transform:translateY(36px);opacity:0}}@media (prefers-reduced-motion:reduce){.hva-card{animation:none}}' +
    '.hva-head{position:relative;display:flex;align-items:center;gap:12px;padding:18px 20px 16px;background:#3b2e22;color:#fbf8f2;border-bottom:4px solid #d9a441}' +
    '.hva-head img{width:46px;height:46px;border-radius:12px;background:#fbf8f2;padding:3px;flex:none}' +
    '.hva-head b{display:block;font-size:17px;font-weight:900;line-height:1.5}' +
    '.hva-head small{display:block;font-size:12.5px;color:#f1d394;line-height:1.6}' +
    '.hva-x{position:absolute;top:10px;left:10px;width:40px;height:40px;border:0;border-radius:12px;background:rgba(255,255,255,.1);color:#fbf8f2;font-size:22px;line-height:1;cursor:pointer}' +
    '.hva-body{padding:18px 20px 20px}' +
    '.hva-why{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#f6edd8;border:1px solid #ecd9a8;color:#3b2e22;font-size:14px}' +
    '.hva h3{margin:0 0 4px;font-size:19px;font-weight:900;color:#3b2e22}' +
    '.hva p.hva-sub{margin:0 0 12px;font-size:14px;color:#6e6152}' +
    '.hva-seg{display:flex;gap:4px;background:#ece4d3;border-radius:14px;padding:4px;margin:0 0 14px}' +
    '.hva-seg button{flex:1;min-height:40px;border:0;border-radius:10px;background:none;font-size:14px;font-weight:700;color:#5c4a39;cursor:pointer}' +
    '.hva-seg button[aria-pressed=true]{background:#fbf8f2;color:#3b2e22;box-shadow:0 1px 4px rgba(0,0,0,.12)}' +
    '.hva label{display:block;font-weight:700;font-size:14px;margin:10px 0 4px;color:#3b2e22}' +
    '.hva label small{font-weight:400;color:#6e6152}' +
    '.hva input{width:100%;height:50px;padding:0 14px;border:1.5px solid #ddd2bd;border-radius:12px;background:#fff;font-size:16px;color:#2a2018}' +
    '.hva input:focus{outline:none;border-color:#1f6f78;box-shadow:0 0 0 3px rgba(31,111,120,.18)}' +
    '.hva input.ltr{direction:ltr;text-align:left}' +
    '.hva input.otp{letter-spacing:8px;text-align:center;font-size:22px;font-weight:700;direction:ltr}' +
    '.hva-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.hva-btn{display:block;width:100%;min-height:52px;margin-top:14px;border:0;border-radius:14px;background:#1f6f78;color:#fff;font-size:16px;font-weight:900;cursor:pointer}' +
    '.hva-btn:disabled{opacity:.6;cursor:default}' +
    '.hva-btn.line{background:transparent;color:#3b2e22;border:1.5px solid #ddd2bd;font-weight:700;min-height:46px;margin-top:8px}' +
    '.hva-btn.danger{background:transparent;color:#a3322a;border:1.5px solid #e6c3bf;font-weight:700;min-height:46px;margin-top:8px}' +
    '.hva-link{display:inline;border:0;background:none;padding:0;color:#1f6f78;font-weight:700;text-decoration:underline;cursor:pointer;font-size:14px}' +
    '.hva-err{min-height:1.5em;margin:8px 0 0;color:#a3322a;font-weight:700;font-size:14px}' +
    '.hva-note{margin:10px 0 0;color:#6e6152;font-size:13px}' +
    '.hva details{margin-top:12px;border:1px dashed #ddd2bd;border-radius:12px;padding:8px 12px;background:#fff}' +
    '.hva summary{cursor:pointer;font-weight:700;font-size:14px;color:#3b2e22}' +
    '.hva-me{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:#fff;border:1px solid #ddd2bd}' +
    '.hva-av{width:48px;height:48px;border-radius:50%;background:#d9a441;color:#3b2e22;display:grid;place-items:center;font-weight:900;font-size:20px;flex:none}' +
    '.hva-me b{display:block;font-size:16px}.hva-me small{display:block;color:#6e6152;font-size:13px;direction:ltr;text-align:right}' +
    '.hva-sites{margin:12px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}' +
    '.hva-sites li{font-size:12.5px;background:#ece4d3;border-radius:99px;padding:2px 10px;color:#3b2e22}' +
    '.hva :focus-visible{outline:3px solid #d9a441;outline-offset:2px}';
  function injectCss() {
    if (document.getElementById('hva-css')) return;
    var s = document.createElement('style'); s.id = 'hva-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* ---------- پنجره ---------- */
  var box = null, resolveFn = null, rejectFn = null, why = '', mobile = '', mode = 'phone', timer = null, mustName = false;
  function open() {
    injectCss();
    if (box) return;
    box = document.createElement('div'); box.className = 'hva';
    box.innerHTML = '<div class="hva-card" role="dialog" aria-modal="true" aria-labelledby="hvaT"><div class="hva-head"><img src="/logo.png" alt="" width="46" height="46">' +
      '<div><b id="hvaT">حساب کاربری حلقه وصل</b><small>یک حساب برای همهٔ طرح‌ها</small></div>' +
      '<button type="button" class="hva-x" aria-label="بستن">×</button></div><div class="hva-body" id="hvaB"></div></div>';
    document.body.appendChild(box);
    box.querySelector('.hva-x').onclick = cancel;
    box.addEventListener('click', function (e) { if (e.target === box) cancel(); });
    document.addEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') cancel(); }
  function close() {
    clearInterval(timer);
    if (box) { box.remove(); box = null; }
    document.removeEventListener('keydown', onKey);
  }
  function cancel() {
    // ثبت‌نام بدون نام و نام خانوادگی کامل نمی‌شود: اگر در این مرحله بسته شود، ورود هم لغو می‌شود
    if (mustName) { mustName = false; write(USER_KEY, JSON.stringify({ mobile: mobile || '?', first: '', pendingName: true })); changed(); }
    close(); var r = rejectFn; resolveFn = rejectFn = null; if (r) r(new Error('cancelled'));
  }
  function done(u) { mustName = false; close(); var r = resolveFn; resolveFn = rejectFn = null; changed(); if (r) r(u); }
  function body(html) {
    var b = document.getElementById('hvaB');
    b.innerHTML = (why ? '<p class="hva-why">' + esc(why) + '</p>' : '') + html;
    var f = b.querySelector('input'); if (f) setTimeout(function () { f.focus(); }, 40);
    return b;
  }
  function busy(btn, on, label) { btn.disabled = on; if (label) btn.textContent = label; }
  function bind(form, fn) {
    var btn = form.querySelector('.hva-btn'), label = btn.textContent, err = form.querySelector('.hva-err');
    form.onsubmit = function (e) {
      e.preventDefault(); err.textContent = '';
      busy(btn, true, 'لطفاً صبر کنید…');
      Promise.resolve().then(fn).catch(function (x) { err.textContent = x.message; }).then(function () { if (btn.isConnected) busy(btn, false, label); });
    };
  }
  function seg() {
    return '<div class="hva-seg" role="group" aria-label="روش ورود"><button type="button" data-m="phone" aria-pressed="' + (mode === 'phone') + '">با شمارهٔ همراه</button>' +
      '<button type="button" data-m="user" aria-pressed="' + (mode === 'user') + '">با نام کاربری و رمز</button></div>';
  }
  function bindSeg(b) { [].forEach.call(b.querySelectorAll('.hva-seg button'), function (x) { x.onclick = function () { mode = x.dataset.m; stepStart(); }; }); }

  function stepStart() {
    if (mode === 'user') {
      var b = body('<h3>ورود یا ثبت‌نام</h3>' + seg() + '<form novalidate><label for="hvaU">نام کاربری</label><input id="hvaU" class="ltr" autocomplete="username" autocapitalize="none">' +
        '<label for="hvaP">رمز عبور</label><input id="hvaP" class="ltr" type="password" autocomplete="current-password"><p class="hva-err" role="alert"></p><button class="hva-btn">ورود</button></form>' +
        '<p class="hva-note">نام کاربری ندارید؟ <button type="button" class="hva-link" id="hvaToPhone">با شمارهٔ همراه ثبت‌نام کنید</button></p>');
      bindSeg(b); document.getElementById('hvaToPhone').onclick = function () { mode = 'phone'; stepStart(); };
      bind(b.querySelector('form'), function () {
        var u = document.getElementById('hvaU').value.trim(), p = document.getElementById('hvaP').value;
        if (!u || !p) throw new Error('نام کاربری و رمز را بنویسید.');
        return call('userLogin', u, p).then(afterToken);
      });
      return;
    }
    var b2 = body('<h3>ورود یا ثبت‌نام</h3>' + seg() + '<form novalidate><label for="hvaM">شمارهٔ همراه</label>' +
      '<input id="hvaM" class="ltr" inputmode="numeric" autocomplete="tel" placeholder="09xxxxxxxxx" maxlength="14" value="' + esc(mobile) + '">' +
      '<p class="hva-err" role="alert"></p><button class="hva-btn">دریافت کد تأیید</button></form>' +
      '<p class="hva-note">اگر اولین بار است، با همین شماره حسابتان ساخته می‌شود. یک کد شش‌رقمی برایتان پیامک می‌شود.</p>');
    bindSeg(b2);
    bind(b2.querySelector('form'), function () {
      var m = normPhone(document.getElementById('hvaM').value);
      if (!/^09\d{9}$/.test(m)) throw new Error('شمارهٔ همراه باید ۱۱ رقم و با ۰۹ شروع شود.');
      return call('sendCode', m).then(function (d) { mobile = m; stepCode(d || {}); });
    });
  }
  function stepCode(d) {
    var b = body('<h3>کد تأیید</h3><p class="hva-sub">کد شش‌رقمی به شمارهٔ <b style="direction:ltr;unicode-bidi:isolate">' + esc(faD(mobile)) + '</b> پیامک شد.</p>' +
      '<form novalidate><label for="hvaC">کد تأیید</label><input id="hvaC" class="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6">' +
      '<p class="hva-err" role="alert">' + (d.waiting ? 'کد قبلی هنوز معتبر است؛ همان را وارد کنید.' : (d.confirmed === false ? 'اگر کد رسیده، همین‌جا وارد کنید.' : '')) + '</p>' +
      '<button class="hva-btn">تأیید و ادامه</button></form>' +
      '<button type="button" class="hva-btn line" id="hvaRe" disabled>ارسال دوباره</button>' +
      '<p class="hva-note"><button type="button" class="hva-link" id="hvaChg">تغییر شماره</button></p>');
    var inp = document.getElementById('hvaC');
    inp.addEventListener('input', function () { inp.value = en(inp.value).replace(/\D/g, '').slice(0, 6); if (inp.value.length === 6) b.querySelector('form').requestSubmit && b.querySelector('form').requestSubmit(); });
    bind(b.querySelector('form'), function () {
      var c = en(inp.value).replace(/\D/g, '');
      if (c.length !== 6) throw new Error('کد شش‌رقمی را کامل بنویسید.');
      return call('verify', mobile, c).then(afterToken);
    });
    document.getElementById('hvaChg').onclick = stepStart;
    var re = document.getElementById('hvaRe'), until = Date.now() + 1000 * (Number(d.retryAfter) || 60);
    clearInterval(timer);
    timer = setInterval(function () {
      var left = Math.ceil((until - Date.now()) / 1000);
      if (!re.isConnected) { clearInterval(timer); return; }
      if (left > 0) { re.disabled = true; re.textContent = 'ارسال دوباره تا ' + faD(left) + ' ثانیهٔ دیگر'; }
      else { re.disabled = false; re.textContent = 'ارسال دوباره'; clearInterval(timer); }
    }, 250);
    re.onclick = function () { re.disabled = true; call('sendCode', mobile).then(stepCode, function (x) { b.querySelector('.hva-err').textContent = x.message; re.disabled = false; }); };
  }
  function afterToken(r) {
    write(TOKEN_KEY, r.token);
    if (r.known === false) return stepName();
    return call('myProfile', r.token).then(function (p) { done(saveUser(p)); }, function () { stepName(); });
  }
  function stepName() {
    mustName = true;
    var b = body('<h3>تکمیل ثبت‌نام</h3><p class="hva-sub">برای ساخت حساب، نام و نام خانوادگی لازم است. فقط همین یک بار؛ با این حساب در همهٔ طرح‌های حلقه وصل وارد می‌شوید.</p>' +
      '<form novalidate><div class="hva-two"><div><label for="hvaF">نام</label><input id="hvaF" autocomplete="given-name" maxlength="40"></div>' +
      '<div><label for="hvaL">نام خانوادگی</label><input id="hvaL" autocomplete="family-name" maxlength="40"></div></div>' +
      '<details><summary>ساخت نام کاربری و رمز <small>(اختیاری؛ برای ورود بدون پیامک)</small></summary>' +
      '<label for="hvaNU">نام کاربری (حروف انگلیسی)</label><input id="hvaNU" class="ltr" autocomplete="username" autocapitalize="none">' +
      '<label for="hvaNP">رمز عبور <small>(حداقل ۶ نویسه)</small></label><input id="hvaNP" class="ltr" type="password" autocomplete="new-password"></details>' +
      '<p class="hva-err" role="alert"></p><button class="hva-btn">ثبت و ادامه</button></form>' +
      '<p class="hva-note">بدون نام و نام خانوادگی، ثبت‌نام انجام نمی‌شود.</p>');
    bind(b.querySelector('form'), function () {
      var f = document.getElementById('hvaF').value.trim(), l = document.getElementById('hvaL').value.trim();
      var nu = document.getElementById('hvaNU').value.trim(), np = document.getElementById('hvaNP').value;
      if (f.length < 2) throw new Error('نام را بنویسید.');
      if (l.length < 2) throw new Error('نام خانوادگی را بنویسید.');
      if (nu && np.length < 6) throw new Error('رمز عبور حداقل ۶ نویسه باشد.');
      return call('saveName', token(), f, l)
        .then(function () { if (nu) return call('setMyLogin', token(), nu, np); })
        .then(function () { return call('myProfile', token()); })
        .then(function (p) { done(saveUser(p)); });
    });
  }
  function stepAccount() {
    var u = api.user() || {};
    var nm = ((u.first || '') + ' ' + (u.last || '')).trim();
    var b = body('<h3>حساب من</h3><div class="hva-me"><span class="hva-av">' + esc((u.first || '؟').charAt(0)) + '</span><div><b>' + esc(nm || 'کاربر حلقه وصل') + '</b>' +
      '<small>' + esc(faD(u.mobile || '')) + (u.username ? ' · ' + esc(u.username) : '') + '</small></div></div>' +
      '<a class="hva-btn" href="/me.html" style="text-decoration:none;display:grid;place-items:center">داشبورد من: نوبت‌ها و فعالیت‌ها</a>' +
      '<p class="hva-note">با همین حساب در این طرح‌ها وارد هستید:</p><ul class="hva-sites"><li>حلقه وصل</li><li>قرار پرچم</li><li>از شما آموختم</li><li>بانوان مبعوث</li></ul>' +
      '<details' + (u.username ? '' : ' open') + '><summary>' + (u.username ? 'تغییر نام کاربری و رمز' : 'ساخت نام کاربری و رمز (برای ورود بدون پیامک)') + '</summary>' +
      '<form novalidate><label for="hvaNU">نام کاربری (حروف انگلیسی)</label><input id="hvaNU" class="ltr" autocomplete="username" autocapitalize="none" value="' + esc(u.username || '') + '">' +
      '<label for="hvaNP">رمز عبور تازه <small>(حداقل ۶ نویسه)</small></label><input id="hvaNP" class="ltr" type="password" autocomplete="new-password">' +
      '<p class="hva-err" role="alert"></p><button class="hva-btn">ذخیره</button></form></details>' +
      '<button type="button" class="hva-btn line" id="hvaOk">بستن</button><button type="button" class="hva-btn danger" id="hvaOut">خروج از حساب</button>');
    bind(b.querySelector('form'), function () {
      var nu = document.getElementById('hvaNU').value.trim(), np = document.getElementById('hvaNP').value;
      if (!nu) throw new Error('نام کاربری را بنویسید.');
      if (np.length < 6) throw new Error('رمز عبور حداقل ۶ نویسه باشد.');
      return call('setMyLogin', token(), nu, np).then(function () { return call('myProfile', token()); }).then(function (p) { saveUser(p); changed(); stepAccount(); });
    });
    document.getElementById('hvaOk').onclick = function () { done(api.user()); };
    document.getElementById('hvaOut').onclick = function () { api.logout(); close(); };
  }

  /* ---------- رابط عمومی ---------- */
  var api = {
    token: token,
    user: function () { var u = cached(); if (u) u.token = token(); return u; },
    /* اگر کاربر وارد است بی‌درنگ برمی‌گردد؛ وگرنه پنجرهٔ ورود/ثبت‌نام باز می‌شود */
    require: function (opts) {
      var u = api.user();
      if (u && u.first) return Promise.resolve(u);
      return new Promise(function (ok, no) {
        resolveFn = ok; rejectFn = no; why = (opts && opts.reason) || ''; mode = 'phone';
        open();
        var r = raw();
        if (token() && r && r.pendingName) stepName(); else stepStart();
      });
    },
    account: function () {
      if (!api.user()) return api.require().catch(function () {});
      why = ''; open(); stepAccount();
      return new Promise(function (ok, no) { resolveFn = ok; rejectFn = function () { ok(api.user()); }; });
    },
    logout: function () { write(TOKEN_KEY, null); write(USER_KEY, null); changed(); },
    onChange: function (f) { listeners.push(f); },
    call: call
  };
  window.HVAuth = api;

  /* دکمه‌های «ورود / ثبت‌نام» هر صفحه: هر عنصری با data-hv-account */
  function mountButtons() {
    var u = api.user();
    [].forEach.call(document.querySelectorAll('[data-hv-account]'), function (el) {
      el.textContent = u ? (u.first ? u.first : 'حساب من') : 'ورود / ثبت‌نام';
      el.setAttribute('aria-label', u ? 'حساب من' : 'ورود یا ثبت‌نام');
      if (!el.dataset.hvBound) {
        el.dataset.hvBound = '1';
        el.addEventListener('click', function (e) {
          e.preventDefault();
          if (api.user()) { if (el.getAttribute('data-hv-account') === 'page') location.href = '/me.html'; else api.account(); }
          else api.require().catch(function () {});
        });
      }
    });
  }
  /* بررسی اعتبار نشست در پس‌زمینه (توکن منقضی یا حساب حذف‌شده) */
  function refresh() {
    var t = token(); if (!t) { if (read(USER_KEY)) write(USER_KEY, null); return; }
    call('myProfile', t).then(function (p) { saveUser(p); changed(); }, function (x) {
      if (/وارد شوید/.test(x.message)) { api.logout(); }
      else if (/مشخصات/.test(x.message)) { write(USER_KEY, JSON.stringify({ mobile: '?', first: '', pendingName: true })); changed(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountButtons(); refresh(); });
  else { mountButtons(); refresh(); }
})();
