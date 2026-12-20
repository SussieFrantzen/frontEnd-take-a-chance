
export function getGameButtonConfig(buttonState, styles) {
  switch (buttonState) {
    case "GO":
      return {
        buttonClass: styles.goBtn,
        buttonText: "GO!",
      };

    case "BAD_LUCK":
      return {
        buttonClass: styles.badLuckBtn,
        buttonText: "BAD LUCK!",
      };

    default:
      return {
        buttonClass: styles.neutralBtn,
        buttonText: "TRYK",
      };
  }
}
