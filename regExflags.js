let tEXT = "Line\nLine."
console.log(tEXT)
let myPattern = "learning\nis\ncontinuous"
console.log(myPattern)

let m = "many words here"
let r = /[anyhe]/
let p = m.match(r)
console.log(p)

let v = "anGLEs"
let patn = /[A-Z]/g
let mypatn = v.match(patn)
console.log(mypatn)

let g = "Give 100%"
let n = /\D/g      // gives non-digit characters
let k = g.match(n)
console.log(k)

let y = /\s/g   // looks for a white space, i.e, space between two words
let rM = g.match(y)
console.log(rM)

const name = "rachael"
const start = /^ra/g
let startpatn = name.match(start)
console.log(startpatn)
let q = /^ta/g
let qPatn = name.match(q)
console.log(qPatn)

// check if the following string starts with trees
const fact = "Trees are green"
let d = /^trees/gi
let dcheck = fact.match(d)
console.log(dcheck)
let dpatn = fact.search(d)
console.log(dpatn)

const l = "lions are dangerous"
let cpatn =  /rous$/
let result = l.match(cpatn)
console.log(result)

let f = /\bda/     // checks whether any word starts with da
let fpat = l.match(f)
console.log(fpat)

// any word ending with desired letters e.g., ns
let e = /ns\b/        // checks whether any word ends with ns
let ePatn = l.match(e)
console.log(ePatn)

// function that checks for the presence of the word lukwago in a string

function chk (strng) {        // allows different strings to be checked
    // let str = "is Lukwago in the basement?"
    let strPatn = /\blukwago/gi
    let reslt = strng.match(strPatn)
    // console.log(reslt)
    if (reslt) {
        console.log(reslt)
    }
    else {
        console.log("none")
    }
}
chk("my name is lukwago")
chk("seeing if lukwago is there")
chk("can not see lukwagro at all")

// 
let sentence = "I will go to Deborah's next week"
let patnchk = /go (?= Deborah)/      // gives null because to follows go not Deborah
let patnchk = /to (?= Deborah)/
let answ = sentence.match(patnchk)
console.log(answ)