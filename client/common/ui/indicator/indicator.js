export function createIndicator() {
  const indicator = document.createElement("span");
  indicator.className = "indicator";
  indicator.setAttribute("aria-hidden", "true");
  return indicator;
}
