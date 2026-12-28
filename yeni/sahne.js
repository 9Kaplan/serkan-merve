// Dört davetiyenin ortak betiği. İçerik davet.js'ten gelir.
(function () {
  var D = window.DAVET, $ = function (i) { return document.getElementById(i); }, kok = document.documentElement, t = D.tarih;
  var az = matchMedia('(prefers-reduced-motion: reduce)').matches, sure = +document.body.dataset.sure || 3200;
  var g = D.gelin.split(' ');
  var m = { gelin1: g[0], gelin2: g.slice(1).join(' '), gelin: D.gelin, damat: D.damat, gun: t.gun, ay: t.ay, yil: t.yil, hafta: t.haftaGunu, yemek: t.yemek, saat: t.saat, mekan: D.mekan.ad, metin: 'En mutlu günümüzde sizi de aramızda görmekten onur duyarız.' };
  document.querySelectorAll('[data-m]').forEach(function (e) { e.textContent = m[e.dataset.m]; });
  document.title = D.gelin + ' ve ' + D.damat; $('yol').href = D.harita.google;
  document.querySelectorAll('section').forEach(function (s) { s.querySelectorAll('.gel').forEach(function (e, i) { if (!e.style.getPropertyValue('--g')) e.style.setProperty('--g', i); }); });
  var acildi = false, kap = $('kap');
  function ac(hemen) {
    if (acildi) return; acildi = true;
    $('ac').classList.add('gidiyor'); document.body.classList.remove('kapali');
    setTimeout(function () { kok.classList.remove('kilit'); kap.focus({ preventScroll: true }); }, hemen || az ? 0 : sure * .7);
    setTimeout(function () { $('ac').classList.add('bitti'); }, hemen || az ? 0 : sure);
  }
  $('ac').addEventListener('click', function () { ac(); });
  var y0 = null;
  $('ac').addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  $('ac').addEventListener('touchmove', function (e) { if (y0 !== null && Math.abs(e.touches[0].clientY - y0) > 40) ac(); }, { passive: true });
  document.querySelectorAll('.asagi').forEach(function (a) { a.addEventListener('click', function () { a.closest('section').nextElementSibling.scrollIntoView({ behavior: az ? 'auto' : 'smooth' }); }); });
  var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('gor'); }); }, { root: kap, threshold: .35 });
  document.querySelectorAll('section').forEach(function (s) { io.observe(s); });
  var ses = $('ses'), md = $('muzik');
  function durum() { md.setAttribute('aria-pressed', !ses.paused); }
  md.addEventListener('click', function () { if (ses.paused) { if (ses.error) ses.load(); var p = ses.play(); if (p) p.catch(durum); } else ses.pause(); });
  ses.addEventListener('play', durum); ses.addEventListener('pause', durum);
  document.addEventListener('visibilitychange', function () { if (document.hidden) ses.pause(); });
  if (/acik=1/.test(location.search)) ac(true);
})();
