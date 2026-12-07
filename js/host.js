/* host.html: the sticky "Become a host" bar on phones, as on Airbnb's
   host page. It follows the reader from the start (the hero's own button
   is hidden on a phone) and steps aside while the closing button is on
   screen, so there is never a pair. */
(function () {
  var bar = document.querySelector('[data-host-sticky]');
  var last = document.querySelector('[data-partner-open="host-footer"]');
  if (!bar || !last || !('IntersectionObserver' in window)) return;

  var lastSeen = false;
  update();
  function update() {
    bar.hidden = false;
    bar.classList.toggle('is-off', lastSeen);
  }
  new IntersectionObserver(function (e) { lastSeen = e[0].isIntersecting; update(); }).observe(last);
})();
