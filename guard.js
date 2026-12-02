// فقط مدیرِ واردشده‌ای که به این بخش دسترسی دارد این صفحه را می‌بیند
(function () {
  var me = null, need = (document.currentScript && document.currentScript.getAttribute('data-perm')) || '';
  try { me = JSON.parse(localStorage.getItem('hv_me') || 'null'); } catch (e) {}
  var ok = me && (!need || me.super || (me.perms || []).indexOf(need) > -1);
  if (!ok) location.replace('/admin.html');
})();
