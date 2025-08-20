let display = document.getElementById("display");
let currentInput = "";

function updateDisplay() {
  display.value = currentInput || "0";
}

document.querySelectorAll(".buttons button").forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      currentInput = "";
    } else if (button.classList.contains("equals")) {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
    } else {
      currentInput += value;
    }

    updateDisplay();
  });
});
