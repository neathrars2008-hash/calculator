const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let expression = "0";
let justCalculated = false;

function updateDisplay(value) {
  display.value = value;
}

function normalizeExpression(value) {
  return value.replace(/×/g, "*").replace(/÷/g, "/");
}

function appendValue(value) {
  if (justCalculated) {
    expression = /[0-9.]/.test(value) ? "" : expression;
    justCalculated = false;
  }

  if (expression === "0" && /[0-9]/.test(value)) {
    expression = value;
  } else if (/[+\-*/]/.test(value) && /[+\-*/]/.test(expression.slice(-1))) {
    expression = expression.slice(0, -1) + value;
  } else if (value === "." && expression.split(/[+\-*/()]/).pop().includes(".")) {
    return;
  } else {
    expression += value;
  }

  updateDisplay(expression);
}

function clearCalculator() {
  expression = "0";
  justCalculated = false;
  updateDisplay(expression);
}

function backspace() {
  expression = expression.length > 1 ? expression.slice(0, -1) : "0";
  justCalculated = false;
  updateDisplay(expression);
}

function evaluateExpression(input) {
  const text = normalizeExpression(input).replace(/\s+/g, "");
  let position = 0;

  function parseNumber() {
    if (text[position] === "+" || text[position] === "-") {
      return text[position++] === "-" ? -parseNumber() : parseNumber();
    }

    if (text[position] === "(") {
      position++;
      const result = parseExpression();
      if (text[position] !== ")") throw new Error("Invalid expression");
      position++;
      return result;
    }

    const start = position;
    while (/\d|\./.test(text[position] || "")) position++;
    if (start === position) throw new Error("Invalid expression");

    const value = Number(text.slice(start, position));
    if (!Number.isFinite(value)) throw new Error("Invalid number");
    return value;
  }

  function parseTerm() {
    let result = parseNumber();
    while (text[position] === "*" || text[position] === "/") {
      const operator = text[position++];
      const right = parseNumber();
      if (operator === "/" && right === 0) throw new Error("Division by zero");
      result = operator === "*" ? result * right : result / right;
    }
    return result;
  }

  function parseExpression() {
    let result = parseTerm();
    while (text[position] === "+" || text[position] === "-") {
      const operator = text[position++];
      const right = parseTerm();
      result = operator === "+" ? result + right : result - right;
    }
    return result;
  }

  const result = parseExpression();
  if (position !== text.length || !Number.isFinite(result)) {
    throw new Error("Invalid expression");
  }
  return Math.round((result + Number.EPSILON) * 1e12) / 1e12;
}

function calculate() {
  try {
    const result = evaluateExpression(expression);
    expression = String(result);
    updateDisplay(expression);
    justCalculated = true;
  } catch (error) {
    updateDisplay(error.message);
    expression = "0";
    justCalculated = true;
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.action === "clear") clearCalculator();
  else if (button.dataset.action === "backspace") backspace();
  else if (button.dataset.action === "calculate") calculate();
  else appendValue(button.dataset.value);
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.+\-*/()]$/.test(event.key)) {
    event.preventDefault();
    appendValue(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    backspace();
  } else if (event.key === "Escape" || event.key === "Delete") {
    event.preventDefault();
    clearCalculator();
  }
});
