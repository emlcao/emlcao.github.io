// Home page only: smooth anchor scrolling and mobile menu close.
(function ($) {
  var OFFSET = 60; // fixed navbar height

  function scrollToHash(hash) {
    if (!hash || hash.length < 2) return false;
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return false;
    $('html, body').animate({ scrollTop: $(el).offset().top - OFFSET });
    return true;
  }

  // Honour a #hash in the URL on first load
  $(window).on('load', function () {
    scrollToHash(window.location.hash);
  });

  // Any link to a hash on THIS page (works for "#research" and "/#research")
  $('body').on('click', 'a[href*="#"]', function (e) {
    var samePage =
      this.hostname === location.hostname &&
      this.pathname.replace(/^\//, '') === location.pathname.replace(/^\//, '');
    if (!samePage) return;

    if (scrollToHash(this.hash)) {
      e.preventDefault();
      if (window.history && history.pushState) {
        history.pushState({}, document.title, this.hash);
      }
      $('.navbar-collapse.in').collapse('hide'); // close hamburger menu on mobile
    }
  });
})(jQuery);
