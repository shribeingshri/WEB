// jQuery manages pause behavior; CSS handles the smooth 3D rotation.
$(function () {
  var $stage = $('.carousel-stage');
  if (!$stage.length) return;

  // Pause while someone is reading or selecting a panel.
  $stage.on('mouseenter focusin', function () { $stage.addClass('paused'); });
  $stage.on('mouseleave focusout', function (event) {
    if (!event.relatedTarget || !$stage[0].contains(event.relatedTarget)) {
      $stage.removeClass('paused');
    }
  });
  $(document).on('visibilitychange', function () {
    $stage.toggleClass('paused', document.hidden);
  });
});
