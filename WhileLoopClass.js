// my hair will grow by 1 inch for the next five years

let hairHeight = 7
while (hairHeight < 12) {
    console.log("my hair height will grow by " + hairHeight + " inch. ")
    hairHeight++
}

// do ... while loop:
// Question: car's worth is going to reduce every year by 10,000, what is the cost of the car after 3 years?

let carWorth = 50000
let year = 0
do {
    console.log("Car worth is sh " + carWorth)
    carWorth = carWorth - 10000
    year++
}
while (year < 3)

// example:

let text = ""
let i = 0
do {
    text += "The number is " + i;
    console.log(text)
    i++;
}
while (i < 10);

// Assignment: My salary is supposed to grow by 20% every year if you have 
// worked in the company for 10 years. Print your salary for the next 10 years

let salary = 60000
let Year = 1
do {
    console.log("MY YEAR " + Year + " SALARY IS " + salary)
    salary = salary * 1.2
    Year++
}
while (Year <= 10)

