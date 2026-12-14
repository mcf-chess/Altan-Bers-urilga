/* =====================================================================
   09. ЦАС ОРОХ
   ---------------------------------------------------------------------
   Хуудас даяар цасан ширхэг, цасан цэг, алтан тоос аажуухан хөвнө.
   ===================================================================== */

(function () {

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var zurag = document.getElementById('tsas');
  var ctx = zurag.getContext('2d');
  var urgun, undur;
  var hesguud = [];

  /* ---------- Цасан ширхэг (6 салаатай од) зурах ---------- */
  function tsasanShirheg(x, y, hemjee, tod, ergelt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ergelt);
    ctx.strokeStyle = 'rgba(255,250,235,' + tod + ')';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (var i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.moveTo(0, 0);              ctx.lineTo(0, hemjee);
      ctx.moveTo(0, hemjee * 0.55);  ctx.lineTo(hemjee * 0.22, hemjee * 0.75);
      ctx.moveTo(0, hemjee * 0.55);  ctx.lineTo(-hemjee * 0.22, hemjee * 0.75);
    }
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- Хэмжээ тааруулж, хэсгүүдийг үүсгэнэ ---------- */
  function beltgeh() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    urgun = innerWidth;
    undur = innerHeight;
    zurag.width = urgun * dpr;
    zurag.height = undur * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var too = Math.round(Math.min(80, (urgun * undur) / 16000));
    hesguud = [];
    for (var i = 0; i < too; i++) {
      var turul = i % 3;   // 0 = цасан ширхэг, 1 = цасан цэг, 2 = алтан тоос
      hesguud.push({
        turul: turul,
        x: Math.random() * urgun,
        y: Math.random() * undur,
        hemjee: turul === 0 ? 3 + Math.random() * 4 : 0.6 + Math.random() * 1.6,
        unah: turul === 2 ? -(0.03 + Math.random() * 0.15) : 0.25 + Math.random() * 0.45,  // алтан тоос дээшээ хөвнө
        naigah: (Math.random() - 0.5) * 0.2,
        tod: 0.2 + Math.random() * 0.45,
        tsag: Math.random() * 6.28,
        ergelt: Math.random() * 6.28
      });
    }
  }

  /* ---------- Зурах давталт ---------- */
  function zurah() {
    ctx.clearRect(0, 0, urgun, undur);

    hesguud.forEach(function (p) {
      p.tsag += 0.01;
      p.x += p.naigah + Math.sin(p.tsag) * 0.15;
      p.y += p.unah;
      p.ergelt += 0.003;

      // дэлгэцээс гарвал нөгөө талаас нь дахин оруулна
      if (p.y > undur + 10) { p.y = -10;          p.x = Math.random() * urgun; }
      if (p.y < -10)        { p.y = undur + 10;   p.x = Math.random() * urgun; }

      if (p.turul === 0) {
        tsasanShirheg(p.x, p.y, p.hemjee, p.tod * 0.8, p.ergelt);
      } else {
        var anivchih = p.turul === 2 ? 0.6 + 0.4 * Math.sin(p.tsag * 2) : 0.7;
        ctx.fillStyle = (p.turul === 1 ? 'rgba(255,250,235,' : 'rgba(240,210,130,') + (p.tod * anivchih) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.hemjee, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    requestAnimationFrame(zurah);
  }

  beltgeh();
  addEventListener('resize', beltgeh);
  requestAnimationFrame(zurah);

})();
