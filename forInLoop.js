// for...in loop   the meaning here is looking at index of each item in the array
const v = ["apple", "egg", "ice", "onion", "union"]
for (let w in v) {
    console.log(w)
}

// for...of loop   looks listing individual items in the array
for (let w of v) {
    console.log(w)
}

let addText = ""
for (let r in v) {
    addText += v[r] + ", "
}
console.log(addText)

// object with keys & values
const school = {
    name: "Grace Junior",
    location: "Kampala",
    motto: "Love & Work"
}
let content = {}     // create an empty object to receive items of school
for (let c in school) {
    content[c] = school[c]
    // console.log(c)      // prints the keys of the object
    console.log(school[c])
}
console.log(content)
console.log(school)
console.log(school.location)
console.log(school["motto"])
console.log(school["name"])

