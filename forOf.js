// for...of loop in JavaScript

const rachael = ["rose", "trac", "elizabeth"]    //rachael is the iterable object
let longestString = ""
for (let x of rachael) {
    // console.log(longestString.length)
    if (x.length > longestString.length) {
        longestString = x
        }
}
console.log(longestString)

// forOf loop with a string
for (let p of "from") {
    console.log(p)
}

// 8 string items in an array, find the shortest string 
const Places = ["kampala", "jinja", "mbale", "fortportal", "kira", "masaka", 
    "kawempe", "muyenga"]
for (t of Places) {
    console.log(t)
}
let shortestWord = Places[0]
for (let w of Places) {
    if (w.length < shortestWord.length) {
        shortestWord = w
    }
}
console.log(shortestWord)

// create an array of numbers & use the forOf to add them
const numbers = [1, 2, 3, 4, -3, 8, 5]
let currentSum = 0
for (let r of numbers) {
    currentSum = currentSum + r
}
console.log(currentSum)

// from the same array, get the smallest number
let smallestNumber = numbers[0]
for (let q of numbers) {
    if (q < smallestNumber) {
        smallestNumber = q
    }
}
console.log(smallestNumber)

// from the same array, get the largest number
let largestNumber = numbers[0]
for (let u of numbers) {
    if (u > largestNumber) {
        largestNumber = u
    }
}
console.log(largestNumber)

// assignment of 23rd May 2026
// Instructions
// Part 1: Highest Grade Function

// Create an array of student marks.

// Example:

// let marks = [45, 78, 90, 66, 54, 99, 81];

// Write a function that:

// Loops through the array
// Finds the highest mark
// Returns the highest mark

let marks = [45, 78, 90, 66, 54, 99, 81];
function findHighest (m) {
    let Highest = m[0]
    for (let i = 1; i < m.length; i++) {
        if (Highest < m[i]) {
            Highest = m[i]
        }
    }
    console.log(Highest)
}
findHighest(marks)

// Part 2: Lowest Grade Function

// Using the same array of marks:

// Write another function that:

// Loops through the array
// Finds the lowest mark
// Returns the lowest mark
function findLowest (l) {
    let lowest = l[0]
    for (let k = 1; k < l.length; k++) {
        if (lowest < l[k]) {
            lowest = l[k]
        }
    }
    console.log(lowest)
}
findLowest[marks]   //needs to be 

// Part 3: Array of Names

// Create an array of names.

// Example:

// let names = ["Alex", "Xavier", "Brian", "xena"];

// Write code that:

// Checks the last item in the array
// Determines whether the last item starts with the letter "x" or "X"
// If it starts with "x" or "X", print:
// "The array has people from China"

// Otherwise print:

// "No people from China found"
// Requirements
// Use arrays
// Use loops
// Use functions
// Use if statements
// Do not use built-in methods like Math.max() or Math.min()

let names = ["Alex", "Xavier", "Brian", "xena"];
function checkLastItem (n) {
    let lastItem = n[n.length - 1]
    console.log(lastItem)
}
