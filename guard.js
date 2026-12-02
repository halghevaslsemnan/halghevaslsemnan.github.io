// فقط مدیرِ واردشده این صفحه را می‌بیند
(function () {
  var ok = false;
  try { ok = !!JSON.parse(localStorage.getItem('hv_cred') || 'null'); } catch (e) {}
  if (!ok) location.replace('/admin.html');
})();
