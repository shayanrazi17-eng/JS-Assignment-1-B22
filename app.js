alert("Welcome to JS, Let's add 2 numbers.");

let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let totalNum = parseFloat(
  prompt("Enter total numbers (Optional for percentage only):"),
);

let sum = num1 + num2;
let diff = num1 - num2;
let percentage = ((sum / totalNum) * 100).toFixed(0);

alert(`Sum = ${sum}\nDifference = ${diff}\nPercentage = ${percentage}`);
