// classes s.1 to s.6, payment of fees of 1m, ..., 6m & 
// the default position is we don't have that class here
let learnersClass = "s.7"
switch (learnersClass) {
    case "s.1":
        console.log("pay 1m")
        break;
    case "s.2":
        console.log("pay 2m")
        break;
    case "s.3":
        console.log("pay 3m")
        break;
    case "s.4":
        console.log("pay 4m")
        break;
    case "s.5":
        console.log("pay 5m")
        break;
    case "s.6":
        console.log("pay 6m")
        break;
    default:
        console.log("we don't have that class")
}
// null operator
let bestSport = null
let nextBestSport = "wood ball"
let solution = bestSport ?? nextBestSport;
console.log(solution)
// example 2
let sister1 = "Jacinta"
let sister2 = "missing"
let rEsult = sister1 ?? sister2;
console.log(rEsult)
// null means the next option will be chosen because the first one is missing.
// leaving 
// Ternary operator (? :) meaning {condition ? expression1 : expression2} 
// it the codition is true, print expression1, else, print expression2.
// example: I will go to school if I have school fees, else I will not go.
let schoolFees = 5000
let mySchoolStatus = (schoolFees < 6000) ? "I will go to school" : "I will not go to school"
console.log(mySchoolStatus)
let Fees = 20
let attendanceStatus = (Fees == 30) ? "I will attend school": "I will not attend school"
console.log(attendanceStatus)
let weight = 80
let weightStatus = (weight == 70) ? "big": "small"
console.log(weightStatus)