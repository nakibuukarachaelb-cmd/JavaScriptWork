// functions of a robot at a hospital reception:
function robotWelcome() {
    console.log("you are welcome our customer no.3")
}
function robotQuerries() {
    console.log("how may i help you?")
}
function robotAdds() {
    console.log("please fill in this form")
}
function robotReceive() {
    console.log("please sit & wait to be called")
}
function robotSend() {
    console.log("customer no.3 please report to doctor's room 1")
}
// a function remains redundant until it is called. To call it, just write the function name with its parenthesis
robotWelcome()
robotQuerries()
robotAdds()
robotReceive()
robotSend()

function dig() {
    console.log("i'm digging")
}
dig()

function clap() {
    return "hands are used for clapping"
}
console.log(clap())     // prints data stored in the function called clap

//  create 5 functions that return data:

function facts() {
    return "true"
}
console.log(facts())

function wrong() {
    return {
        one: "it is false to say she is a boy.",
        two: "She refers to a girl"
    }
}
console.log(wrong())

// functions with parameters: parameters are what you need to carry out the function.
// parameters can be boolean or text but not numbers
// syntax: function functionName, Parenthesis having parameters, curly brackets
function add(a, b) {
    console.log(a + b)
}
add(2, 3)     // 2 & 3 are arguments

// function that calculates one's age
function age(birthDate) {
    console.log(2026 - birthDate)
}
age(1992)
age(2024)

// function to square a number:
function square(c) {
    console.log(c * c)
}
square(5)

// convert Fahrenheit to Celcius
function FahrenToCelc(valueInFahren) {
    let valueInCelcius = (valueInFahren - 32) * 5 / 9
    console.log(valueInCelcius)
}
FahrenToCelc(41)
FahrenToCelc(33)

function convertWeight(valueInKilograms) {
    let valueInGrams = 0.001 * valueInKilograms
    console.log(valueInGrams)
}
convertWeight(100)
convertWeight(10000)

// if a person earns above 500000, they are rich else they are poor
function checkStatus(income) {
    if (income > 500000) {
        console.log("a person is are rich")
    }
    else {
        console.log("a person is poor")
    }
}
checkStatus(500000)

// 1. If a person weighs more than 500kg, they are obese. Given wieght is in pounds.

function checkForObesity(weightInPounds) {
    let weightInKgs = 2.2 * weightInPounds
    if (weightInKgs > 500) {
        console.log("the person is obese")
    }
    else {
        console.log("the person is not obese")
    }
}
checkForObesity(10)
checkForObesity(400)

// 2. School Lunch Calculator 🍛
//     Takes marks as input
//     Returns:
// “Pass” if marks ≥ 50
// “Fail” if marks < 50 

function marks(marksForLunch) {
    if (marksForLunch >= 50) {
        console.log("Pass")
    }
    else {
        console.log("Fail")
    }
}
marks(80)
marks(35)

// 3. Mobile Airtime Bonus 📱
// Scenario: A telecom company gives bonus airtime.
// Task: Create a function that: 
// Takes airtime amount
//  If amount ≥ 10,000 → add bonus of 1,000
//  Return the new balance 

function newBalance(airtimeAmount) {
    let bonusAirtime = 1000
    if (airtimeAmount >= 10000) {
        console.log(airtimeAmount + bonusAirtime)
    }
    else {
        console.log(airtimeAmount)
    }
}
newBalance(20000)
newBalance(5000)

// 4. Shop Discount Calculator 🛒
// Scenario:
// A shop gives discounts on big purchases.
// Task: Create a function that:
//     Takes total amount
//     If amount ≥ 50,000 → give 10% discount
//     Return final price 

function finalPrice(totalAmount) {
    if (totalAmount >= 50000) {
        console.log("final price = " + (totalAmount - 0.1 * totalAmount))    // discounted price
    }
    else {
        console.log("final price = " + (totalAmount))    // undiscounted price
    }
}
finalPrice(70000)
finalPrice(40000)

// 5. Age Group Identifier 👶🧑
// Scenario: A system groups people by age.
// Task: Create a function that:
//     Takes age as input
//     Returns: “Child” (0–12),  “Teen” (13–19),  “Adult” (20 and above)

function age(ageGroup) {
    if (ageGroup >= 0 && ageGroup <= 12) {
        console.log(`The person is a "Child"`)
    }
    else if (ageGroup >= 13 && ageGroup <= 19) {
        console.log('The person is a "Teen"')
    }
    else if (ageGroup >= 20) {
        console.log('The person is an "Adult"')
    }
}
age(4)
age(16)
age(23)

// function that calculates body mass index
// Underweight: BMI < 18.5
// Normal weight: BMI 18.5–24.9
// Overweight: BMI 25–29.9
// Obese: BMI > 30 

function boodyMassIndex(weightInKg, heightInMetres) {
    let BMI = weightInKg / (heightInMetres * heightInMetres)
    console.log(BMI)
    if (BMI < 0 || BMI > 1000) {
        console.log("Invalid")
    }
    if (BMI >= 0 && BMI < 18.5) {
        console.log("The person is underweight")
    }
    if (BMI >= 18.6 && BMI <= 24.9) {
        console.log("The person is of normal weight")
    }
    if (BMI > 25 && BMI <= 29.9) {
        console.log("The person is over weight")
    }

    else if (BMI >= 30) {
        console.log("The person is obese")
    }

}
boodyMassIndex(40, 1)
boodyMassIndex(66, 2)
boodyMassIndex(90,1.7)

function sayHello () {
    console.log("Hello World")
}
sayHello ()

function multiply(a, b) {
  console.log(a * b)
}
multiply (1,3)
let result = multiply(5, 7)

