const BOTTOM_VALUE = 0;
const TARGET_VALUE = 350;
let moveYBy = BOTTOM_VALUE;
let moveWindowMessage = true;
let windowMessage;

(function (alias) {
  Window_Message.prototype.updatePlacement = function () {
    alias.apply(this, arguments);
    if (this._positionType === 2) {
      this.y -= moveYBy;
      windowMessage = this;
    }
  };
})(Window_Message.prototype.updatePlacement);

window.addEventListener("keyup", function (e) {
  if (e.key === "F8") {
    moveYBy = moveWindowMessage ? TARGET_VALUE : BOTTOM_VALUE;
    moveWindowMessage = !moveWindowMessage;
    try {
      windowMessage.updatePlacement();
    } catch (err) {
      // Ignore the error.
    }
  }
});
