

let firstOperand = null;
let secondOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', () => handleButtonClick(button));
});

function handleButtonClick(button) {
  if (button.dataset.number) {
    inputNumber(button.dataset.number);
  } else if (button.dataset.operator) {
    setOperator(button.dataset.operator);
  } else if (button.dataset.action === 'clear') {
    clear();
  } else if (button.dataset.action === 'equals') {
    evaluate();
  } else if (button.dataset.action === 'delete') {
    deleteNumber();
  }
}

function inputNumber(number) {
  if (display.textContent === '0' || shouldResetDisplay) {
    display.textContent = number;
    shouldResetDisplay = false;
  } else if (number === '.' && display.textContent.includes('.')) {
    return; // Prevent multiple dots
  } else {
    display.textContent += number;
  }
}

function setOperator(operator) {
  if (currentOperator !== null) evaluate();
  firstOperand = parseFloat(display.textContent);
  currentOperator = operator;
  shouldResetDisplay = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondOperand = parseFloat(display.textContent);

  if (currentOperator === '/' && secondOperand === 0) {
    display.textContent = "Nice try 😏";
    reset();
    return;
  }

  const result = operate(currentOperator, firstOperand, secondOperand);
  display.textContent = roundResult(result);
  reset();
}

function operate(operator, a, b) {
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    default: return null;
  }
}

function roundResult(num) {
  return Math.round(num * 1000) / 1000; // Round to 3 decimals
}

function clear() {
  display.textContent = '0';
  reset();
}

function deleteNumber() {
  if (display.textContent.length === 1) {
    display.textContent = '0';
  } else {
    display.textContent = display.textContent.slice(0, -1);
  }
}

function reset() {
  firstOperand = null;
  secondOperand = null;
  currentOperator = null;
  shouldResetDisplay = false;
}
