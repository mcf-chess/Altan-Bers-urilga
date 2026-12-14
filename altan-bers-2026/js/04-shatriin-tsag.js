/* =====================================================================
   04. ШАТРЫН ЦАГ (тоолуур) + ХУАНЛИ + ГАЗРЫН ЗУРАГ
   ---------------------------------------------------------------------
   • Зүүн тал:  ёслол эхлэх хүртэл хэр хугацаа үлдсэн
   • Баруун тал: 2027 он гарах хүртэл хэр хугацаа үлдсэн
   Секунд бүр шинэчлэгдэнэ.
   ===================================================================== */

(function () {

  var yoslol = new Date(TOHIRGOO.yoslolEhleh);
  var shineOn = new Date(TOHIRGOO.shineOn);

  var tsagYoslol = document.getElementById('tsag-yoslol');
  var tsagShineOn = document.getElementById('tsag-shine-on');

  // Тоог 2 оронтой болгоно:  5 → "05"
  function hoyrOron(n) { return String(n).padStart(2, '0'); }

  // Үлдсэн хугацааг  "өдөр:цаг:мин:сек"  болгоно
  function uldsenHugatsaa(zorilgo) {
    var sec = Math.max(0, Math.floor((zorilgo - Date.now()) / 1000));
    var odor = Math.floor(sec / 86400); sec %= 86400;
    var tsag = Math.floor(sec / 3600);  sec %= 3600;
    var min  = Math.floor(sec / 60);    sec %= 60;
    return odor + ':' + hoyrOron(tsag) + ':' + hoyrOron(min) + ':' + hoyrOron(sec);
  }

  function shinechleh() {
    tsagYoslol.textContent  = (yoslol > Date.now()) ? uldsenHugatsaa(yoslol) : 'Эхэлсэн';
    tsagShineOn.textContent = (shineOn > Date.now()) ? uldsenHugatsaa(shineOn) : 'Шинэ он!';
  }

  shinechleh();
  setInterval(shinechleh, 1000);   // 1000 мс = 1 секунд тутамд


  /* ---------- Газрын зураг ---------- */
  document.getElementById('gazriin-zurag').href =
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(TOHIRGOO.gazar);


  /* ---------- Хуанлидаа нэмэх (.ics файл татна) ---------- */
  // Огноог хуанлийн хэлбэрт оруулна:  20261220T100000Z
  function huanliOgnoo(ognoo) {
    return new Date(ognoo).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  document.getElementById('huanli-tovch').addEventListener('click', function () {
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MCF//Altan Bers 2026//MN',
      'BEGIN:VEVENT',
      'UID:altan-bers-2026@mcf',
      'DTSTAMP:' + huanliOgnoo(new Date()),
      'DTSTART:' + huanliOgnoo(TOHIRGOO.yoslolEhleh),
      'DTEND:'   + huanliOgnoo(TOHIRGOO.yoslolDuusah),
      'SUMMARY:Алтан Бэрс 2026 — шагнал гардуулах ёслол',
      'LOCATION:' + TOHIRGOO.gazar,
      'DESCRIPTION:Монголын Шатрын Холбооны «Алтан Бэрс 2026» тэргүүн дээд шагнал гардуулах ёслол',
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Алтан Бэрс 2026', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');

    var holboos = document.createElement('a');
    holboos.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    holboos.download = 'altan-bers-2026.ics';
    document.body.appendChild(holboos);
    holboos.click();
    holboos.remove();
  });

})();
