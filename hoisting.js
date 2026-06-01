// hoisting is when you use a variable before you declare it
// Hoisting is JavaScript's default behavior of moving all declarations 
// to the top of the current scope (to the top of the current script or the current function).

t = 3         // assign t to 3
console.log(t)
var t         // declare t

var x = 5
b = 7 
console.log(x + b)
var b 

y = 1
h = 2
c = 4*y - 3*h
console.log(c)
var c

// JavaScript Initializations are Not Hoisted
// JavaScript only hoists declarations, not initializations.

// see the above comment using examples 1 & 2 below which give different answers

// example 1:
var m = 5;           // Initialize m
var n = 7;           // Initialize n
console.log(m + " " + n)

// example 2 :
var r = 5;         // Initialize r
console.log(r + " " + s)           // Display r and s
var s = 7;         // Initialize s

// s is undefined in the last example because only the declaration (var s), not the initialization (=7) is
// hoisted to the top.
// Because of hoisting, s has been declared before it is used, 
// but because initializations are not hoisted, the value of s is undefined.

// Example 2 is the same as writing:
var j = 5;                         // Initialize j
var k;                             // Declare k
console.log(j + " " + k)           // Display j and k
j = 7;                             // Assign 7 to j