// regExp means regular XPathExpression
// used for searching, replacing, & validating text

let text = "programming class"
let p = text.search(/programming class/i)     // i means case-insensitive
//searching the word in slashes, giving the index of the first letter in the word
console.log(p)       // p is at index 0

let n = text.search(/pRogramming/)     // gives -1 because R is not existing in the given word
console.log(n)
console.log(text.match(/programmin/))     // match returns an array

// /w3schools/i  is a regular expression.
// w3schools  is a pattern (to be used in a search).
// i  is a modifier (modifies the search to be case-insensitive).


let kite = "polygon"
console.log(kite.replace(/polygon/, "a polygon"))   // replace returns a string
console.log(kite.search(/gon/i))  // search returns an index of the first letter of the word being searched

let word = "words make up a sentence"
let f = word.match(/make|up/g)        // g means global
console.log(f)

// regEx flags:   modify the the i & g put at the end of the pattern are called flags

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let myEm = "rachael@gmail.com"
let pa = myEm.match(emailRegex)
console.log(pa)

// create a variable holding any pattern
let myStay = "Uganda is my homeland"
let s = /is|home/g
let r = myStay.match(s)
console.log(r)

let t = /homeland/g        // g is a flag 
let y = myStay.match(t)
console.log(y)

// Task:
// create a function that checks if a certain string or word is present in a sentence. 
// using match method or a regExp of your choice. If present, return "string found"

// function wordCheck() {
//     let v = "learning is fun"
//     let w = /earning/g
//     let x = v.match(w)
//     if {
        
//     }
//     console.log (x)
// }

// wordCheck()


const pattern = ["nakibuuka", "asenansi", "senabulya"]
let m = pattern.mat
pattern.match

// write a function that checks that if a name starts with na, then that person is a muganda
// if there exists an na in the name, then that person is a muganda

