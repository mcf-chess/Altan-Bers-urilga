/* =====================================================================
   03. ЁСЛОЛЫН ХӨТӨЛБӨР
   ---------------------------------------------------------------------
   01-tohirgoo.js доторх "hutulbur" жагсаалтыг хуудсанд зурна.
   Хөтөлбөр солих бол ЭНЭ файлыг биш, 01-tohirgoo.js-г засна.
   ===================================================================== */

(function () {

  var jagsaalt = document.getElementById('hutulbur-jagsaalt');

  TOHIRGOO.hutulbur.forEach(function (mur) {
    var tsag = mur[0], durs = mur[1], garchig = mur[2], tailbar = mur[3];

    // Нэг мөр:  [цаг]  (дүрс)  гарчиг / тайлбар
    var div = document.createElement('div');
    div.className = 'mur';
    div.innerHTML =
      '<div class="tsag"></div>' +
      '<div class="durs" aria-hidden="true"><svg class="pc"><use href="#' + durs + '"/></svg></div>' +
      '<div><b></b>' + (tailbar ? '<span></span>' : '') + '</div>';

    // Бичгийг textContent-ээр тавина (аюулгүй)
    div.querySelector('.tsag').textContent = tsag;
    div.querySelector('b').textContent = garchig;
    if (tailbar) div.querySelector('span').textContent = tailbar;

    jagsaalt.appendChild(div);
  });

})();
