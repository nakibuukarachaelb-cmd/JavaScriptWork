// JavaScript Array indexOf()
// The indexOf() method searches an array for an element value and returns its position.
// syntax: item position = arrayName.indexOf(item) + 1 
// Search an array for the item "Apple":

const classes = [6, "grade 1", "grade 2", "grade 3", "grade 4", "grade 5", 7, 6, 9]
let positionOfGrade1 = classes.indexOf("grade 1") + 1
console.log("The position of grade 1 is " + positionOfGrade1)
console.log((classes.indexOf("grade 3") + 1))

// Syntax
// array.indexOf(item, start)
// item	Required. The item to search for.
// start	Optional. Where to start the search. 
// Negative values will start at the given position counting from the end, and search to the end.
// Array.indexOf() returns -1 if the item is not found.
// If the item is present more than once, it returns the position of the first occurrence.

// JavaScript Array lastIndexOf()
// Array.lastIndexOf() is the same as Array.indexOf(), 
// but returns the position of the last occurrence of the specified element.
// Negative values will start at the given position counting from the end, and search to the beginning
console.log((classes.lastIndexOf("grade 4") + 1))
console.log((classes.lastIndexOf(6) + 1))

// JavaScript Array includes()
// This allows us to check if an element is present in an array (including NaN, unlike indexOf)
// Syntax:  array.includes(search-item)
let r = classes.includes("grade 5")
console.log(r)
console.log((classes.includes(8)))
console.log((classes.includes("gade 7")))

// JavaScript Array find()
// The find() method returns the value of the first array element that passes a test function.
// This example finds (returns the value of) the first element that is larger than 18:

const numbers = [1, 3, 5, 7, 9];
let result = numbers.find(myFunction);      // myFunction is a callback function
function myFunction(value, index, array) {    
    // value is the element value in the array, index is the element index, array is the array itself
  return value > 5;  // prints the value of the first array element that passes a test function
}
console.log(result)

// find the first index of the first element that is even

const s = [5, 9, 16, 25, 29];
let first = s.findIndex(myFunction);

function myFunction(value, index, array) {
  return value%2 == 0    //return the condition
}
console.log(first)

//Question: find the index of an item when divided by 4 gives 4
const listOfNumbers = [5, 10, 15, 20, 18, 16, 30];
let firstDividerOf4 = listOfNumbers.findIndex(myResult);

function myResult(value, index, array) {
  return value/4 == 4    //return the condition
}
console.log(firstDividerOf4)

const k = [1, 3, 2, 1, 5, 1]
let t = k.indexOf(1)
console.log(t)