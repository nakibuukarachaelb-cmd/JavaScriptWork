// Arrow Functions allow a shorter syntax for function expressions.
// You can skip the function keyword, the return keyword, and the curly brackets:

const join = (fname, lname) => console.log("my name is " + fname + " " + lname)
join("rachael", "nakibuuka")

const help = (hand) => console.log("Not all foreign " + hand + " is free")
help("aid")

const make = (fill) => console.log("Trees together form a " + fill)
make("forest")

const greet = () => console.log("good morning everyone")
greet()

const treat = (illness1, illness2, illness3) => console.log("see a general doctor for " + illness1 +
     "," + 
    " an orthopedic doctor for " + illness2 + ", and " 
    + "a physiotherapist for " + illness3)
treat("headache", "bone pain", "muscle pain")

const countries = (c1, c2, c3, c4) => console.log("there are several countries in Africa, including: " 
    + c1 +", " + c2 + ", " + c3 + ", " + "& " + c4)
countries("Uganda", "Kenya", "Tanzania" )
countries("Rwanda")
countries("Ethiopia", " " , "S. Sudan", "DRC", "Any other")

const check = () => console.log("arrow functions enable working with empty parameters and arguments")
check()
check("checking")

const meaning = () => console.log("working with an empty parameter doesn't see arguments after it") 
meaning("true")      // will not see the argument true

// function expressions
const add = (a, b, c) => console.log(2*a + b + 3*c)
add(1, 3, 4)

const walking = (vessel, like) => console.log("transportation can be of several " + vessel + " types like" + like)
walking("car", "road")

// hoisting is when you call a function before you define it

chat ("rose", "cathy", "mary") 

function chat(person1, person2, person3) {
    console.log("it is good to talk to " + person1 + ", " + person2 + ", " + person3)
    console.log(person3, person2, " are all girls' names")
}

smile ("joy", "peace")

function smile(comp1, comp2){
    console.log("components of " + comp1 + " & " + comp2 + " form life")
}

const living = country => console.log("my homeland is " + country)
living("Uganda")
living("the pearl of Africa")

const stay = location => console.log("i live at " + location + "city")
stay("Kampala")