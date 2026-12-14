/* =====================================================================
   08. САЛЮТ
   ---------------------------------------------------------------------
   • Урилга нээгдэх үед 3 том алтан салют буудна.
   • Дараа нь нүүр хэсэгт хааяа нэг жижиг салют буудна.
   • Нүүр хэсэг дэлгэцэнд харагдахгүй үед зогсоно (утас халахгүй).
   ===================================================================== */

(function () {

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var zurag = document.getElementById('salut');
  var ctx = zurag.getContext('2d');
  var nuur = document.getElementById('nuur');

  var ungunuud = ['255,226,150', '243,220,152', '255,246,224', '217,178,90', '224,87,78'];
  var hesguud = [];          // бүх очнууд
  var urgun, undur;
  var haragdaj = true;       // нүүр хэсэг дэлгэцэнд байгаа эсэх
  var ajillaj = false;       // зураг зурж байгаа эсэх

  /* ---------- Хэмжээ тааруулах ---------- */
  function hemjeeTaaruulah() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    urgun = nuur.clientWidth;
    undur = nuur.clientHeight;
    zurag.width = urgun * dpr;
    zurag.height = undur * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------- Нэг салют буудах ---------- */
  function buudah(x, y, tom) {
    var ungu = ungunuud[Math.floor(Math.random() * ungunuud.length)];
    var too = tom ? 90 : 48;
    var hurd = tom ? 4.2 : 2.8;
    for (var i = 0; i < too; i++) {
      var untsug = (Math.PI * 2 * i) / too;
      var h = hurd * (0.55 + Math.random() * 0.45);
      hesguud.push({
        x: x, y: y,
        vx: Math.cos(untsug) * h,
        vy: Math.sin(untsug) * h,
        amid: 1,                                  // 1 → 0 болж бүдгэрнэ
        bagasah: 0.011 + Math.random() * 0.008,
        ungu: Math.random() < 0.25 ? '255,250,235' : ungu
      });
    }
    ehluuleh();
  }

  /* ---------- Зурах давталт ---------- */
  function zurah() {
    // өмнөх зургийг бага зэрэг арилгаж "сүүл" үлдээнэ
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, urgun, undur);
    ctx.globalCompositeOperation = 'lighter';

    for (var i = hesguud.length - 1; i >= 0; i--) {
      var p = hesguud[i];
      p.vx *= 0.985;  p.vy = p.vy * 0.985 + 0.045;   // агаар + таталцал
      p.x += p.vx;    p.y += p.vy;
      p.amid -= p.bagasah;
      if (p.amid <= 0) { hesguud.splice(i, 1); continue; }
      ctx.fillStyle = 'rgba(' + p.ungu + ',' + p.amid + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 * p.amid + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (hesguud.length || haragdaj) {
      requestAnimationFrame(zurah);
    } else {
      ajillaj = false;
    }
  }

  function ehluuleh() {
    if (!ajillaj) { ajillaj = true; requestAnimationFrame(zurah); }
  }

  /* ---------- Санамсаргүй газар жижиг салют ---------- */
  function sanamsarguiSalut() {
    if (haragdaj && !document.hidden && hesguud.length < 200) {
      buudah(urgun * (0.12 + Math.random() * 0.76), undur * (0.12 + Math.random() * 0.3), false);
    }
    setTimeout(sanamsarguiSalut, 2600 + Math.random() * 2600);
  }

  /* ---------- Эхлэл ---------- */
  hemjeeTaaruulah();
  addEventListener('resize', hemjeeTaaruulah);

  // Нүүр хэсэг харагдаж байгаа эсэхийг ажиглана
  new IntersectionObserver(function (orolt) {
    haragdaj = orolt[0].isIntersecting;
    if (haragdaj) ehluuleh();
  }).observe(nuur);

  // Урилга нээгдэхэд 3 том салют
  document.addEventListener('urilga-neegdlee', function () {
    setTimeout(function () { buudah(urgun * 0.25, undur * 0.24, true); }, 300);
    setTimeout(function () { buudah(urgun * 0.75, undur * 0.2,  true); }, 750);
    setTimeout(function () { buudah(urgun * 0.5,  undur * 0.13, true); }, 1200);
    setTimeout(sanamsarguiSalut, 3500);
  });

})();
