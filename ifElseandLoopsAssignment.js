// No.1: Number checker
let y = -6
if (typeof y === "number" && y < 0) {
    console.log("y is negative")
}
else if (typeof y === "number" && y > 0) {
    console.log("y is positive")
}
else if (typeof y === "number" && y == 0) {
    console.log("y is zero")
}
else{
console.log("y is invalid")
}
   
// No.2: Even or odd number
let z = 5
let m = z%2 
if (typeof z === "number" && m == 0) {
    console.log("z is an even number")
}
else if (typeof z ==="number" && m !== 0) {
    console.log("z is an odd number")
}
else {
    console.log("invalid input")
}

// No.3: Grading system
let Score = 102
if (Score >= 0 && Score < 60) {
    console.log("Grade: F")
}
else if (Score >= 60 && Score <= 69) {
    console.log("Grade: D")
}
else if (Score >= 70 && Score <= 79) {
    console.log("Grade: C")
}
else if (Score >= 80 && Score <= 89) {
    console.log("Grade: B")
}
else if (Score >= 90 && Score <= 100) {
    console.log("Grade: A")
}
else if (Score < 0 || Score > 100) {
    console.log("Grade: Out of range")
}
else {
    console.log("Unknown input")
}

// Part 2
// No. 4: for loops: Use a for loop to print numbers from 1 to 10.

for (t = 1; t <= 10; t++) {
    console.log(t)
}

// No.5: Sum of numbers from 1 to 10 using a for loop. Expected result is 55.
let n = [1,2,3,4,5,6,7,8,9,10]
let sum = 0;
for (let d = 0; d < n.length; d++) {
    sum += n[d];
console.log(sum)
}

// No.6: Write a program that prints the multiplication table of a number.
let p = 3
for (let i = 1; i <= 10; i++) {
    console.log(`${p} x ${i} = ${p * i}`);
}

// Part 3: Combined Challenge (If + For)

// No.7: FizzBuzz Program
// Write a program that prints numbers from 1 to 20.
// Rules: If a number is divisible by 3, print "Fizz"
// If divisible by 5, print "Buzz"
// If divisible by both 3 and 5, print "FizzBuzz"
// Otherwise print the number
// Example Output: 1, 2, Fizz, 4, Buzz, Fizz

let x = 4
let u = x%3
let e = x%5
// for (x = 1; x <= 20; x++) {
if (typeof x === "number" && u == 0) {
    console.log("Fizz")
}
else if (typeof x === "number" && e == 0) {
    console.log("Buzz")
}
else if ('typeof x === "number" && u == 0' && 'typeof x === "number" && e == 0') {
    console.log("FizzBuzz")
}
else {
    console.log("x")
}

// Bonus Challenge:
// Write a program that counts how many even numbers exist between 1 and 50 using a for loop and if statement.

let r = 7
let w = r%2
if (typeof r === "number" && w == 0) {
    console.log("r is an even number")
    r++;
    r = r + 2;
}
else{
console.log("r is invalid")
}
