"use strict";

// References to inputs and result area
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

// Button references
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const resetBtn = document.getElementById("resetBtn");

// Helper function to convert input values to numbers
function getValues() {
  return {
    a: Number(num1.value),
    b: Number(num2.value)
  };
}

// Add
addBtn.addEventListener("click", function (event) {
  event.preventDefault();
  const { a, b } = getValues();
  result.textContent = a + b;
});

// Subtract
subtractBtn.addEventListener("click", function (event) {
  event.preventDefault();
  const { a, b } = getValues();
  result.textContent = a - b;
});

// Multiply
multiplyBtn.addEventListener("click", function (event) {
  event.preventDefault();
  const { a, b } = getValues();
  result.textContent = a * b;
});

// Divide
divideBtn.addEventListener("click", function (event) {
  event.preventDefault();
  const { a, b } = getValues();
  result.textContent = a / b;
});

// Reset everything
resetBtn.addEventListener("click", function (event) {
  event.preventDefault();
  num1.value = "";
  num2.value = "";
  result.textContent = "";
});
