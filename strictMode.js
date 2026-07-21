// strict mode, you cannot use a variable before you declare it, i.e,
// undeclared variables are not automatically global.

"use strict";     // ensures all variables used should be declared first

// b = 1    // ensures all variables used should be declared first
// console.log(b)

// create a function & call it
function road (car, tyre) {
    console.log("trying " + car + " and " + tyre)
    d = "tree"
}
road ("transport", "motion")
road (1, 6)
// the above code only runs when the page is not in srict mode