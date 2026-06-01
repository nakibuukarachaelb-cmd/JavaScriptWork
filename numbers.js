let n = 123456789012345678
console.log(n)
// the number having more than 
let m = 123456789012345678n
console.log(m)

let k = "4"
let l = 3
let p = 1
let q = 2
let r = "7"
let z = k + l
let s = k + l + p + q
console.log(s)
console.log(z)
console.log(l+p+q+k)
console.log(k+r)
// a string is appended to the number; concatenating strings

// apart from the addition operator, JS converts all strings 
// to numbers when doing multiplication, division, etc.
let t = 3/r
let u = "tin"
let v = 3/u
console.log(t)
console.log(v)
// result of v is NaN meaning Not a Number
// Infinity is the largest number that can be printed
console.log(Infinity)
let a = 2
while (a != Infinity) {
    a = a*a
    console.log(a)
}