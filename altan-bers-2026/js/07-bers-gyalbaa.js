/* =====================================================================
   07. АЛТАН БЭРСИЙН ГЯЛБАА
   ---------------------------------------------------------------------
   Бэрсийн бие дээр санамсаргүй газруудад жижиг одон гялбаа
   "гялс" хийж гарч ирээд алга болно.
   ===================================================================== */

(function () {

  var bers = document.getElementById('bers');

  // Бэрсийн бие дээрх цэгүүд (зургийн өргөн, өндрийн хувиар)
  var tsegnuud = [
    [52, 9],  [60, 17], [47, 27], [64, 33], [38, 40], [72, 44],
    [27, 52], [53, 52], [83, 47], [18, 63], [44, 64], [66, 62],
    [33, 76], [58, 77], [24, 90], [50, 92], [77, 70], [42, 18]
  ];

  // Нэг гялбаа үүсгэнэ
  function gyalbaaUusgeh() {
    var tseg = tsegnuud[Math.floor(Math.random() * tsegnuud.length)];
    var od = document.createElement('span');
    od.className = 'od-gyalbaa';
    od.style.left = tseg[0] + '%';
    od.style.top  = tseg[1] + '%';
    od.style.setProperty('--hemjee', (14 + Math.random() * 18).toFixed(0) + 'px');
    bers.appendChild(od);

    // Хөдөлгөөн дуусахад устгана
    od.addEventListener('animationend', function () { od.remove(); });
  }

  // Хөдөлгөөн хүсэхгүй хүнд гялбаа гаргахгүй
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 0.35 секунд тутамд нэг гялбаа (заримдаа хоёр)
  setInterval(function () {
    if (document.hidden) return;
    gyalbaaUusgeh();
    if (Math.random() < 0.35) gyalbaaUusgeh();
  }, 350);

})();
