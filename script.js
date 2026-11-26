const display = document.getElementById("display");

function appendValue(value) {
  if (display.value === "0" || display.value === "Error") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "0";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);

  if (display.value === "") {
    display.value = "0";
  }
}


function calculate() {
    try {
        const expression = display.value.trim();

        if (expression === "") {
            throw new Error("Empty expression");
        }

        if (!/^[0-9+\-*/%. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result;

        if (expression.includes("%")) {
            result = Function(
                '"use strict"; return (' + expression.replace("%", "/100") + ')'
            )();
        } else {
            result = Function(
                '"use strict"; return (' + expression + ')'
            )();
        }

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result or division by zero");
        }

        display.value = Number(result.toFixed(8)).toString();

    } catch (error) {
        display.value = "Error";
    }
}
