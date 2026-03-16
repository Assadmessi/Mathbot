const runBtn = document.getElementById("runBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");

function printLine(text, isResult = false) {
  const line = document.createElement("div");
  line.className = isResult ? "line result" : "line";
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function clearOutput() {
  output.innerHTML = "";
}

function runLesson() {
  clearOutput();

  const botName = "MathBot";
  const greeting = `Hi there! My name is ${botName} and I am here to teach you about the Math object!`;

  printLine(greeting);

  printLine("The Math.random() method returns a pseudo random number greater than or equal to 0 and less than 1.");
  const randomNum = Math.random();
  printLine(randomNum, true);

  printLine("Now, generate a random number between two values.");
  const min = 1;
  const max = 100;

  const randomNum2 = Math.random() * (max - min) + min;
  printLine(randomNum2, true);

  printLine("The Math.floor() method rounds the value down to the nearest whole integer.");
  const numRoundedDown = Math.floor(6.7);
  printLine(numRoundedDown, true);

  printLine("Now, generate a random integer between two values.");
  const randomInt = Math.floor(Math.random() * (max - min) + min);
  printLine(randomInt, true);

  printLine("The Math.ceil() method rounds the value up to the nearest whole integer.");
  const numRoundedUp = Math.ceil(3.2);
  printLine(numRoundedUp, true);

  printLine("The Math.round() method rounds the value to the nearest whole integer.");
  const numRounded = Math.round(2.7);
  printLine(numRounded, true);

  const numRounded2 = Math.round(11.2);
  printLine(numRounded2, true);

  printLine("The Math.max() and Math.min() methods are used to get the maximum and minimum number from a range.");
  const maxNum = Math.max(3, 125, 55, 24);
  printLine(maxNum, true);

  const minNum = Math.min(6, 90, 14, 90, 2);
  printLine(minNum, true);

  printLine("It was fun learning about the different Math methods with you!");
}

runBtn.addEventListener("click", runLesson);
clearBtn.addEventListener("click", clearOutput);