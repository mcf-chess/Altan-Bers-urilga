/* =====================================================================
   05. ДУГТУЙ НЭЭХ
   ---------------------------------------------------------------------
   Лацан дээр нэг дарахад дараах зүйлс автоматаар, дарааллаар болно:

     0.0 сек  → лац хагарч, дуу эхэлнэ, хавтас онгойно
     0.75 сек → урилгын карт дээш гарч ирнэ
     2.4 сек  → карт ойртож, дугтуй алга болж эхэлнэ
     3.0 сек  → урилгын хуудас нээгдэж, салют буудна
   ===================================================================== */

(function () {

  var delgets = document.getElementById('duguit-delgets');
  var duguit  = document.getElementById('duguit');
  var lats    = document.getElementById('lats');
  var neegdsen = false;

  // Дугтуй нээгдэх хүртэл хуудсыг гүйлгэхгүй
  document.body.style.overflow = 'hidden';

  /* ---------- Лацан дээр дарахад ---------- */
  lats.addEventListener('click', function () {
    if (neegdsen) return;          // хоёр удаа дарахаас сэргийлнэ
    neegdsen = true;

    HUGJIM.ehluuleh();                       // дуу
    delgets.classList.add('neegdsen');       // хавтас онгойж, карт гарна

    setTimeout(function () {
      delgets.classList.add('oirtoh');       // карт ойртоно
    }, 2400);

    setTimeout(function () {
      delgets.classList.add('alga');         // дугтуй алга болно
      document.body.style.overflow = '';
      document.body.classList.add('neegdsen');                  // нүүрийн зүйлс гарч ирнэ
      document.dispatchEvent(new Event('urilga-neegdlee'));     // салют буудах дохио
    }, 3000);

    setTimeout(function () {
      delgets.remove();                      // бүрмөсөн устгана
    }, 4300);
  });


  /* ---------- Хулгана хөдлөхөд дугтуй 3D хазайна (компьютер дээр) ---------- */
  var hudulguunZugeer = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hulganatai = matchMedia('(pointer: fine)').matches;

  if (hudulguunZugeer && hulganatai) {
    delgets.addEventListener('pointermove', function (e) {
      if (neegdsen) return;
      var x = e.clientX / innerWidth - 0.5;    // -0.5 … 0.5
      var y = e.clientY / innerHeight - 0.5;
      duguit.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
      duguit.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
    });
  }

})();
