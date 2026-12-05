(function () {
  var meta = document.querySelector('meta[name="poster-target"]');
  var target = meta && meta.getAttribute('content');
  if (target && target.indexOf('/?poster=') === 0) {
    window.location.replace(target);
  }
})();
