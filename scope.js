// Java Script Scope:
// scope means visibility (accessibility)
// create a global variable, global scoped variable

let country = "Uganda"       // this is a global scoped variable declared outside a function or a block
function myStory () {
    console.log("I stay in " + country)    // it prints within & without the function; it's global
}
myStory()

// the following is a function scoped variable, it prints if console logged within the function scope 

function home () {
    let head = "father"
    console.log("A " + head + " heads a home.")
    console.log(head)     // it prints because it's console logged within the function scope
}

// console.log(head)    // head is function scoped and therefore cannot be printed outside its scope
home()      // this prints because the local variable is console logged within its scope

function school () {
    let uniform = "dress"
    console.log("Their school uniform " +"is a "  + uniform)
}
school()

// Defining Scope
// Variables declared with let and const inside a code block are "block-scoped," 
// meaning they are only accessible within that specific block.
// This helps prevent unintended variable overwrites and promotes better code organization:

// Encapsulation
// Variables inside the block are only available in the block.

// This prevents "polluting" the global scope, keeps the code clean, and reduces the risk of name collisions.

// Temporary Use
// If you only need variables for a calculation, a block lets you declare them, use them, and discard them.

// Organized Code
// You can group related variables and statements in their own scope to avoid accidental name conflict without forcing them into a function or an object.

// This improves readability and avoids accidental name conflictre-use of variable names outside the block.


// Strict Mode
// All modern browsers support running JavaScript in "Strict Mode".
// In "Strict Mode", undeclared variables are not automatically global.

// Global Variables in HTML
// With JavaScript, the global scope is the JavaScript environment.
// In HTML, the global scope is the window object.
// Global variables defined with the var keyword belong to the window object:

// Warning
// Do NOT create global variables unless you intend to.
// Your global variables (or functions) can overwrite window variables (or functions).
// Any function, including the window object, can overwrite your global variables and functions.

// examples
let x = 5;
{
  let x = 3;
}
console.log(x);   // prints x = 5  globally declared

let p = 5;
function myfunc() {
  p = 3;
}
myfunc();
console.log(p);     // prints p = 3; p is function scoped

let k = 5;
function myfunc() {
  const k = 3;
}
myfunc();
console.log(k);    // prints k = 5; k is global scoped

