function peoplesAge(dateOfBirth) {
    // extract the year from date of birth
    const c = new Date(dateOfBirth)
    let p = c.getFullYear()
    // console.log(c)
    // get the current year
    const k = new Date ()
    // console.log(k)
    // extract year from the current year
    let currentYear = k.getFullYear()
    // console.log(currentYear)
    // subtract current year from date of birth year & return the result
    let age = currentYear - p
    return age
}

console.log(peoplesAge("2020-06-19"))
console.log(peoplesAge("1990-07-22"))

// get month method
function retrieveMonth (myDate) {
    const f = new Date (myDate)
    console.log(f.getMonth())
}
retrieveMonth ("2020-02-15")      // months count from 0 (index form) so the month Feb at index 1

// write a function to print how many months have passed since 2024-Dec
function numberOfMonthsPassed () {
    const currentDate = new Date ()
    let currentMonth = currentDate.getMonth()
    console.log(currentMonth)
    const oldDate = new Date ("")
    let oldMonth = oldDate.getMonth()
    const q = currentMonth - oldMonth
    console.log (q)
}
console.log(q)
numberOfMonthsPassed ("2024-Dec")
