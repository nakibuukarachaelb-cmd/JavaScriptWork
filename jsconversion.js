let x = "2.65"
let p = Number("x")
console.log(p)
console.log(Number("John"))

let r = parseFloat("54.564")
console.log(r)

let k = parseInt(54.564)
console.log(k)

// using the unary operator
let n = "42"
let N = + n   // converts a string to a number
console.log(N)

let y = "yam"
let Y = + y     // the unary operator 
console.log(Y)
console.log(typeof Y)

let f = 2344
// converting a number to a string 
let fs = String(f)
console.log(fs)

//converting a number using the toString method
console.log(f.toString())

// converting a number to exponential
console.log(f.toExponential())

// converting a number to a specified decimal place(s) returns a string 
// rounded to the required no. of decimal places
let z = 23.71829
let re = z.toFixed(2)   // toFixed returns a string
console.log(re)   // prints a number 
console.log(typeof re)

let b = 438346578495
console.log(b.toPrecision(2))   // cuts the number to the required

let d = new Date()
console.log(d)
let g = Number(d)

console.log(g)
console.log(typeof g)  // returns number of miliseconds from 1st Jan 1970

