/* حلقه وصل – منطق مشترک سایت */
var API_URL = 'https://script.google.com/macros/s/AKfycbwbNCuXnyqKQECVikgn_THmzUqxG7VKLB4EobEAL53DZB5skCHYxCDZs6Y9jX8RY4Qi/exec';   // آدرس وب‌اپ Apps Script حلقه وصل
var PLAN_APIS = {
  az: 'https://script.google.com/macros/s/AKfycbz8zLQvs6c29FmelQy9R9kz6EqBnG0mKYCCTrNgQV87kremyoz83VbRbtF4MIYbupo/exec',
  parcham: 'https://script.google.com/macros/s/AKfycbzIo4UmvU1tAWtJv_LWCjwFcRhmmlkhnLH_OhgpLQH6ary5MD0MtnYZnScoDeHq-Ro1/exec'
};

// عرصه‌های نبرد بانوان (فرم ثبت‌نام و پنل مدیریت)
var BANOVAN_FIELDS = [{"t": "جهاد فکری", "s": "ایجاد و تکثیر گروه‌های فکر و اندیشه", "b": ["تقویت عقلانیت دینی و انقلابی از طریق سیرهای مطالعاتی", "انتقال گفتمان الگوی سوم زن؛ زن مسلمان انقلابی مبارز در سه ساحت فردی، خانوادگی و اجتماعی", "ایجاد و تکثیر پاتوق‌ها و مواکب گفت‌وگو در میدان‌ها برای تبیین اندیشهٔ رهبری", "تقویت هویت خردمندانه برای خودباوری و دشمن‌شناسی"]}, {"t": "جهاد تبیین", "s": "روایت، هنر و رسانه", "b": ["تبیین پیام‌های رهبری", "روایت فتوحات و پیشرفت", "روایت الگوی زن مسلمان انقلابی مبارز", "روایت شهدای زن، با تأکید بر شهدای خانوادهٔ رهبر شهید و شهدای میناب", "روایت ایستادگی و حماسه‌سرایی: شعرخوانی، موسیقی، مداحی، سرود، تئاتر، رجزخوانی، پرده‌خوانی و...", "روایت مواسات و کمک‌های مؤمنانه", "روایت حضور و نقش‌آفرینی مردم در میدان", "افشای طرح‌ها و نقشه‌های دشمن", "روایت افول آمریکا و اسرائیل", "روشنگری دربارهٔ شبهات"]}, {"t": "جهاد تربیت نسل و تحکیم خانواده", "s": "لشکر حق در برابر لشکر باطل", "b": ["حمایت از ازدواج آسان", "حمایت از راهکارهای تحکیم بنیان خانواده", "حمایت از فرزندآوری", "تربیت کودک و نوجوان آگاه، مسئول و متعهد"]}, {"t": "جهاد حمایت از اقتصاد مقاومتی", "s": "تولید، مصرف و بازار ایرانی", "b": ["مشارکت و سرمایه‌گذاری خرد در تولید محصولات ایرانی (نوشت‌افزار، اسباب‌بازی و...)", "مدیریت اقتصاد خانواده و صرفه‌جویی در مصرف", "تولید و ترویج محصولات خانگی", "برپایی بازارچهٔ تولیدات خانگی در میدان‌ها، هیئت‌ها و...", "معرفی و روایت کالای ایرانی در خانه، میدان، مدرسه و...", "راه‌اندازی تعاونی در مجموعه‌های مردمی، هیئت‌ها و محله‌ها", "معرفی و تحریم کالاهای صهیونیستی در خانه، میدان، مدرسه و..."]}, {"t": "جهاد معنوی در زیست‌بوم تربیتی", "s": "ترویج روایت الهی در تبیین صحنه و تصحیح نگرش", "b": ["ایجاد و تکثیر روضه‌های خانگی", "ایجاد و تکثیر خانه‌های قرآنی", "برگزاری اعتکاف‌های دختران و بانوان", "برگزاری هیئت‌های دختران و بانوان", "دعا و توسل در میدان‌ها: سورهٔ فتح، دعای توسل، دعای چهاردهم صحیفهٔ سجادیه، نماز استغاثه و...", "ایجاد و تکثیر مهدیه‌های خانگی"]}, {"t": "جهاد خدمت و کمک مؤمنانه", "s": "هر ایرانی، یک خدمت", "b": ["حمایت از جبههٔ مقاومت", "تکریم مستمر خانوادهٔ شهدا، ایثارگران و آسیب‌دیدگان جنگ", "آمادگی برای بحران‌ها با آموزش کمک‌های اولیه", "هر ایرانی یک خدمت: به میدان، محله، مسجد، همسایه، مدرسه، اقوام و...", "شناسایی متخصصان محله و فعال کردنشان در مسجد و گروه‌های جهادی برای حل مسائل"]}, {"t": "جهاد دعوت به یاری جبههٔ حق", "s": "دعوت و پیوند", "b": ["دعوت دختران و بانوان مستعد", "معرفی عرصه‌های نبرد بانوان", "اتصال به ظرفیت‌های فعال"]}];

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
  howIntro: 'حلقه وصل ساختاری شبکه‌ای دارد، نه سلسله‌مراتبی. کار میدانی را خود فعالان و گروه‌های مردمی پیش می‌برند و سهم ما هدایت، هماهنگی، پشتیبانی و تسهیل‌گری است. این کار از دو راه پیش می‌رود:',
  ways: [{"t": "حلقه‌های تخصصی", "d": "هر حلقه روی یک موضوع کار می‌کند؛ علاقه‌مندان و کنشگران همان عرصه را پیدا می‌کند و با دوره‌های آموزشی و برنامه‌های مشخص، شبکهٔ مردمی آن عرصه را گسترده‌تر می‌کند."}, {"t": "حرکت‌های عمومی", "d": "برنامه‌هایی با مخاطب گسترده که با همراهی مجموعه‌های مرتبط به حرکتی عمومی در شهر تبدیل می‌شوند؛ مثل «قرار پرچم» و «از شما آموختم»."}],
  steps: [{"t": "شناخت صحنه", "d": "گفت‌وگو با فعالان و نخبگان میدانی و جمع‌بندی نظر آن‌ها"}, {"t": "ظرفیت‌یابی", "d": "شناسایی تجربه‌ها، ایده‌ها، آدم‌ها و امکانات موجود"}, {"t": "هم‌افزایی", "d": "کنار هم آوردن صاحبان ایده و تجربه و انتخاب کارهای محوری"}, {"t": "پشتیبانی و شتاب‌دهی", "d": "الگوسازی از کارهای شاخص و همراه کردن دستگاه‌ها برای پشتیبانی از گروه‌های مردمی"}, {"t": "ارزیابی و روایت", "d": "ثبت قوت‌ها و ضعف‌ها از نگاه مخاطبان و به اشتراک گذاشتن تجربه‌ها"}],
  networksIntro: 'هر حلقه، جمعی از فعالان یک عرصه است که با هم کار می‌کنند. اگر در یکی از این عرصه‌ها فعالید یا دغدغه‌اش را دارید، از صفحهٔ تماس با ما خبرمان کنید.',
  networks: [{"t": "قرآن", "d": "ترویج جلسه‌های خانگی و تخصصی قرآن و سبک زندگی قرآنی"}, {"t": "هیئت", "d": "پیوند هیئت‌ها و روضه‌های خانگی و کمک به رشد کمی و کیفی آن‌ها"}, {"t": "جهاد و شهادت", "d": "زنده نگه‌داشتن فرهنگ ایثار، تربیت راوی و معرفی شهدای شاخص استان"}, {"t": "امر به معروف", "d": "گفتمان‌سازی امر به معروف و ترویج شیوه‌های درست مطالبه‌گری"}, {"t": "ادیان و مذاهب", "d": "همبستگی قومی و مذهبی و آگاهی‌بخشی دربارهٔ جریان‌های انحرافی"}, {"t": "حقوق‌دانان", "d": "دفاع تخصصی و مردمی از حقوق عامه و میز مشاورهٔ حقوقی برای مردم"}, {"t": "ورزش", "d": "شادابی و اخلاق پهلوانی و آوردن ورزشکاران جوانمرد پای کار مردم"}, {"t": "گردشگری", "d": "گردشگری سالم و تمدنی، با برنامه‌های ویژهٔ نوجوانان"}, {"t": "خانواده", "d": "همراهی خانواده‌ها پیش از ازدواج، در آغاز زندگی و پس از آن"}, {"t": "جمعیت", "d": "تقویت جایگاه مادری و فرزندآوری و حمایت از حیات جنین"}, {"t": "تربیت نوجوان", "d": "گسترش و بهبود کارهای تربیتی مردمی برای نوجوانان"}, {"t": "تربیت کودک", "d": "توانمندسازی خانواده‌ها و مربیان و راه‌اندازی حلقه‌های مادرانه"}, {"t": "بازی", "d": "نشاط محله با بازی‌های گروهی و آموزنده"}, {"t": "مهدویت", "d": "جاری کردن یاد امام زمان (عج) در زندگی روزمره"}, {"t": "فرهنگیان جوان", "d": "شبکهٔ معلمان جوان برای تحول و عدالت آموزشی"}, {"t": "عفاف و حجاب", "d": "حلقه‌های دخترانه، پویش‌ها و کارهای هنری خلاقانه در این عرصه"}, {"t": "نوشت‌افزار", "d": "سهم بیشتر نوشت‌افزار ایرانی و شخصیت‌های ایرانی‌اسلامی"}, {"t": "نهج‌البلاغه", "d": "حلقه‌های نهج‌البلاغه‌خوانی و آشنایی با سیرهٔ عملی آن"}, {"t": "سلامت", "d": "ترویج سبک زندگی سالم با کمک فعالان این عرصه"}, {"t": "روایت", "d": "ثبت و روایت تجربه‌ها و کارهای خوب مردم"}],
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
    { id: 'parcham', title: 'قرار پرچم', desc: 'پرچمداران خیابان؛ نوبت پرچمداری خود را ثبت کنید و پرچم ایران را برافراشته نگه داریم.',
      about: 'قرار پرچم دعوتی است به همهٔ مردم سمنان تا هر کس سهمی در برافراشته ماندن پرچم ایران در خیابان‌های شهر داشته باشد. در سایت طرح، روز و ساعتی را که برایتان مناسب است انتخاب می‌کنید و در نوبت خودتان پرچمدار خیابان می‌شوید. هر پرچمداری در جدول افتخار طرح ثبت می‌شود.', url: '/gharar-parcham/', logo: '/gharar-parcham/logo.webp', status: 'live', tag: 'در حال اجرا', live: 'parcham', adminUrl: '/gharar-parcham/?page=admin' },
    { id: 'az', title: 'از شما آموختم', desc: 'جایگاه شنیدن صدای مردم؛ هر هفته یک پرسش و یک تریبون آزاد برای گفت‌وگو.',
      about: 'از شما آموختم تریبونی آزاد برای شنیدن صدای مردم است. هر هفته یک پرسش دربارهٔ شهر و زندگی‌مان مطرح می‌شود و هر کس بخواهد، چند دقیقه پشت تریبون نظرش را می‌گوید. برای گرفتن نوبت صحبت، در سایت طرح ثبت‌نام کنید یا در محل برنامه به میز مسئول مراجعه کنید. حرف‌ها شنیده و پیگیری می‌شود.', url: '/az-shoma-amookhtam/', logo: '/az-shoma-amookhtam/logo.png', status: 'live', tag: 'دوشنبه‌شب‌ها', live: 'az', adminUrl: '/az-shoma-amookhtam/admin.html' },
    { id: 'banovan', title: 'بانوان مبعوث، پیشران خط مقدم', desc: 'کمک مالی، بانی شدن برای اقلام مورد نیاز و انتخاب عرصهٔ فعالیت بانوان استان سمنان.',
      about: 'بانوان مبعوث، پیشران خط مقدم، میدانی برای همراهی با بانوان فعال استان است. هر کس می‌تواند به یکی از سه شکل همراه شود: کمک مالی، بانی شدن برای بخشی از اقلام مورد نیاز، یا انتخاب یک یا چند عرصه از هفت عرصهٔ نبرد بانوان برای فعالیت.', url: '/banovan.html', logo: '/banovan-logo.webp', status: 'live', tag: 'همراهی باز است', live: '', adminUrl: '', pin: true },
    { id: 'aval', title: 'اول تو بگو', desc: 'بازی گفت‌وگومحور برای نوجوانان مدارس.',
      about: 'اول تو بگو یک بازی گفت‌وگومحور برای نوجوانان مدارس است که در حال طراحی است. به‌زودی خبرهایش را همین‌جا می‌گذاریم.', url: '', logo: '', status: 'soon', tag: 'به‌زودی', live: '', adminUrl: '' }
  ],
  contact: {
    intro: 'پیشنهاد، ایده یا آمادگی همکاری دارید؟ خوشحال می‌شویم از شما بشنویم.',
    phone: '', eitaa: 'halghevaslsemnan', aparat: 'halghevaslsemnan', bale: '', email: '', address: 'سمنان', hours: ''
  },
  footer: 'حلقه وصل · سمنان'
};

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fa(n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }

// سربرگ و پانویس مشترک همهٔ صفحه‌ها (لوگوی ثابت حلقه وصل)
function chrome(active) {
  var links = [['/', 'خانه', 'home'], ['/#plans', 'طرح‌ها', 'plans'], ['/about.html', 'درباره ما', 'about'], ['/contact.html', 'تماس با ما', 'contact']];
  var nav = links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === active ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('') +
    '<a class="login user" href="/me.html" data-hv-account="page">ورود / ثبت‌نام</a>' +
    '<a class="login" href="/admin.html">' + (session() ? 'پنل مدیریت' : 'ورود مدیران') + '</a>';
  var h = document.getElementById('top');
  if (h) {
    h.className = 'top';
    h.innerHTML = '<div class="wrap"><a class="brand" href="/"><img src="/logo.png" alt=""><b>حلقه وصل</b></a>' +
      '<button class="menuBtn" aria-expanded="false" aria-controls="nav">منو</button><nav id="nav">' + nav + '</nav></div>';
    var b = h.querySelector('.menuBtn'), n = h.querySelector('nav');
    b.onclick = function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
  }
  // حساب یکپارچهٔ کاربران (ورود و ثبت‌نام مشترک همهٔ طرح‌ها)
  if (!window.HVAuth && !document.getElementById('hvAuthJs')) { var sc = document.createElement('script'); sc.id = 'hvAuthJs'; sc.src = '/auth.js'; document.head.appendChild(sc); }
  var f = document.getElementById('foot');
  if (f) f.innerHTML = '<div class="wrap"><span id="footText"></span><nav><a href="https://eitaa.com/halghevaslsemnan" target="_blank" rel="noopener">کانال ایتا</a><a href="https://www.aparat.com/halghevaslsemnan" target="_blank" rel="noopener">آپارات</a><a href="/about.html">درباره ما</a><a href="/contact.html">تماس با ما</a></nav></div>';
}
// ---------- نشست مدیر (مشترک همهٔ صفحه‌ها و طرح‌ها) ----------
var PLAN_ADMIN = { az: '/az-admin.html', parcham: '/gharar-parcham/?page=admin' };
function session() { try { return JSON.parse(localStorage.getItem('hv_me') || 'null'); } catch (e) { return null; } }
function canDo(perm) { var m = session(); return !!(m && (m.super || (m.perms || []).indexOf(perm) > -1)); }
// ورود خودکار به پنل طرح‌ها با اطلاعاتی که مدیر کل ذخیره کرده
function planAuth() {
  var cred; try { cred = JSON.parse(localStorage.getItem('hv_cred') || 'null'); } catch (e) {}
  if (!cred || !canDo('parcham')) return Promise.resolve();
  return fetch(PLAN_APIS.parcham, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'adminLogin', args: [cred.u, cred.p, true] }) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (j && j.ok && j.data && j.data.token) { try { localStorage.setItem('parcham-admin-v17', j.data.token); } catch (e) {} } })
    .catch(function () {});
}
function openPlanAdmin(key) {
  var w = window.open('about:blank', '_blank');
  planAuth().then(function () { if (w) w.location = PLAN_ADMIN[key]; else location.href = PLAN_ADMIN[key]; });
}
function planLink(p) { return '/plan.html?id=' + encodeURIComponent(p.id || ''); }

function apiReady() { return API_URL.indexOf('script.google.com') > -1; }
function api(fn) {
  var args = Array.prototype.slice.call(arguments, 1);
  if (!apiReady()) return Promise.reject(new Error('سرور هنوز وصل نشده است.'));
  return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
    .then(function (r) { return r.json(); }, function () { throw new Error('ارتباط با سرور برقرار نشد.'); })
    .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'خطای سرور'); return j.data; });
}
// طرح‌های تازه‌ای که در نسخهٔ ذخیره‌شدهٔ سرور نیستند، به فهرست اضافه می‌شوند
function withPinned(plans) {
  plans = (plans || []).slice();
  DEFAULT_SITE.plans.forEach(function (p, i) {
    if (p.pin && !plans.some(function (x) { return x.id === p.id; })) plans.splice(Math.min(i, plans.length), 0, p);
  });
  return plans;
}
function merge(a, b) { var o = {}; for (var k in a) o[k] = a[k]; for (var k2 in (b || {})) if (b[k2] !== undefined && b[k2] !== null) o[k2] = b[k2]; return o; }

// داده‌های سایت: اول نسخهٔ ذخیره‌شده (سریع)، بعد نسخهٔ تازه از سرور
function loadSite(render) {
  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('hv_site') || 'null'); } catch (e) {}
  var site = merge(DEFAULT_SITE, cached);
  site.plans = withPinned(site.plans);
  site.contact = merge(DEFAULT_SITE.contact, site.contact);
  render(site);
  if (!apiReady()) return;
  api('getSite').then(function (s) {
    try { localStorage.setItem('hv_site', JSON.stringify(s)); } catch (e) {}
    var fresh = merge(DEFAULT_SITE, s); fresh.contact = merge(DEFAULT_SITE.contact, fresh.contact);
    fresh.plans = withPinned(fresh.plans);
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
      box.innerHTML = '<h2>پرسش این هفته <span class="st ' + (s.open ? 'open' : 'closed') + '">' + (s.open ? 'ثبت‌نام باز است' : 'ثبت‌نام بسته است') + '</span></h2>' +
        '<div class="q">' + esc(s.question) + '</div><div class="facts">' +
        [s.dateText, s.timeText, s.location].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
      box.hidden = false;
    }).catch(function () {});
  },
  parcham: function (box) {
    planCall('parcham', 'config').then(function (j) {
      var t = j && j.ok && j.data && j.data.texts; if (!t) return;
      var paras = String(t.intro || '').split(/\n+/).map(function (x) { return x.trim(); })
        .filter(function (x) { return x && !/^«?\s*(به نام|بسم)/.test(x); }).slice(0, 3);
      box.innerHTML = '<h2>' + esc(t.title || 'قرار پرچم') + '</h2><div class="prose">' + paras.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>';
      box.hidden = false;
    }).catch(function () {});
  }
};
