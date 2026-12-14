/* =====================================================================
   10. ГҮЙЛГЭХЭД ЗӨӨЛӨН ГАРЧ ИРЭХ
   ---------------------------------------------------------------------
   "garch-ireh" ангитай зүйлс дэлгэцэнд орж ирэхэд
   "haragdsan" анги нэмэгдэж, доороос зөөлөн гарч ирнэ.
   ===================================================================== */

(function () {

  var zuils = document.querySelectorAll('.garch-ireh');

  // Хуучин хөтөч бол бүгдийг шууд харуулна
  if (!('IntersectionObserver' in window)) {
    zuils.forEach(function (el) { el.classList.add('haragdsan'); });
    return;
  }

  var ajiglagch = new IntersectionObserver(function (oroltuud) {
    oroltuud.forEach(function (orolt) {
      if (orolt.isIntersecting) {
        orolt.target.classList.add('haragdsan');
        ajiglagch.unobserve(orolt.target);    // нэг л удаа
      }
    });
  }, { threshold: 0.15 });

  zuils.forEach(function (el) { ajiglagch.observe(el); });

})();
