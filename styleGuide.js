// simple function following style conventions
function add (a, b) {
    console.log(a + 2 * b);  
}
add (1, 3)

const fun = {
    type: "drama",
    venue: "outdoor"
};
console.log(fun.venue);

// camelCasing
let myName = "rachael";
// PascalCasing: starts with an upper case
let MyName = "rachaelb";

let x = 3;
if (x == 4) {
    console.log("check")
}

// switch statement to get a day 
let t = 4
switch(t) {
    case 1: 
    console.log("it's a Sunday");
    break;
    case 2: 
    console.log("it's a Monday");
    break;
    case 3:
        console.log("it's a Tuesday");
    break;
    default: 
    console.log("unknown")
}

let y = 1.62;
let p = 2.3;
let f = y + p;
console.log(f)

let r = 
"hello \
world";
console.log(r)

let e = 3;
if ( e > 5);    // the semicolon terminates the statement meaning if is not affectig the 
    {
        console.log("the number is greater than 5")
    }

    function Addition () {
        let c = 2;
        return 
        c * 4;    // anything below return never runs
    }
console.log(Addition())

const empArray = []
empArray[0] = "age";        // adds elements to the empty array
empArray[1] = "first name";
empArray[2] = "last name";
empArray[3] = "school"
console.log(empArray.length)  // the empty array now has items, 4 in total 

function kgToG (k) {
    let g = 1000 * k;
    if (k == undefined || k == null || k == ""  || typeof k == Number) {
        console.log("you didn't enter your figure in kilograms")
    }   
    else {
    console.log("the answer is " + g + " grams")
    }
}
kgToG(3)
kgToG("checking")
kgToG()

let a = [1, 2, 3, 4, 5, 6]
let r = a.length
for (let a =1; a < r; a++) {
    console.log(a)
    console.log(a + 3)
}