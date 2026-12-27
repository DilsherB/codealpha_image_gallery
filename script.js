const expressionEl = document.getElementById("expression");
const previewEl = document.getElementById("preview");
const currentValueEl = document.getElementById("current-value");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let justEvaluated = false;

const operators = ["+", "-", "*", "/", "%"];

function formatForDisplay(expr) {
  return expr
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");
}

function safeEvaluate(expr) {
  if (!expr) return null;
  // Strip trailing operator for real-time preview
  let cleaned = expr.replace(/[+\-*/%]+$/, "");
  if (!cleaned) return null;

  try {
    // Convert percentages (e.g., 50% -> (50/100))
    const parsed = cleaned.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
    const result = Function(`"use strict"; return (${parsed})`)();

    if (!isFinite(result) || isNaN(result)) {
      return "Error";
    }
    return Number(parseFloat(result.toPrecision(12))).toString();
  } catch {
    return null;
  }
}

function updateDisplay() {
  expressionEl.textContent = formatForDisplay(expression);

  if (!expression) {
    currentValueEl.textContent = "0";
    previewEl.textContent = "";
    return;
  }

  const liveResult = safeEvaluate(expression);
  if (liveResult === "Error") {
    previewEl.textContent = "Cannot divide by zero";
  } else if (liveResult !== null && /[+\-*/%]/.test(expression)) {
    previewEl.textContent = `= ${liveResult}`;
  } else {
    previewEl.textContent = "";
  }

  currentValueEl.textContent = formatForDisplay(expression);
}

function appendValue(val) {
  const lastChar = expression.slice(-1);

  if (justEvaluated && !operators.includes(val)) {
    expression = "";
    justEvaluated = false;
  } else if (justEvaluated && operators.includes(val)) {
    justEvaluated = false;
  }

  // Prevent starting with an operator (except minus)
  if (expression === "" && operators.includes(val) && val !== "-") {
    return;
  }

  // Replace consecutive operators
  if (operators.includes(val) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1) + val;
    updateDisplay();
    return;
  }

  // Prevent multiple decimals in the current number segment
  if (val === ".") {
    const parts = expression.split(/[+\-*/%]/);
    if (parts[parts.length - 1].includes(".")) return;
    if (parts[parts.length - 1] === "") expression += "0";
  }

  expression += val;
  updateDisplay();
}

function clearAll() {
  expression = "";
  justEvaluated = false;
  updateDisplay();
}

function deleteLast() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculateResult() {
  if (!expression) return;
  const result = safeEvaluate(expression);

  if (result === null) return;

  if (result === "Error") {
    currentValueEl.textContent = "Error";
    previewEl.textContent = "Cannot divide by zero";
    expression = "";
    justEvaluated = true;
    return;
  }

  expressionEl.textContent = `${formatForDisplay(expression)} =`;
  currentValueEl.textContent = result;
  previewEl.textContent = "";
  expression = result;
  justEvaluated = true;
}

// Button click listeners
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;

    if (value !== undefined) appendValue(value);
    else if (action === "clear") clearAll();
    else if (action === "delete") deleteLast();
    else if (action === "equals") calculateResult();
  });
});

// Keyboard support with visual press feedback
document.addEventListener("keydown", (e) => {
  const key = e.key;
  let targetBtn = null;

  if (/^[0-9.]$/.test(key) || operators.includes(key)) {
    appendValue(key);
    targetBtn = document.querySelector(`.btn[data-value="${key}"]`);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    calculateResult();
    targetBtn = document.querySelector(`.btn[data-action="equals"]`);
  } else if (key === "Backspace") {
    deleteLast();
    targetBtn = document.querySelector(`.btn[data-action="delete"]`);
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
    targetBtn = document.querySelector(`.btn[data-action="clear"]`);
  }

  if (targetBtn) {
    targetBtn.classList.add("active-key");
    setTimeout(() => targetBtn.classList.remove("active-key"), 120);
  }
});