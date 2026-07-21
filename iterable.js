// Iterables : able to get individual items in an object
// iterate over a string: 
// create a string, iterate over it using a forOf loop
const country = "Uganda"
for (let l of country) {
    console.log(l)
}

// for in loop:
for (let l in country) {
    console.log(l)
}

// create an array & iterate it over it using both for in & for of
const countries = ["Kenya", "Tanzania", "Rwanda", "Burundi"]
for (let r in countries) {
    console.log(r)
}
for (let r of countries) {
    console.log(r)
}

// iterating over a set
const z = new Set(["item1", "item2", "item3"])
for (let x of z) {
    console.log(x)
}

for (let x in z) {
    console.log(x)
}

// iterating over a map

// Assignment:

// A school has collected examination scores for students from different classes. 
// You have been hired to build a simple analytics system that uses JavaScript iteration techniques 
// (for, for...of, forEach, while, do...while, map, filter, and reduce) to generate useful reports.

// Dataset
// const students = [
//   { name: "Sarah", class: "P7", score: 88 },
//   { name: "John", class: "P7", score: 45 },
//   { name: "Mary", class: "S1", score: 92 },
//   { name: "Peter", class: "S2", score: 67 },
//   { name: "James", class: "S3", score: 54 },
//   { name: "Anna", class: "S1", score: 76 },
//   { name: "David", class: "S4", score: 39 },
//   { name: "Grace", class: "S2", score: 81 },
//   { name: "Kevin", class: "S3", score: 95 },
//   { name: "Ruth", class: "S4", score: 58 }
// ];

// Tasks
// Part A: Basic Iterations
// Use a for loop to print all student names.
// Use a for...of loop to print all students who scored above 80.
// Use a while loop to count how many students are in the array.
// Use a do...while loop to print the first 5 students.

const students = [
    { name: "Sarah", class: "P7", score: 88 },
    { name: "John", class: "P7", score: 45 },
    { name: "Mary", class: "S1", score: 92 },
    { name: "Peter", class: "S2", score: 67 },
    { name: "James", class: "S3", score: 54 },
    { name: "Anna", class: "S1", score: 76 },
    { name: "David", class: "S4", score: 39 },
    { name: "Grace", class: "S2", score: 81 },
    { name: "Kevin", class: "S3", score: 95 },
    { name: "Ruth", class: "S4", score: 58 }
];

// Use a for loop to print all student names.
for (let n of students) {
    console.log(n.name)
}


// Use a for...of loop to print all students who scored above 80.
for (let s of students) {
    // console.log(s)       
    if (s.score > 80) {
        console.log(s.name + ",", s.class + ",", s.score)  // prints object with name, class,& score > 80        
    }
    // if (s.class == "P7") {
    //     console.log(s)
    // }
}

// // Use a while loop to count how many students are in the array.
// let count = typeof number
// let i = 0
// while (i < 10) {
//     count += "Total number is " + i
//     i++;
// }

// create an object with keys & values, then change one of its values 
// Print the properties of the new value
const walk = {
    need: "legs",
    vessel: "road"
}
walk.need = "fingers"
console.log(walk)

const person = {
    name: "Julia",
    gender: "Female",
    height: "2 m",
    weight: "25 kg"
}
person.name = "Priscilla"
console.log(person)

// create an array of people with respective properties
const people = [
    { name: "peter", weight: "37 kg" },
    { name: "rose", weight: "60 kg" },
    { name: "ritah", weight: "49 kg" }
]
// print out people with weight below 50
for (let r of people) {
    // console.log(r)
    if (r.weight < "50 kg") {
        console.log(r.name + ",", r.weight)
    }
}

// do an array of performance in a particular class, performance name
const pupils = [
    { name: "ruth", age: 10, sst: 60, maths: 90, english: 75, sci: 89 },
    { name: "phiona", age: 12, sst: 59, maths: 87, english: 70, sci: 81 },
    { name: "Rachael", age: 9, sst: 84, maths: 61, english: 40, sci: 92 },
    { name: "Rose", age: 13, sst: 60, maths: 63, english: 76, sci: 98 },
    { name: "florence", age: 8, sst: 83, maths: 95, english: 38, sci: 88 },
]

// create a new array having the average  of each of the pupil's score
const average = []
for (let marks of pupils) {       //gives marks
    let indivMarks = [marks.sst, marks.maths, marks.english, marks.sci]  // prints indivMarks
    let avg = 1 / (indivMarks.length) * (marks.sst + marks.maths + marks.english + marks.sci)  //gives indiv avgs
    marks.average = avg   //adding a new attaribute avg to marks
    average.push(marks)
}
// console.log(average)
// average.sort((x, y) => x.average - y.average)    // sorting avearges from the lowest to the highest
// console.log(average)

average.sort((x, y) => y.average - x.average)    // sorting avearges from the highest to the lowest
console.log(average)

// // add a new attribute position to the array & organise it according to the positions of the averages
// for (let position of average) {
//     avg = average.sort(m, n)
// }

// // const positions = []
// for (let j = 0; j < average.length; j++) {

// }




