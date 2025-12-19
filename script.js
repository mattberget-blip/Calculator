// 5 methods
// 1 - add - done
// 2 - subtract - done
// 3 - multilple - done
// 4 - divide - done
// 5 - clear method - done

// accepts:
// operate (num 1, an operator, num 2)

// sub problems:
// - how are we going to capture/collect a number
// - how are we going to capture/collect the operator
// - how are we going to display current values to the screen?

let numberString1 = "";
let numberString2 = "";
let operator = "";

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function clearScreen() {
  numberString1 = "";
  numberString2 = "";
  operator = "";

  const screenElement = document.querySelector('#display-text');
    screenElement.innerText = "0";
}

function handleBackspaceClick() {
  if (operator === "") {
    // editing first number
    numberString1 = numberString1.slice(0, -1);
  } else if (numberString2 !== "") {
    // editing second number
    numberString2 = numberString2.slice(0, -1);
  } else {
    // no second number yet; remove operator
    operator = "";
  }

  const display = `${numberString1}${operator}${numberString2}` || "0";
  setScreenText(display.length ? display : "0");
}

function handleNumberClick(numString) {
    if (operator) {
        numberString2 = numberString2 + numString;
    } else {numberString1 = numberString1 + numString;}

  setScreenText(`${numberString1}${operator}${numberString2}`);
}

function handleOperatorClick(newOperator) {
    operator = newOperator;
    setScreenText(`${numberString1}${operator}${numberString2}`);
}

function setScreenText(screenText) {
    const screenElement = document.querySelector('#display-text');
    screenElement.innerText = screenText;
}

function bindNumberClicks() {
  const numberKeys = document.querySelectorAll(".key[data-value]");
  numberKeys.forEach((btn) => {
    btn.addEventListener("click", () => {
      handleNumberClick(btn.dataset.value);
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindNumberClicks);
} else {
  bindNumberClicks();
}

function operate() {
    const num1 = parseFloat(numberString1);
    const num2 = parseFloat(numberString2);

    let result = "="

  if (operator === "+") {
    result = add(num1, num2);
  } else if (operator === "-") {
    result = subtract(num1, num2);
  } else if (operator === "*") {
    result = multiply(num1, num2); 
  } else if (operator === "/") {
    result = divide(num1, num2);
  } else {
    setScreenText("Error");
  }

  result = formatResult(result);
  setScreenText(result);

  return result;
}

function formatResult(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "Error";
  // Round to avoid floating point noise (e.g., 0.1 + 0.2)
  const rounded = Number(value.toFixed(10));
  // Remove trailing zeros by converting back to number
  return parseFloat(rounded.toString());
}
