// JavaScript Dates

// const d = new Date() 
// // Using new Date()
// // new Date() without arguments, creates a date object with the current date and time:
// console.log(d)

function date () {
    return "date today is "
}
const f = new Date()
console.log(f)

const e = new Date("2026-04-20, 3:24")
console.log(e)

// building dates with arguments
const k = new Date(2025, 8, 13, 9, 45, 53, 7)   // month counts in index form from 0 so 8 here becomes September
console.log(k)

console.log(new Date(1942))

console.log(new Date(2021, 12, 2, 5, 30, 14))

const c = new Date(1777435451163)
console.log(c)

console.log(c.toString())

const UgandasIndependence = "1962-10-09"
let q = new Date(UgandasIndependence)     // parsing a string into a date
console.log(q)   

const g = "2020-05-16T9:27:31Z"
let h = new Date(g)
console.log(h)

const da = new Date("October 13, 2014 11:13:00")
console.log(da)

console.log(da.getFullYear())
console.log(typeof da.getFullYear())

let x = typeof (da)
console.log(x)