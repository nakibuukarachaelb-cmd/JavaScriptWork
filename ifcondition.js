// if condition
let height = 7;
let home = "America"
if(height > 6){
    console.log("he is a tall man")
}
if(height > 6 && home == "America"){
    console.log("he qualifies to be in the basket ball team.")
}
// if else
let population = 40
if(population < 30){
    console.log("The country is moderately populated")
}
else{
    console.log("The country is over populated")
}
let herAge = 16
let sheOwnsAcar = true
if(herAge >= 18 && sheOwnsAcar == true){
    console.log("she is eligible to drive on a highway")
    }
else{
console.log("she is not eligible to drive on the highway")
} 
// grading system for a mathematics exam - assignment
// btn 0 to 20; F
// 21 t0 40; E
// 41 to 50; D
// 51 to 70; C
// 71 to 80; B
// 81 to 100; A

let mathResult = 76;
if(mathResult >= 0 && mathResult <= 20){
    console.log("F")
}
else if(mathResult >= 21 && mathResult <= 40){
    console.log("E")
}
else if(mathResult >= 41 && mathResult <= 60){
    console.log("D")
}
else if(mathResult >= 61 && mathResult <= 70){
    console.log("C")
}
else if(mathResult >= 71 && mathResult <= 80){
    console.log("B")
}
else if(mathResult >= 81 && mathResult <= 100){
    console.log("A")
}
let hour = 9
if(hour <= 5){
    console.log("greeting is 'good afternoon'")
}
else if(hour > 6){
    console.log("greeting is 'good evening")
}
else if(hour = 1){
    console.log("greeting is 'good day")
}
// ternary operator: the only JavaScript operator that takes three operands
// that is (condition) ? expression1 : expression2
let month = "february"
if(month = "february"){
    console.log("month 2 of the year")
}
else{
    console.log("rest of the year")
}
// if score > 55, she has passed, else she has failed
// let text = (age < 18) ? "Minor" : "Adult";
let score = 48
let text = (score > 55) ? "she has passed" : "she has failed";
console.log(text)
// if a number %2 = 0, number is even, else it is odd
let number = 140
let p = 31
let mod = (number%2 == 0) ? "number is even" : "number is odd"; 
let result = (p%2 == 0) ? "number is even" : "number is odd"; 
console.log(mod)
console.log(result)
console.log(number - p)
console.log(number%p)
// Create a program that compares two numbers and prints the 
// larger number using a ternary operator.
let a = 100
let b = 67
let outcome = (a > b) ? a : b;
console.log(outcome)
