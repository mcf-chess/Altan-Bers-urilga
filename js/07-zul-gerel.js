/* =====================================================================
   07. ЗУЛ ГЭРЭЛ
   ---------------------------------------------------------------------
   Нүүр хэсгийн дээд талд долгионтой утсан дээр
   алтан, цагаан, улаан жижиг гэрлүүд анивчина.
   ===================================================================== */

(function () {

  var zul = document.getElementById('zul');

  // Гэрлийн өнгөнүүд (ихэнх нь алтан)
  var ungunuud = ['#f3dc98', '#ffe9b0', '#fff6e0', '#d9b25a', '#e0574e'];

  // Утасны хэлбэр: 4 долгион
  var DOLGION = 4;
  var GERLIIN_TOO = 44;

  // 1. Утсыг SVG-ээр зурна (өргөн 1000, өндөр 110)
  var zam = 'M0 8';
  for (var i = 0; i < DOLGION; i++) {
    var x1 = (i + 0.5) * (1000 / DOLGION);
    var x2 = (i + 1) * (1000 / DOLGION);
    zam += ' Q' + x1 + ' 78 ' + x2 + ' 8';
  }
  zul.innerHTML = '<svg viewBox="0 0 1000 110" preserveAspectRatio="none"><path d="' + zam + '"/></svg>';

  // 2. Утасны дагуу гэрлүүдийг байрлуулна
  var path = zul.querySelector('path');
  var urt = path.getTotalLength();

  for (var k = 1; k < GERLIIN_TOO; k++) {
    var tseg = path.getPointAtLength(urt * k / GERLIIN_TOO);
    var gerel = document.createElement('span');
    gerel.className = 'chiiden';
    gerel.style.left = (tseg.x / 10) + '%';          // 1000 → 100%
    gerel.style.top  = tseg.y + 'px';
    gerel.style.setProperty('--ungu', ungunuud[k % ungunuud.length]);
    gerel.style.setProperty('--d', (-Math.random() * 2.4).toFixed(2) + 's');
    zul.appendChild(gerel);
  }

})();
