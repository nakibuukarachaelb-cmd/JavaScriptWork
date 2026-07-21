// JavaScript regular expressions
// Regular Expression: A Regular Expression is a sequence of characters that forms a search pattern.
// Regex is a common shorthand for a regular expression.
// JavaScript RegExp is an Object for handling Regular Expressions.
// RegExp are be used for: Text searching, Text replacing, Text validation

// Do a case-insensitive search for "w3schools" in a string:

let text = "Visit W3Schools";
let n = text.search(/w3schools/i);     
// returns the index of the first search letter w & i means case insensitive
console.log(n)             

let Text = "my trees";
let p = Text.search(/trees/);   // returns the index of the first search 
console.log(p)
console.log(Text.search(/ree/))
console.log(Text.match(/y tre/))

// Using String Methods
// Regular expressions are often used with the string methods:
// Method	        Description
// match(regex)	    Returns an Array of results
// replace(regex)	Returns a new String
// search(regex)	Returns the index of the first match
console.log(text.match(/it W3Schoo/))

// Using String replace()
// Replace my with Big in a string:

console.log(Text.replace(/my/i, "Big"));

// RexExp Alternation (OR)
// In a regular expression an alternation is denoted with a vertical line character |.
// An alternation matches any of the alternatives separated with |.
// Example:
// A global search for the alternatives (red|green|blue):

let colours = "Black, white, red, green, blue, yellow.";
let result = colours.match(/red|green|blue/g);
console.log(result)         // not clear
console.log(colours.match(/pink|green|blue/g))
