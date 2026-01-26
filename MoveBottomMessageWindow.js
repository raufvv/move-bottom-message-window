(function () {
  var DEFAULT_Y;
  var TARGET_Y = 100;
  var y = TARGET_Y;
  var isDefault = true;
  var windowMessage;
  var WindowMessageUpdatePlacementAlias =
    Window_Message.prototype.updatePlacement;

  Window_Message.prototype.updatePlacement = function () {
    WindowMessageUpdatePlacementAlias.apply(this, arguments);
    if (this._positionType === 2) {
      if (DEFAULT_Y === undefined) {
        DEFAULT_Y = this.y;
      }
      this.y = y;
      windowMessage = this;
    }
  };

  window.addEventListener("keyup", function (e) {
    if (e.keyCode === 119) {
      y = isDefault ? TARGET_Y : DEFAULT_Y;
      isDefault = !isDefault;
      try {
        windowMessage.updatePlacement();
      } catch (err) {
        // Ignore the error.
      }
    }
  });
})();
