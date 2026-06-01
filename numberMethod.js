// converting a number to a string:
let x = 2
let convertedx = x.toString();
console.log(typeof convertedx)
console.log(typeof x)

// convert 2 numbers to 494 to a string
let k = 494
let p = 10
let convertedK = k.toString()
let convertedP = p.toString()
console.log(convertedK + convertedP)
// the above output is a concatenated number 49410 since these are strings
console.log(k + p)
// the above output is a number since k & p are numbers

// exponential method
let m = 21.76254
let r = m.toExponential(2)   
let n = m.toExponential(3)
console.log(r)
console.log(n)
console.log((20009).toExponential(2))

// toFixed() method: returns a string, with the number written with a specified number of decimals:
let y = 12.01023
console.log(y.toFixed(3))

// to precision() method: returns a string, with a number written with a specified length:
console.log(y.toPrecision(6))

// valueOf() method: returns a number as a number.
console.log(y.valueOf())

// Converting Variables to Numbers: There are 3 JavaScript methods used to convert a variable to a number:
// 1. Number()	Returns a number converted from its argument.
// 2. parseFloat()	Parses its argument and returns a floating point number
// 3. parseInt()	Parses its argument and returns a whole number
// The methods above are not number methods. They are global JavaScript methods.

// The Number() Method: can be used to convert JavaScript variables to numbers:
// examples
console.log(Number(true))
console.log(Number(false))
console.log(Number("12"))
console.log(Number("  12.31"))
console.log(Number("trees"))
console.log(Number("12,13"))
console.log(Number("40 people"))
// If the number cannot be converted, NaN (Not a Number) is returned.

// The Number() Method Used on Dates: Number() can also convert a date to a number.
console.log(new Date("1970-01-01"))  // The Date() method returns the number of milliseconds since 1.1.1970.
console.log(ON)