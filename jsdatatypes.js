const girl = {
    name: "rachael",
    weight: "30 kg",
    foodPreferrence: "matooke"
}
girl.origin = "Uganda"
console.log(girl)

const sym1 = Symbol()
girl[sym1] = "bright"
console.log(girl)

const result = {}
for (let k in girl) {
    console.log(k)     // type sym
}

let x;
console.log(typeof x)

function trial () {
    let r = "nature"
    return r
}
let p = trial()
console.log(p)     // returns undefined if line 23 is missing
console.log(typeof p)

// to string & to local string
// create a function tolculate total bill & convert the total bill to american format
const listOfItems = [
    {ietm1: books, quantity: 3, price: 1000},
    {item2: pencils, quantity:5, price: 300}
]
function totalBill (totalCost) {
    let totalCost = 
    totalCost = costOfItem1 + costOfItem2
    cost = quantity * price
    console.log(cost)

    
}
