// Java script function arguments
// Parameters vs. Arguments
// In JavaScript, function parameters and arguments are distinct concepts:
// Parameters are the names listed in the function definition.
// Arguments are the real values passed to, and received by the function.

// the following example, add is a function that add three numbers; a, b, & c.
// a, b, & c are parameters while 1, 2, & 3 are arguments.
// argument a is passed to parameter a, etc.

function add (a,b,c) {
   console.log(a + b + c)
}
add(1, 2, 3)
add(4, 1)   // c is undefined so the answer is NaN = Not a Number

// The arguments object not clear to me 

// x = findMax(1, 123, 500, 115, 44, 88);

// function findMax() {
//   let max = -Infinity;
//   for (let i = 0; i < arguments.length; i++) {
//     if (arguments[i] > max) {
//       max = arguments[i];
//     }
//   }
//   console.log(max)
// }

// the order of arguments matters, arguments can be variables
let x = 3
let y = 12

function divide (p, q) {
    console.log(y/x * 10)
}
divide(x, y)
// divide(x,y,z)

// default parameter values
function subtract (m, n) {
    if (n == undefined){
        n = 2
    }
    console.log(m - n)
}
subtract(4)

function add(k, l = 5) {
    console.log(k + l)
}
add(2)

function building(builder) {
    console.log("my builder" + "is" + builder)
}
building(" rac")

function learning (good, healthy) {
    console.log("it is" + good + "&" + "it is " + healthy)
}
learning("good", " healthy all the way")

function arithmetics(add, subtract, divide, total) {
    console.log(divide/subtract + add + " is the"+" " + total)
}
arithmetics(1, 2, 10, "result")

function findASchool(population, location) {
    if (population >= 300 && location == "village") {
        console.log("i will attend that school.")
    }
    else if (population < 300 && location == "tomnship") {
        console.log("look for another option")
    }
    else {
        console.log("undesirable")
    }
}
findASchool(200, "village")
