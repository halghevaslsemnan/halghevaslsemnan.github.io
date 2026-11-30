/* حلقه وصل – منطق مشترک سایت */
var API_URL = 'https://script.google.com/macros/s/AKfycbwbNCuXnyqKQECVikgn_THmzUqxG7VKLB4EobEAL53DZB5skCHYxCDZs6Y9jX8RY4Qi/exec';   // آدرس وب‌اپ Apps Script حلقه وصل
var PLAN_APIS = {
  az: 'https://script.google.com/macros/s/AKfycbz8zLQvs6c29FmelQy9R9kz6EqBnG0mKYCCTrNgQV87kremyoz83VbRbtF4MIYbupo/exec',
  parcham: 'https://script.google.com/macros/s/AKfycbzIo4UmvU1tAWtJv_LWCjwFcRhmmlkhnLH_OhgpLQH6ary5MD0MtnYZnScoDeHq-Ro1/exec'
};

var DEFAULT_SITE = {
  notice: '',
  heroTitle: 'حلقه وصل',
  heroSub: 'پیوند ظرفیت‌های مردمی فرهنگی و اجتماعی استان سمنان',
  heroText: 'حلقه وصل شبکه‌ای مردمی است از آدم‌ها، گروه‌ها، تشکل‌ها و مجموعه‌هایی که داوطلبانه و خودجوش کنار هم آمده‌اند تا ظرفیت‌های پراکندهٔ شهر و محله را به هم برسانند و کار خوب را پرشمارتر کنند.',
  vision: 'شبکه‌ای مردمی، فراگیر، منسجم و هم‌افزا که در عرصه‌های فرهنگی و اجتماعی استان جریان‌ساز باشد',
  visionText: 'ما خودمان را «حلقهٔ میانی» می‌دانیم؛ میان مردم و ایده‌ها، میان محله‌ها و امکانات، و میان کنشگرانی که هر کدام گوشه‌ای از کار را گرفته‌اند. هر عضو هویت مستقل خودش را دارد و در کنار دیگران، هویتی جمعی می‌سازد.',
  doTitle: 'چه می‌کنیم؟',
  does: [
    { t: 'شناسایی ظرفیت‌ها', d: 'آدم‌ها و مجموعه‌های دغدغه‌مند هر محله را پیدا می‌کنیم و می‌شناسیم.' },
    { t: 'پیوند و شبکه‌سازی', d: 'ظرفیت‌های پراکنده را به هم وصل می‌کنیم تا کار تکراری کم و هم‌افزایی بیشتر شود.' },
    { t: 'توانمندسازی', d: 'با آموزش، ابزار و تجربه‌های موفق، دست کنشگران مردمی را پرتر می‌کنیم.' },
    { t: 'محله‌محوری', d: 'کار را از دل محله و با مشارکت خود اهالی شروع می‌کنیم، نه از پشت میز.' }
  ],
  fields: ['قرآن و معارف', 'هیئت و مسجد', 'کتاب و کتابخوانی', 'رسانه و فضای مجازی', 'تربیت کودک و نوجوان', 'خانواده', 'جوانان', 'ورزش', 'گردشگری و میراث بومی', 'تغذیه و سلامت', 'یاد شهیدان', 'همدلی و کمک مؤمنانه'],
  values: [
    { t: 'پشتیبان، نه جایگزین', d: 'کار میدانی را به خود مردم می‌سپاریم؛ سهم ما برنامه‌ریزی، هماهنگی و پشتیبانی است.' },
    { t: 'بی‌ادعا و بی‌هیاهو', d: 'کار را بی‌سروصدا و برای خود کار انجام می‌دهیم.' },
    { t: 'دور از جناح‌بندی', d: 'وارد رقابت‌های سیاسی و کارهای زودبازده نمی‌شویم؛ نگاهمان به اثر ماندگار است.' },
    { t: 'مردمی می‌مانیم', d: 'ارزش ما به مردمی بودن ماست و آن را حفظ می‌کنیم.' },
    { t: 'همهٔ استان', d: 'از غربی‌ترین تا شرقی‌ترین و از شمالی‌ترین تا جنوبی‌ترین نقطهٔ استان را می‌بینیم.' },
    { t: 'احترام به استقلال', d: 'از مجموعه‌های مردمی حمایت می‌کنیم، بی‌آنکه هویت و استقلالشان را بگیریم.' }
  ],
  plans: [
    { id: 'parcham', title: 'قرار پرچم', desc: 'پرچمداران خیابان؛ نوبت پرچمداری خود را ثبت کنید و پرچم ایران را برافراشته نگه داریم.', url: '/gharar-parcham/', logo: '/gharar-parcham/logo.webp', status: 'live', tag: 'در حال اجرا', live: 'parcham', adminUrl: '/gharar-parcham/?page=admin' },
    { id: 'az', title: 'از شما آموختم', desc: 'جایگاه شنیدن صدای مردم؛ هر هفته یک پرسش و یک تریبون آزاد برای گفت‌وگو.', url: '/az-shoma-amookhtam/', logo: '/az-shoma-amookhtam/logo.png', status: 'live', tag: 'چهارشنبه‌شب‌ها', live: 'az', adminUrl: '/az-shoma-amookhtam/admin.html' },
    { id: 'aval', title: 'اول تو بگو', desc: 'بازی گفت‌وگومحور برای نوجوانان مدارس.', url: '', logo: '', status: 'soon', tag: 'به‌زودی', live: '', adminUrl: '' }
  ],
  contact: {
    intro: 'پیشنهاد، ایده یا آمادگی همکاری دارید؟ خوشحال می‌شویم از شما بشنویم.',
    phone: '', eitaa: '@halghevasl_semnan', bale: '', email: '', address: 'سمنان', hours: ''
  },
  footer: 'حلقه وصل · سمنان'
};

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fa(n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }

function apiReady() { return API_URL.indexOf('script.google.com') > -1; }
function api(fn) {
  var args = Array.prototype.slice.call(arguments, 1);
  if (!apiReady()) return Promise.reject(new Error('سرور هنوز وصل نشده است.'));
  return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
    .then(function (r) { return r.json(); }, function () { throw new Error('ارتباط با سرور برقرار نشد.'); })
    .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'خطای سرور'); return j.data; });
}
function merge(a, b) { var o = {}; for (var k in a) o[k] = a[k]; for (var k2 in (b || {})) if (b[k2] !== undefined && b[k2] !== null) o[k2] = b[k2]; return o; }

// داده‌های سایت: اول نسخهٔ ذخیره‌شده (سریع)، بعد نسخهٔ تازه از سرور
function loadSite(render) {
  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('hv_site') || 'null'); } catch (e) {}
  var site = merge(DEFAULT_SITE, cached);
  site.contact = merge(DEFAULT_SITE.contact, site.contact);
  render(site);
  if (!apiReady()) return;
  api('getSite').then(function (s) {
    try { localStorage.setItem('hv_site', JSON.stringify(s)); } catch (e) {}
    var fresh = merge(DEFAULT_SITE, s); fresh.contact = merge(DEFAULT_SITE.contact, fresh.contact);
    render(fresh);
  }).catch(function () {});
}

function renderChrome(site) {
  var n = $('notice'); if (n) { n.textContent = site.notice || ''; n.hidden = !site.notice; }
  var f = $('footText'); if (f) f.textContent = site.footer || '';
}

// اطلاعات زندهٔ هر طرح از سرور خودش
function planCall(key, fn, args) {
  return fetch(PLAN_APIS[key], { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args || [] }) })
    .then(function (r) { return r.json(); });
}
var LIVE = {
  az: function (box) {
    planCall('az', 'getStatus', ['']).then(function (s) {
      if (!s || s.__error || !s.question) return;
      box.innerHTML = '<div class="meta">پرسش این هفته' +
        '<span class="st ' + (s.open ? 'open' : 'closed') + '">' + (s.open ? 'ثبت‌نام باز است' : 'ثبت‌نام بسته است') + '</span></div>' +
        '<div class="q">' + esc(s.question) + '</div>' +
        '<div class="meta">' + esc([s.dateText, s.timeText, s.location].filter(Boolean).join(' · ')) + '</div>';
    }).catch(function () {});
  },
  parcham: function (box) {
    planCall('parcham', 'config').then(function (j) {
      var t = j && j.ok && j.data && j.data.texts; if (!t) return;
      var line = String(t.intro || '').split(/\n+/).map(function (x) { return x.trim(); })
        .filter(function (x) { return x && !/^«?\s*(به نام|بسم)/.test(x); })[0] || '';
      if (line.length > 150) line = line.slice(0, 150) + '…';
      box.innerHTML = '<div class="q">' + esc(t.title || 'قرار پرچم') + '</div>' + (line ? '<div class="meta">' + esc(line) + '</div>' : '');
    }).catch(function () {});
  }
};
