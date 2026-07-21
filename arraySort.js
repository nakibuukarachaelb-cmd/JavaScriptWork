const colours = ["red", "blue", "orange","amber"]
// console.log(colours.sort())
// console.log(colours.reverse())
// By combining sort() and reverse(), you can sort an array in descending order:
const num = [1,4, 5,8,3, 2, 7, 9, 6]
// console.log(num.sort())
// console.log(num.reverse())
const dnum = [102, 100, 45, 105]   //challenge here as it sorts double digit nums
// console.log(dnum.sort())

const cars = ["prado", "ipsum", "hiace", "volvo"]
// console.log(cars.sort())   //
// console.log(cars.toSorted())   //sorted the original array
// console.log(cars.reverse())  //reverses the original array

// console.log(cars.toReversed())
// console.log(cars)
//call back function =>

const nums = [49, 7, 109, 56, 3]
//sort in ascending order: sort
nums.sort((a, b) => a - b)   // compares two numbers & arranges them
// console.log(nums)
// descending
nums.sort((a,b) => b - a)
// console.log(nums)

const pupils = [
    { name: "ruth", age: 10, sst: 60, maths: 90, english: 75, sci: 89 },
    { name: "phiona", age: 12, sst: 59, maths: 87, english: 70, sci: 81 },
    { name: "Rachael", age: 9, sst: 84, maths: 61, english: 40, sci: 92 },
    { name: "Rose", age: 13, sst: 60, maths: 63, english: 76, sci: 98 },
    { name: "flore", age: 8, sst: 83, maths: 95, english: 38, sci: 88 },
]
// pupils.sort((a, b) => a.maths - b.maths)
// console.log(pupils)

const average = []
for (let marks of pupils) {       //gives marks
    let indivMarks = [marks.sst, marks.maths, marks.english, marks.sci]  // prints indivMarks
    let avg = 1 / (indivMarks.length) * (marks.sst + marks.maths + marks.english + marks.sci)  //gives indiv avgs
    marks.average = avg   //adding a new attaribute avg to marks
    average.push(marks)
}
// console.log(average)
average.sort((x, y) => y.average - x.average)
console.log(average)

// add a new attribute position to the array & organise it according to the positions of the averages

const classes = [5, 7, 2, 1, 10, 9]
classes.sort(() => 0.5 - Math.random())
console.log(classes)  // prints randomly all the time




