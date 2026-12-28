window.DAVET = {
  gelin: 'Selcen Merve',
  damat: 'Serkan',
  ilkIsim: 'gelin',
  gelinAile: { anne: '', baba: '', soyad: '' },
  damatAile: { anne: '', baba: '', soyad: '' },
  baslangic: '2027-07-10T20:00:00+03:00',
  davetBaslangic: '2027-07-10T19:00:00+03:00',
  bitis: '2027-07-11T00:30:00+03:00',
  tarih: { gun: '10', ay: 'Temmuz', yil: '2027', haftaGunu: 'Cumartesi', saat: '20.00', yemek: '19.00' },
  mekan: { ad: 'Çırağan Sarayı', adres: 'Çırağan Caddesi No. 32, Beşiktaş, İstanbul' },
  program: [
    { saat: '18.30', ad: 'Karşılama' },
    { saat: '19.00', ad: 'Akşam yemeği' },
    { saat: '20.00', ad: 'Gelin ve damadın girişi' },
    { saat: '20.15', ad: 'İlk dans' },
    { saat: '21.30', ad: 'Pasta' },
    { saat: '22.00', ad: 'Müzik ve eğlence' }
  ],
  lcvSonTarih: '26 Haziran',
  telefon: { ad: '', no: '' }
};
(function () {
  var D = window.DAVET;
  var p = new URLSearchParams(location.search);
  D.davetli = (p.get('davetli') || 'Yılmaz Ailesi').slice(0, 60);
  D.enFazlaKisi = Math.min(8, Math.max(1, parseInt(p.get('kisi') || '4', 10) || 4));

  var utc = function (s) { return new Date(s).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
  D.takvimLinki = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent((D.ilkIsim === 'damat' ? D.damat + ' ve ' + D.gelin : D.gelin + ' ve ' + D.damat) + ' düğün')
    + '&dates=' + utc(D.davetBaslangic || D.baslangic) + '/' + utc(D.bitis)
    + '&location=' + encodeURIComponent(D.mekan.ad + ', ' + D.mekan.adres);
  var k = encodeURIComponent(D.mekan.ad + ', ' + D.mekan.adres);
  D.harita = {
    google: 'https://www.google.com/maps/dir/?api=1&destination=' + k,
    apple: 'https://maps.apple.com/?daddr=' + k,
    yandex: 'https://yandex.com.tr/maps/?text=' + k
  };
  D.kalanGun = function () { return Math.max(0, Math.ceil((new Date(D.baslangic) - Date.now()) / 864e5)); };
  var anahtar = 'davet-lcv:' + D.davetli;
  D.lcvOku = function () { try { return JSON.parse(localStorage.getItem(anahtar)); } catch (e) { return null; } };
  D.lcvYaz = function (v) { try { localStorage.setItem(anahtar, JSON.stringify(v)); } catch (e) {} return v; };
  D.lcvSil = function () { try { localStorage.removeItem(anahtar); } catch (e) {} };
})();
