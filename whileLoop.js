// While loops execute a block of code as long as a specified condition is true.

// JavaScript have two types of while loops: The while loop & The do while loop
// syntax: while(condition) {code to be executed}
let i = 0
let text = " "
while (i < 7) {
  text = "The number is " + i;
  i++;
  console.log(text)
}
// The Do While loop
// The do while loop is a variant of the while loop. 
// This loop will execute the code block once, before checking if the condition is true, 
// then it will repeat the loop as long as the condition is true
// syntax is 
// do {
//   // code block to be executed
// }
// while (condition);

// Note: The do while runs at least once, even if the condition is false from the start.
// This is because the code block is executed before the condition is tested:
let k = 0
let Text = " "
do {
  Text = "The number is " + k;
  k++;
  console.log(Text)
}
while (k <= 4)

// Compaing for and while
// A while loop is much the same as a for loop, with statement 1 and statement 3 omitted.

// example: Uses a for loop to collect the car names from the carName array:
const carName = ["Suzuki", "Sino truck", "Benz"];
let p = 0;
let TEXT = "";

for (; carName[p];) {
  TEXT = carName[p];
  p++;
  console.log(TEXT)
}

const cars = ["BMW", "Volvo", "Saab", "Ford"];
let I = 0;
let TExt = "";

for (; cars[I];) {
  TExt = cars[I];
  I++;
  console.log(TExt)
}

// example: Use a while loop to collect the body organs from the bodyOrgan array: 
const bodyOrgan = ["Heart", "Brain", "Kidney"];
let b = 0;
let Function = "";

while (bodyOrgan[b]) {
  Function += bodyOrgan[b];
  b++;
  console.log(Function)
}

// Create a loop that runs as long as the numbre is less than 10, but increase with 2 each time.
let q = 0;
while (q < 10) {
  console.log(q);
  q = q + 2;
}