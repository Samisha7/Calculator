// script.js
let screen = document.getElementById("screen");

function appendValue(value) {
  screen.value += value;
}

function clearScreen() {
  screen.value = "";
}

function deleteLast() {
  screen.value = screen.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = screen.value;

    if (expression.includes("/0")) {
      screen.value = "undefined";
      return;
    }

    let result = eval(expression);

    if (!isFinite(result)) {
      screen.value = "undefined";
    } else {
      screen.value = result;
    }
  } catch (error) {
    screen.value = "Error";
  }
}
