// JavaScript Math Object
// The Math Object
// The JavaScript Math object allows you to perform mathematical tasks.
// The Math object is static.
// All methods and properties can be used without creating a Math object first.

console.log(Math.PI)

// Math Properties (Constants)
// The syntax for any Math property is : Math.property.
// JavaScript provides 8 mathematical constants that can be accessed as Math properties:

console.log(Math.E)        // returns Euler's number
console.log(Math.PI)       // returns PI
console.log(Math.SQRT2)    // returns the square root of 2
console.log(Math.SQRT1_2)  // returns the square root of 1/2
console.log(Math.LN2)      // returns the natural logarithm of 2
console.log(Math.LN10)     // returns the natural logarithm of 10
console.log(Math.LOG2E)    // returns base 2 logarithm of E
console.log(Math.LOG10E)   // returns base 10 logarithm of E

// Math Methods
// The syntax for Math any methods is : Math.method(number)

// Number to Integer
// There are 4 common methods to round a number to an integer:

Math.round()	// Returns number rounded to its nearest integer
Math.ceil()	    // Returns number rounded up to its nearest integer
Math.floor()	// Returns number rounded down to its nearest integer
Math.trunc()	// Returns the integer part of the number (new in ES6)

console.log(Math.round(4.7))    // rounds to the nearestinteger
console.log(Math.round(4.29))
console.log(Math.ceil(6.8))    // rounds up to its nearest integer up
console.log(Math.floor(5.7))      // rounds down to its nearest integer down 
console.log(Math.trunc(4.7523))   // returns the integer part of the number

// Math.sign():   Math.sign(x) returns if x is negative, null or positive.
// If x is positive it returns 1
// If x is negative it returns -1
// If x is zero, it returns 0

console.log(Math.sign(2))
console.log(Math.sign(0))
console.log(Math.sign(-2))

console.log(Math.pow(2, 3))   // returns 2 to the power 3
console.log(Math.sqrt(5))     // returns the square root of 5
console.log(Math.abs(-2.6))   // returns the absolute (positive) value of x

// Math.sin():  Math.sin(x) returns the sine (a value between -1 and 1) of the angle x (given in radians).
// If you want to use degrees instead of radians, you have to convert degrees to radians:
// Angle in radians = Angle in degrees x PI / 180.

console.log(Math.sin(90))     // 90 is in radians unless converted to degrees
console.log(Math.sin(90 * Math.PI/180))     // 90 is converted to degrees
console.log(Math.cos(60))
console.log(Math.cos(60 *Math.PI/180))

// Math.min() and Math.max()
// Math.min() and Math.max() can be used to find the lowest or highest value in a list of arguments:

console.log(Math.min(0, 18, 15, -8, -200))
console.log(Math.max(0, 18, 15, -8, -200))

// Math.random():    returns a random number between 0 (inclusive), and 1 (exclusive):
console.log(Math.random())     // prints a different renadom number each time of console log

// The Math.log() Method
// Math.log(x) returns the natural logarithm of x.
// The natural logarithm returns the time needed to reach a certain level of growth:
console.log(Math.log(1))

// Math.E and Math.log() are twins.
// How many times must we multiply Math.E to get 10?
console.log(Math.log(10))

// The Math.log2(x) Method:    Math.log2(x) returns the base 2 logarithm of x.
// How many times must we multiply 2 to get 16?
console.log(Math.log2(16))
console.log(Math.log10(100))

// JavaScript Math Reference:  includes a complete JavaScript Math reference
console.log(Math.acos(0))     // Returns the arccosine of the number in radians
console.log(Math.acosh(10))     // Returns the hyperbolic arccosine of x

// JavaScript Random
// JavaScript Math.random()  returns a random number between 0 (inclusive),  and 1 (exclusive):
// Math.random() always returns a number lower than 1.

// JavaScript Random Integers
// Math.random() used with Math.floor() can be used to return random integers (numbers with no decimals)

// Return a random integer from 0 to 9 (both included):
console.log(Math.floor(Math.random() * 10))

// remember:  Math.random() returns a floating-point number between 0 (inclusive) and 1 (exclusive).
// with outputs such as: 0.0, 0.237, 0.9999, but never 1.
// Math.random() * 10 gives a range from 0 up to but not including 10.
// thus possible results are: 0.0, 3.5, 9.99, etc.
// Math.floor() rounds a number down to the nearest whole integer:
// 3.5 becomes 3
// 9.99 becomes 9
// 0.1 becomes 0
// The possible integer results are thus 0 through 9 (both inclusive).
// In other words, the range is [0, 9].

// Return a random integer between 1 and 10 (both included):
console.log(Math.floor(Math.random() * 10) + 1)
// Adding 1 shifts that range to 1 up to but not including 11.
// Math.floor() then rounds down, so you get an integer between 1 and 10.

// A Proper Random Function
// seeing the previous examples above, 
// it might be a good idea to create a proper random function to use for all random integer purposes.
// This JavaScript function always returns a random integer between min (included) and max (excluded):

// Example
function getRndInteger(min, max) {
    console.log(Math.floor(Math.random() * (max - min)) + min)
}

// create a function for finding the area of a circle
function areaOfACircle (r) {
   console.log(Math.PI * r**2)
}
areaOfACircle(7)
areaOfACircle(5)

//create a function that randomly finds the luckiest person in the class
// kalungi, deborah, tyler, hazel, rachael

const classNames = ["Kalungi", "Deborah", "Rachael", "Tyler", "Hazel"]
let luckiestPerson = classNames[Math.floor(Math.random() * classNames.length)]
function myLuckiestPerson () {
    return luckiestPerson;
}
console.log("The luckiest person is: " + luckiestPerson)

// write a function that caters for luckiest individual in a company with many members
const arrayOfNames = []
let luckiestIndividual = arrayOfNames[Math.floor(Math.random() * (arrayOfNames.length))]
function myLuckiestIndividual (p) {
    for (let k = 1; k < p.length; k++) {
        return luckiestIndividual;
    }
    // return luckiestIndividual;
}
console.log("The luckiest individual is: " + luckiestIndividual)
