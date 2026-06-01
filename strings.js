// strings are represented by "double qoutes" or 'singe quotes' or `backticks`
let naMe = 'Peter'
let N = "Rose"
let Name = `Rachael`
console.log(naMe)
console.log(N)
console.log(Name)

console.log(`backticks support multiline
    strings such as "foxes fly fast
    always"`)

// template strings - inserting a variable in a string
console.log(`On Easter, "Jesus resurrected"`)

// to find the length of a string, use text.length
let B = "My firstname is Rachael"
console.log(B.length)

// ways of inserting stuff like a string within a string
// The escape sequence \" inserts a double quote in a string.
console.log("things \"are\" better")

// The escape sequence \\ inserts a backslash in a string:
console.log("my date of birth is 12 \\ Jan \\ 1000")

// The escape sequence \' inserts a single quote in a string.
console.log('It\'s well with my soul.')

// string interpolation
let animal = "cow"
let t = `my favorite animal is ${animal}`
console.log(t)

let nature = "trees"
let forest = `A forest is a collection of ${nature}`
console.log(forest)
let schName = 'Makerere University'
let location = 'Kampala'
console.log(`welcome to ${schName} in ${location}, the capital city of Uganda.`)

// Six other escape sequences are valid in JavaScript: originally designed to control 
// typewriters, teletypes, and fax machines. They do not make any sense in HTML.
// \b Backspace, \f	Form Feed, \n New Line, \r Carriage Return, \t Horizontal Tabulator, \v	Vertical Tabulator

// When using the == operator, x and y are equal:
// When using the === operator, x and y are not equal:
let purchasePrice = 5
let sellingPrice = 20
let profit = `Profit`
console.log(`The profit I made from the above sale is ${sellingPrice - purchasePrice}`)

// index means counting from zero

let Name1 = "RoseRitah"
// let Res = Name1.charAt(4)
console.log(Name1.charAt(5))
