// JS alphabetic
// Math.abs(x)
let a = Math.abs(-3.56)     
console.log(a)
console.log(Math.abs("tree"))
console.log(Math.abs(4-7))

const generalPerson = {
  Name: function() {
    console.log(this.firstName + " " + this.lastName)
  }
}

// Create a person1 Object
const specificPerson = {
  firstName:"Joy",
  lastName: "Linda"
}

// Apply the fulllName method of person to person1:
let fullName = generalPerson.Name.apply(specificPerson)
console.log(fullName)

console.log(5 + null)
console.log("6" + 2)
console.log("6" - 2)    // why is this able to see the Math?
console.log("6" * 3)