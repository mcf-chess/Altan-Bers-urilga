/* =====================================================================
   04. ДУУ
   ---------------------------------------------------------------------
   Дугтуй нээгдэхэд дуу аажмаар чангарч эхэлнэ.
   Баруун доод буланд дууг унтраах / асаах товч гарна.
   Дууны файл байхгүй бол товч гарахгүй, бусад нь хэвийн ажиллана.
   ===================================================================== */

var HUGJIM = (function () {

  var duu = document.getElementById('hugjim');
  var tovch = document.getElementById('hugjim-tovch');
  var faylBaigaa = true;

  duu.src = TOHIRGOO.hugjim;
  duu.volume = 0;

  // Файл олдохгүй бол чимээгүй үлдэнэ
  duu.addEventListener('error', function () {
    faylBaigaa = false;
    tovch.classList.remove('haragdana');
  });

  // Дууг 0-ээс аажмаар чангална (2.5 секундэд)
  function aajmaarChangalah() {
    var ehlel = performance.now();
    var hugatsaa = 2500;
    function alhm(odoo) {
      var hesh = Math.min(1, (odoo - ehlel) / hugatsaa);
      duu.volume = hesh * TOHIRGOO.hugjimChanga;
      if (hesh < 1) requestAnimationFrame(alhm);
    }
    requestAnimationFrame(alhm);
  }

  // Дуу эхлүүлэх (лацан дээр дарах үед дуудагдана)
  function ehluuleh() {
    if (!faylBaigaa) return;
    var oroldlogo = duu.play();
    if (oroldlogo && oroldlogo.then) {
      oroldlogo.then(function () {
        aajmaarChangalah();
        tovch.classList.add('haragdana');
      }).catch(function () { /* хөтөч зөвшөөрөөгүй бол чимээгүй */ });
    }
  }

  // Товч: дарахад унтарна, дахин дарахад асна
  tovch.addEventListener('click', function () {
    if (duu.paused) {
      duu.play();
      tovch.classList.remove('unt');
    } else {
      duu.pause();
      tovch.classList.add('unt');
    }
  });

  return { ehluuleh: ehluuleh };
})();
