// JavaScript Array length
// The length property returns the length (size) of an array:

const cars = ["wish", "prado", "vitz", ["spacio", 3, true, "road"], ["trailer", "taxi"]]
console.log(cars.length)
// JavaScript Array toString()
// The toString() method returns the elements of an array as a comma separated string.
// Every JavaScript object has a toString() method.
// The toString() method is used internally by JavaScript when an object needs to be displayed as a text
// (like in HTML), or when an object needs to be used as a string.
console.log(cars.toString()) 
// The length property can also be used to set the length of an array:
cars.length = 3
console.log("length of cars set at length " + [(cars.length = 3)] + " is: " + cars)

// JavaScript Array at():  ES2022 introduced the array method at():
const evenNumbers = [0, 2, 4, 6, 8, 10]
let evenNumber = evenNumbers.at (3)  //gives the 4th element indexed at 3, same as [3]
console.log(evenNumber)
console.log(evenNumbers [3])

// Many languages allow negative bracket indexing like [-1] to access elements from the 
// end of an object / array / string.
// This is not possible in JavaScript, because [] is used for accessing both arrays and objects. 
// obj[-1] refers to the value of key -1, not to the last property of the object.
// The at() method was introduced in ES2022 to solve this problem.

// JavaScript Array join()
// The join() method also joins all array elements into a string.
// It behaves just like toString(), but in addition you can specify the separator:
console.log(cars.join (" - "))

// Popping and Pushing
// When you work with arrays, it is easy to remove elements and add new elements.
// This is what popping and pushing is:
// Popping items out of an array, or pushing items into an array.
console.log(evenNumbers.pop())
console.log(cars.pop())    // The pop() method returns the value that was "popped out":
console.log("remains after popping: " + cars)


// flat map the array
const carMake = ["wish1", "prado1", "vitz1", ["spacio1", 3, false, "road1"], ["trailer1", "taxi1"]]
const carsFlatMap = carMake.flat()
console.log("The Flat map array is: " + carsFlatMap)

const counting = [1, 2, 3, 4, 5, 6]
// flat map - a function having another function in it
const countingFlatMap = counting.flatMap((p) => [p * 4])      // call back function

console.log("The call back function is: " + countingFlatMap)

// splice method
carsFlatMap.splice (2, 0, "hiace", "lorry")
console.log(carsFlatMap)

// spliced and toSpliced (original array comes with the arary with the changes) return the same result
const girlsNames = ["rachael", "rose", "debby", "liz"]
const spliced = girlsNames.toSpliced(1,2)
console.log(girlsNames)
console.log(spliced)

// Use .
const moreFruits = ["Banana", "Orange", "Apple", "Kiwi"];
console.log(moreFruits.splice(1,2))   // the splice() method removes "Orange" and "Apple" from moreFruits
console.log(moreFruits)


// do the array search & array sort, remember to do example of whatevr you read, 
// note out any unclear parts to be discussed in class

const text = ["worry", "carry", "marry", "clap"]
// flat map text with ies
const textFlatMap = text.flatMap((q) => [q + "ing"])      // call back function
console.log(textFlatMap)

function confirmEnding (str, target) {
  var last = str.substring(str.length-(target.length));
  if (last == target ) return true;
  else return false;
  }

cut_string = string.split('&')
new_string = cut_string[0]
print(new_string)