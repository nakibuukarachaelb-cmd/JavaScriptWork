// An Array is an object type designed for storing data collections.
// Key characteristics of JavaScript arrays are:
// Elements: An array is a list of values, known as elements.
// Ordered: Array elements are ordered based on their index.
// Zero indexed: The first element is at index 0, the second at index 1, and so on.
// Dynamic size: Arrays can grow or shrink as elements are added or removed.
// Heterogeneous: Arrays can store elements of different data types (numbers, strings, objects and other arrays).

// creating an array: syntax is 
// const array_name = [item1, item2, ...];    

const food = ["matooke", "potatoes", "rice"]

// You can also create an empty array, and provide elements later:
const countries = []
countries [0] = "Uganda"
countries [1] = "Kenya"
countries [2] = "Tanzania"
console.log(countries)

// using the JavaScript keyword new: new Array creates a new array & assigns values to it
// JavaScript new Array()
// JavaScript has a built-in array constructor new Array().
// But you can safely use [] instead.
// These two different statements both create a new empty array named years:
const years = new Array();
const years1 = [];

const marks = [20, 30, 43, 50]
const marks1 = new Array (20, 30, 43, 50)
console.log(marks)
console.log(marks1)
console.log(marks [3])

// Accessing Array Elements: You access an array element by referring to the index number:
let r = marks [1]
console.log("The mark at index 1 is " + r)     // remember indexing starts at zero

// Changing an Array Element: change the index of an element in an array:
marks [2] = 48
console.log("This statement changes the element at index 2 in array marks to "+ marks [2])
console.log(marks)

// Converting an Array to a String
// The JavaScript method toString() converts an array to a string of (comma separated) array values.
console.log(marks.toString())
console.log(countries.toString())

// Access the Full Array: With JavaScript, the full array can be accessed by referring to the array name:
console.log(food)     // gives the number of elements in the array
console.log(food.sort())

// Arrays are Objects
// Arrays are a special type of objects. The typeof operator in JavaScript returns "object" for arrays.
// But, JavaScript arrays are best described as arrays.
// Arrays use numbers to access its "elements". 
console.log(food [0])       // In this example, food [0] returns matooke:

// Objects use names to access its "members". In this example, person.firstName returns John:
const foodTypes = {name1: "matooke", name2: "potatoes", name3: "rice"}
console.log("This statement returns the name of element 1 in the array: " + foodTypes.name1)

// Array Elements Can Be Objects
// JavaScript variables can be objects. Arrays are special kinds of objects.
// Because of this, you can have variables of different types in the same Array.
// You can have objects in an Array. You can have functions in an Array. You can have arrays in an Array:

// Array Properties and Methods
// The real strength of JavaScript arrays are the built-in array properties and methods:
console.log(food.length)
console.log(countries [1])

// Accessing the Last Array Element: 
let country3 = countries [countries.length - 1]
console.log("The last element in the array countries is " + country3)

// Looping Array Elements: One way to loop through an array, is using a for loop:
const phoneName = ["itel", "infinix", "iphone", "apple"]
let arrayLength = phoneName.length
for (i = 0; i < arrayLength; i++) {
    console.log("the " + i + " phone name is " + phoneName [i])
}
console.log("The second last phone name in the array is " + phoneName [arrayLength - 2])

// Adding Array Elements:The easiest way to add a new element to an array is using the push() method:
phoneName.push("nokia", "lenovo")      // adds two new elements to phoneName array
console.log(phoneName)                 // prints the new phoneName array with more elements

//  New element can also be added to an array using the length property:
phoneName [phoneName.length] = "samsung"
console.log("a new element is added to array phoneName to get: " + phoneName)

const colour = ["black", "yellow"]
let n = colour [colour.length] = ["red", "blue", "green"]
console.log(colour)
console.log(n.length)

// WARNING ! Adding elements with high indexes can create undefined "holes" in an array:
console.log("the higher index 7 finds a missing element & prints: " + colour [7])

// Associative Arrays
// Many programming languages support arrays with named indexes.
// Arrays with named indexes are called associative arrays (or hashes).
// JavaScript does not support arrays with named indexes.
// In JavaScript, arrays always use numbered indexes.  
const items = []
items ["item1"] = 21
items ["item2"] = false
items ["item3"] = "cat"
items ["item4"] = 7 
console.log(items.length)  // returns zero because JavaScript does not support arrays with named indexes.
console.log(items [2])     // returns undefined because JS does not support arrays with named indexes.

// The Difference Between Arrays and Objects
// In JavaScript, arrays use numbered indexes.  
// In JavaScript, objects use named indexes.
// Arrays are a special kind of objects, with numbered indexes.

// When to Use Arrays. When to use Objects.
// JavaScript does not support associative arrays.
// You should use objects when you want the element names to be strings (text).
// You should use arrays when you want the element names to be numbers.
const age = new Array(14)
console.log(age.length)
console.log(age [0])
const Age = [14]
console.log(Age)
console.log(Age.length)

// How to Recognize an Array
// A common question is: How do I know if a variable is an array?
// The problem is that the JavaScript operator typeof returns "object":
// The typeof operator returns object because a JavaScript array is an object.
console.log(typeof items)    // The typeof operator returns object because a JS array is an object.

// Solution 1:
// To solve this problem ECMAScript 5 (JavaScript 2009) defined a new method Array.isArray():
let m = Array.isArray(items)
console.log(m)

// Solution 2:
// The instanceof operator returns true if an object is created by a given constructor:
console.log(phoneName instanceof Array)

// Nested Arrays and Objects
// Values in objects can be arrays, and values in arrays can be objects:
// To access arrays inside arrays, use a for-in loop for each array:

// the example below is an array having arrays in it:
const cars = ["wish", "prado", "vitz", ["spacio", 3, true, "road"], ["trailer", "taxi"]]
// for (let j in cars [2]) {
//     console.log(j)
// }
