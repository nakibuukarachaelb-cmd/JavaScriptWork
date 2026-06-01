const largerNum = (a, b) => {
    if (typeof a != "number" || typeof b != "number") {
        console.log("invalid parameter")
    }
    else if (a > b) {
        console.log(a +" is larger than " + b)
    }
    else if (a == b) {
        console.log(a + " is equal to " + b)
    }
    else {
        console.log(a + " is smaller than " + b)
    }
   }
largerNum (1, 5)
largerNum ("rachael", "food")
largerNum (5, 5)

// arrow function checking 3 numbers, if all are even, it adds them, 
// else, it subtracts them

const checkEvenOdd = (c, d, e) => {
    if (typeof c != "number" || typeof d != "number" || typeof e != "number") {
        console.log("please put a number")
    }
    else if (c%2 == 0 & d%2 == 0 & e%2 == 0) {
        console.log("sum of c, d, & e = " + (c + d + e))
    }
    else {
        console.log("subtract c, d, & e = " + (c - d - e) )
    }
}
checkEvenOdd (2, 3, 4)
checkEvenOdd (2, 6, 8)
checkEvenOdd (0, 8, 1)
checkEvenOdd (2, 3, "rachael")

// // You have 2 arrays: write a function that checks if the second item in the 2 arrays is the same.
// const compareSecondItemToBeTheSame = (array1, array2) => {
//     array1 = ["mango", "melon", "pineapple"]
//     array2 = ["apple", "melon", "orange"]
//     if (array1 (7, 12) == array2 (7, 12)) {
//         console.log("equal ")
//     }
// }
