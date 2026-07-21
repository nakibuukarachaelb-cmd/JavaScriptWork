// objects have properties & property values
// Properties are key:value Pairs
// A JavaScript object is a collection of properties
// Properties can be changed, added, and deleted.

const rachael = {
    height : "16 inches",
    weight : "52 kg",
    language : "luganda",
    country : "Uganda"
}
console.log(rachael)

const fruits = {
    name : "mango",
    type : "farm tree",
    preferredSoil : "loam"
}
console.log(fruits)

const school = {
    name : "BSSM",
    culture : "child education",
    uniform : "stripped grey",
    ageBracket : "(0 - 4) years",
    transport : "walk in"
}
console.log(school)

const family = {
    familyHead : "father",
    Children : "4"
}
console.log(family)

// objects are created using object literal {}
// you can an empty object & later put its properties & values.

const doll = {}
console.log(doll)
doll.name = "tinky";
doll.color = "pink";
doll.height = 3
doll.dress = "short";
doll.stay = "bed"
console.log(doll)

// create an object using the new word: syntax new ({})

const phone = new Object({
    name : "itel", 
    backColor : "black",
    screen : "ceramic",
    weight : "1.2 grams",
    quality : "fair"
})
console.log(phone)

const land = new Object({
    size : "2 square miles",
    location : "kampala",
    salePrice : "20 million",
    timeLine : "as stock lasts"
})
console.log(land)

// Accessing JavaScript Properties
// You can access object properties in these ways:
// Dot notation, Bracket notation, Expression

// accessing object items using a dot notation or bracket notattion - angle bracket [""]

const car = new Object({
carName : "subaru",
carColor : "army green",
carTyre : "long"
})
console.log(car)
// accessing object items using a dot notation:
console.log(car.carName)
console.log(car.carColor)
console.log(car.carTyre)

// accessing object items using angle bracket notation
console.log(car["carName"])
console.log(car["carColor"])
console.log(car["carTyre"])
console.log(land["timeLine"])

// Java script Object Methods  
// Object methods are actions that can be performed on objects. 
// Object methods are function definitions stored as property values:

// create an object called student, a name, class, & date of birth. 
// Then print the student Id as a function of these properties above.

const student = {
    name : "Priscilla",
    class : "grade 4",
    dateOfBirth : " February 2017",
   Id : function () {
        return this.name + ", " + this.class + ", " + this.dateOfBirth;
    }
}
console.log(student.Id()) 

// person's name, year of birth, current year, calculate the age of the person.

const person = {
    firstName : "Kellon",
    lastName : "Abaasa",
    yearOfBirth : 2000,
    currentYear : 2026,
    ageOfThePerson : function () {
        return this.firstName + " " + this.lastName + "'s age is " + 
        (this.currentYear - this.yearOfBirth) + " years."
    }    
}
console.log(person.ageOfThePerson())

// Summary
// Objects are containers for Properties and Methods
// Properties are named Values stored as key:value pairs
// Methods are Functions stored as key:function() pairs.

// In JavaScript, Objects are King
// If you Understand Objects, you Understand JavaScript.
// In JavaScript, almost "everything" is an object:
// Objects are objects: Maths are objects, Dates are objects, Arrays are objects
// Maps are objects, Sets are objects, RegExp are Objects, Errors are Objects
// All JavaScript values, except primitives, are objects.

// JavaScript Primitives 
// A primitive data type is data type that can only store a single primitive value.
// JavaScript defines 7 types of primitive data types: string (" "), number (e.g. 3.2), 
// boolean (true), bigInt (1234567890123), null, undefined, symbol.

// Assignment Part 1: Create an Object
// Create an object called student with the following properties:
// name (string)
// class (string)
// age (number)
// favoriteSubject (string)


// Assignment Part 2: Add Object Methods
// Add the following methods inside the object:
// introduce()
// Should return:
// "My name is [name] and I am in [class]"
// study()
// Should return:
// "I love studying [favoriteSubject]"
// growOlder()
// Should increase the student’s age by 1
// Then return:
// "I am now [new age] years old"


// Assignment Part 3: Use the Object
// Print the result of introduce()
// Print the result of study()
// Call growOlder() and print the result


const sTudent = {                                  // Part 1:
    nAme : "Benjamin",
    cLass : "grade 12",
    age : 10,
    favoriteSubject : "social studies",
    introduce : function () {                     // Part 2:
        return "My name is " + this.nAme + " and I am in " + this.cLass + "."
    },
    study : function () {
        return "I love studying " + this.favoriteSubject
    },
    growOlder : function () {
        let newAge = this.age + 1
        return "I am now " + newAge + " years old"
    }
}
console.log(sTudent) 
console.log(sTudent.introduce())                 // Part 3:
console.log(sTudent.study())
console.log(sTudent.growOlder())

// Java script Display Objects
// How to Display JavaScript Objects?
// Displaying a JavaScript object will output [object Object].

const mySchool = {
    name2 : "BAPS",
    country : "Uganda",
    level : "primary"
}
let text = mySchool
// console.log(mySchool)

// create a variable this. & console.log 
const forest = this
console.log(forest)      // result is the object class becomes the Object {} - parent
console.log("forest")

function fish () {
    return this    // this ued alone displays the global Object {} - parent
}
console.log(fish())     

// create an object, store it in 

const vehicle = {
    name : "lorry"
}
console.log(vehicle)

// Using a For .. In Loop 
// The properties of an object can be collected in a loop:looping an object

const lake = {
    lakeName : "Victoria",
    country : "Uganda",
    worldRank : "largest"  
}

// Build one line having all the object values:
// let oneLine = "";       
for (let x in lake) {
//   oneLine += lake[x] + ", "       // You must use person[x] in the loop. 
// //   person.x will not work (Because x is the loop variable).
  console.log(lake[x])          // Display the Text
}

// Using Object.values()
// Object.values() creates an array from the property values:
// Create an Array
const myArray = Object.values(lake)
console.log(myArray)

// using Object.entries()
// Object.values() creates an array from the property values:

// using an already existing object mySchool:

const myArray1 = Object.values(mySchool)      // create an Array
console.log(myArray1)
// Stringify the Array
let myString = myArray1.toString();
console.log(myString)

// Object.entries() makes it simple to use objects in loops:

const transportMeans = {air:40, water:10, road:20, rail:4};
for (let [transport, value] of Object.entries(transportMeans)) {
    console.log("the transport means is " + transport + " and its cost is $" + value + ".")
}
console.log(transportMeans)

// Using JSON.stringify()
// JavaScript objects can be converted to a string with JSON method JSON.stringify().
// JSON.stringify() is included in JavaScript and supported in all browsers.

// create an object, then check what type of data it is, 
// then stringify using JSON.stringify() to check out what data it is

const food = {
    matooke : "most loved",
        irish : "loved", 
    potatoes : "good"
}
console.log(typeof food)
console.log(food)

let p = JSON.stringify(food)
console.log(typeof p)
console.log(p)

// create an object constructor then call it
// Child is called an object constructor followed by parameters name, age, etc.
function Child(name, age, height, school, meal) {
    this.myNameIs = name      // note: the attributes of an object start with this., e.g. myNameIs, etc.
    this.myage = age
    this.myheight = height
    this.myschool = school
    this.preferedMeal = meal
}
const male = new Child ("Mishael", 12, "6 inches", "sweet home", "rice & chicken")
console.log(male)     // in this case male has become an object
console.log(male.myage)
console.log(male.preferedMeal)

const male1 = new Child ("Elijah", 10, "2 ft", "BASS", "posho")
console.log(male1)
console.log(male1.preferedMeal)

function People (name, country, colour, language) {
    this.myName = name
    this.myCountry = country
    this.myColour = colour
    this.myLanguage = language
    this.continent = "Africa"    // the attribute continent is called a default parameter
}
const person1 = new People ("Ritah", "Uganda", "black", "Luganda")
const person2 = new People ("Joy", "Kenya", "white", "Chinese")
console.log(person1)
console.log(person2)
// two object constructors having 2 default parameters

function President (origin, neighbour) {
    this.myOrigin = origin
    this.neighbouringCountry = neighbour
    this.myCharacter = "fighter"
    this.myPreferrence = "win"
}
const president1 = new President ("America", "South America")
const president2 = new President ("Uganda", "Kenya")
const president3 = new President ("S. Sudan", "Ethiopia")

console.log(president1)
console.log("They have a " + president2.myCharacter + " background.")

president1.myPreferrence = "Peace making"      // possible to change the value of a default attribute
console.log(president1.myPreferrence)       
// prints peace making as the reassigned myPreference to pesident1
//  while other attributes remain as before

console.log(president1.myPreferrence + " is his way away from " 
    + president1.myCharacter + " " + president1.myOrigin + ".")

console.log(president3)      // prints the initial assigned attributes

//  create an object constructor and add a new property to it

function Places (village, distance) {
    this.villageName = village
    this.distance = distance
}
const workPlace = new Places ("kawempe", "10 km")
console.log(workPlace)

Places.prototype.allowedDistance = "20 km"
const trial = new Places ("van", "try")
console.log(trial.allowedDistance)
// lazy loading happens at this point
console.log(trial)

function FruitTrees (type, height) {
    this.type1 = type
    this.height1 = height
    this.location = "garden"
    this.fruitSummary = function () {
        return "The " + type + " tree " + "is " + height + " high." 
    }
}
const seeFruits = new FruitTrees ("mango", "3 m")
console.log(seeFruits.fruitSummary())

// creating an object constructor function that has 
function Animal (grass, leaves, kraal) {
    this.food = grass
    this.nextNeed = leaves
    this.stay = kraal
    this.NameofAnimal = function () {
        return "the animal "+ this.food + " prefers " + this.nextNeed
        // picks the properties not the values
    }
}
const nameOfTheAnimal = new Animal ("cow", "foods", "home")
console.log(nameOfTheAnimal.NameofAnimal())