// Track record timeline: the only JavaScript on the site.
// Tapping a point shows that role's details in the panel under the line.
// Without this file the timeline is still a readable list (see styles.css).

document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.track-points .pt');
  var panel = document.getElementById('track-detail');
  if (!buttons.length || !panel) return; // nothing to do on pages without a timeline

  function show(button) {
    // Mark only the chosen point as pressed, so its dot fills in
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    button.setAttribute('aria-pressed', 'true');
    // Copy that role's hidden details into the visible panel
    var body = button.parentElement.querySelector('.pt-body');
    panel.innerHTML = body ? body.innerHTML : '';
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () { show(button); });
  });

  // Open on the most recent role, so the panel is never empty
  show(buttons[buttons.length - 2]);
});
