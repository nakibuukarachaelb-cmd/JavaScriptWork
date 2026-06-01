// Javascript strings are primitive and immutable: 
// All string methods produce a new string without altering the original string.
// There exist 8 primitive data types in Java: byte, short, int, long, float, double, boolean, & char

// All string methods return a new string. They don't modify the original string. 
// Formally said: Strings are immutable: Strings cannot be changed, only replaced.

// The length property returns the length of a string
let s = "trees"
console.log(s.length)
// 4 ways of extracting string characters: The at(position) Method, The charAt(position) Method, 
// The charCodeAt(position) Method, Using property access [] like in arrays

let Name1 = "RoseRitah"
console.log(Name1.charAt(0))
console.log(Name1.charAt(5))

// The charCodeAt() method returns the code of the character at a specified index in a string:
let text = "HELLO WORLD";
let char = text.charCodeAt(0);
console.log(char)

// The codePointAt() gets code point value at a specified position in a string:
let Text = "HELLO WORLD";
console.log(Text.codePointAt(0));

// JavaScript String at() returns the indexed element in a string
let letter = Text.at(1)
console.log(letter)
// console.log[letter] the same as line 26 above. [] is also called property access

// at() allows use of negative indexes, whereby it counts from the end of the string going backwards
let Letter = Name1.at(-2)
console.log(Letter)

// line 27 [] is also called property access: 
// Note: 
// Property access might be a little unpredictable: It makes strings look like arrays (but they are not)
// If no character is found, [ ] returns undefined, while charAt() returns an empty string.
// It is read only. str[0] = "A" gives no error (but does not work!)

// JavaScript String concat() joins two or more strings: works like the + operator
let A = "The Creator"
let B = "of heaven & earth"
let C = A.concat(" ", B);
console.log(C)
console.log(A + " " + B + " is God.")

// Note:
// All string methods return a new string. They don't modify the original string.
// Formally said: Strings are immutable: Strings cannot be changed, only replaced.

// Extracting String Parts: 3 methods for extracting a part of a string:
// slice(start, end), substring(start, end), & substr(start, length);
// The method takes 2 parameters: start position, and end position (end not included). 
// Remember: JavaScript counts positions from zero.
// example:
let continent = "Africa, Asia, Europe, North America, South America, Australia, and Antarctica"
let biggestContinent = continent.slice(14,35)
console.log(biggestContinent)

// If you omit the second parameter, the method will slice out the rest of the string:
let part = continent.slice(7)  // cuts out Africa & lists all the remaining items
// since the second parameter is omitted
let first = continent.slice(0,6)   // prints the first item counting digits from 0 (zero)
console.log(part) // prints the part that was omitted
console.log(first)

// If a parameter is negative, the position is counted from the end of the string:
let Test = continent.slice(-76,-50)
console.log(Test)

// JavaScript String substring()
// substring() is similar to slice(). 
// The difference is that start and end values less than 0 are treated as 0 in substring().
// Example:
// let fruit = "apple, mango, pawpaw"
let one = continent.substring(0,6)
console.log(one)

// Converting to Upper and Lower Case with toUpperCase() & toLowerCase():
let word = "phone"
console.log(word.toUpperCase())

let small = "SMALL WoRLd"
console.log(small.toLowerCase())

// JavaScript String isWellFormed()
// The isWellFormed() method returns true if a string is well formed.
// Otherwise it returns false.
// A string is not well formed if it contains lone surrogates e.g., \.

let fish = "hello worlds fishes`/\`"
console.log(fish.isWellFormed())

let trial = "Hello world \uD800"
let F = trial.isWellFormed()
console.log(F)
// console.log(trial.isWellFormed())

// Lone Surrogates. A lone surrogate is a Unicode surrogate code point that is not 
// part of a valid surrogate pair used to represent characters in UTF-16 encoding.

// JavaScript String toWellFormed()
// The String method toWellFormed() returns a new string where 
// all "lone surrogates" are replaced with the Unicode replacement character (U+FFFD).

let wording = "Hello World \uD800";
console.log(wording.toWellFormed());

// JavaScript String trim()
// The trim() method removes whitespace from both sides of a string:

let sentence = " cuttting trees "
console.log(sentence.trim())

let fig = "5"
console.log(fig.padStart(5, "k"))
console.log(fig.padStart("h", 3))
console.log(fig.padStart(4, "n"))
console.log(sentence.padStart(3, "the"))

// JavaScript String Padding. 
// The padStart() method pads a string from the start.
// It pads a string with another string (multiple times) until it reaches a given length.

// To pad a number, convert the number to a string first.

let r = 10
let u = r.toString()
console.log(u.padStart(4, "t"))
console.log(u.padEnd(5, "then"))
console.log(u.padEnd(7, "then"))
console.log(fig.padEnd("5", "0"))
console.log(fig.padEnd(3, "0"))
console.log(fig.padEnd("7", "p"))

// JavaScript String repeat()
// The repeat() method returns a string with a number of copies of a string.
// The repeat() method returns a new string.
// The repeat() method does not change the original string.
console.log(sentence.repeat(3))

