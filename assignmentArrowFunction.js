// Question 1. An online store wants to calculate the total cost of items.  
// Scenario: Each item has: price, quantity 
// Task: Write an arrow function that: Takes price and quantity, returns the total cost.
// If the total is above 100ugx, apply a 10% discount

const totalCost = (Price, Quantity) => {
    let cost = Price * Quantity
    if (cost <= 100) {
        console.log("total cost = " + cost)
    }
    else if (cost > 100) {
        console.log("total cost = " + (cost - (0.1 * cost)))
    }
}
totalCost(50, 1)
totalCost(200, 3)
totalCost(100, 2)

// Question 2. Calculate employee salaries with bonuses.
// 👉 Scenario:
// Base salary is provided
// If salary is above 2000 → add 15% bonus, Otherwise → add 5% bonus
// Task:
// Write an arrow function that: 
// Takes salary
// Returns the final salary after applying the bonus

const finalSalary = (salary) => {
    if (salary <= 2000) {
        console.log("final salary = " + (salary + 5 / 100 * salary))   // add 5% bonus
    }
    else if (salary > 2000) {
        console.log("final salary = " + (salary + 15 / 100 * salary))   // add 15% bonus
    }
}
finalSalary(2000)
finalSalary(3000)
finalSalary(500)

// Question3. Electricity Bill Calculator
// An electricity company charges customers based on usage.
// 👉 Scenario:
// First 100 units → $1 per unit
// Next 100 units → $1.5 per unit
// Above 200 units → $2 per unit
// Task: 
// Write an arrow function that:
// Takes units consumed
// Returns the total bill

const totalBill = (unitsConsumed) => {
    if (unitsConsumed <= 100) {
        console.log("Electricity bill for first 100 units = " + "$ " + (unitsConsumed * 1))
    }
    if (unitsConsumed > 100 && unitsConsumed <= 200) {
        console.log("Electricity bill = " + "$ " + (100 + (unitsConsumed - 100) * 1.5))
    }
    else if (unitsConsumed > 200) {
        console.log("Electricity bill = " +
            "$ " + ((250 + (unitsConsumed - 200) * 2)))
    }
}
totalBill(50)
totalBill(150)
totalBill(1000)

// Question4. Username Generator
// A platform generates usernames automatically.
// 👉 Scenario:
// Take first 3 letters of first name
// Take first 3 letters of last name
// Convert to lowercase
// Add a random number between 1–100
// Task:
// Write an arrow function that:
// Takes firstName and lastName
// Returns a generated username

const userName = (firstName, lastName) => {
    firstName = firstName.substring(0, 3).toLowerCase()
    lastName = lastName.substring(0, 3).toLowerCase()
    let i = "random Number"
    for (i = 0; i < 100; i++) {
        console.log("Generated User Name is " + firstName + lastName)
    }    
}
userName("RaCHael", "nAKIbuuka")

// question5. Number Analyzer
// A system analyzes numbers entered by a user.
// 👉 Scenario:
// If number is divisible by both 3 and 5 → "FizzBuzz"
// If divisible by 3 → "Fizz"
// If divisible by 5 → "Buzz"
// Otherwise → return the number
// Task:
// Write an arrow function that:
// Takes a number
// Returns the correct result1. 

const result = (number) => {
    if (number%3 == 0 && number%5 == 0) {
        console.log("FizzBuzz")
    }
    else if (number%3 == 0) {
        console.log("Fizz")
    }
    else if (number%5 == 0) {
        console.log("Buzz")
        }
    else{
        console.log(number)
    }
}
result (4)
result (6)
result (15)
