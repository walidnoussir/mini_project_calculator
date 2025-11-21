const prompt = require("prompt-sync")();
// 1 demande to user to enter two numbers
// 2 demande to user to choice the operation
// 3 return error message if user choice invalid operation or number devided by zero
const menu = `
    Choose an operation :
        ○ Addition (+)
        ○ Soustraction (-)
        ○ Multiplication (*)
        ○ Division (/)
        ○ Puissance
        ○ Racine2
        ○ Factorielle
        ○ history
        ○ exit
`;

let results = [];
// 5 funcitons

function add(number1, number2) {
  number1 = Number(prompt("enter first number = "));
  number2 = Number(prompt("enter second number = "));

  if (isNaN(number1) || isNaN(number2)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`${number1} + ${number2} = ${number1 + number2}`]);
    console.log(number1 + number2);
  }
}

function substraction(number1, number2) {
  number1 = Number(prompt("enter first number = "));
  number2 = Number(prompt("enter second number = "));

  if (isNaN(number1) || isNaN(number2)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`${number1} - ${number2} = ${number1 - number2}`]);
    console.log(number1 - number2);
  }
}

function multiple(number1, number2) {
  number1 = Number(prompt("enter first number = "));
  number2 = Number(prompt("enter second number = "));

  if (isNaN(number1) || isNaN(number2)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`${number1} * ${number2} = ${number1 * number2}`]);
    console.log(number1 * number2);
  }
}

function division(number1, number2) {
  number1 = Number(prompt("enter first number = "));
  number2 = Number(prompt("enter second number = "));

  if (number2 === 0) {
    console.log("invalid input connot devided by zero");
  } else if (isNaN(number1) || isNaN(number2)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`${number1} / ${number2} = ${number1 / number2}`]);
    console.log(number1 / number2);
  }
}

function power(number1, number2) {
  number1 = Number(prompt("enter first number = "));
  number2 = Number(prompt("enter second number = "));

  if (isNaN(number1) || isNaN(number2)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`${number1} ^ ${number2} = ${number1 ** number2}`]);
    console.log(number1 ** number2);
  }
}

function squre(number1) {
  number1 = Number(prompt("enter first number = "));

  if (isNaN(number1)) {
    console.log("enter a number 🤬");
  } else {
    results.push([`square of ${number1} = ${Math.sqrt(number1).toFixed(2)}`]);
    console.log(`square of ${number1} = ${Math.sqrt(number1).toFixed(2)}`);
  }
}

function factorial(number) {
  number = Number(prompt("enter first number = "));
  if (number < 0) {
    console.error("number cannot be negative");
  } else if (isNaN(number)) {
    console.log("enter a number 🤬");
  } else {
    let result = 1;
    for (let i = 1; i <= number; i++) {
      result *= i;
    }
    results.push([`factorial of ${number} = ${result}`]);
    console.log(result);
  }
}

while (true) {
  console.log(menu);
  const operation = prompt("opertation = ").trim().toLowerCase();

  if (operation === "exit") {
    console.log("closed");
    console.table(results);

    break;
  }

  switch (operation) {
    case "addition":
      add();
      break;
    case "soustraction":
      substraction();
      break;
    case "multiplication":
      multiple();
      break;
    case "division":
      division();
      break;
    case "puissance":
      power();
      break;
    case "racine2":
      squre();
      break;
    case "factorielle":
      factorial();
      break;
    case "history":
      console.table(results);

      break;

    default:
      console.log("operation not found");

      break;
  }
}
// 4 call the selected function
