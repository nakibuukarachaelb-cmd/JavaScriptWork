// break & continue statements
// break jumps out of loops & switches: discontinues iterations
// example: a loop counting from 0 to < 7 & breaks/ stops on seeing that x = 4.
for (let i = 0; i < 7; i++) {
    if (i == 4) {
        break;
    }
    console.log(i);
}

for (let t = 1; t <= 10; t++) {
    if (t == 5) {
        break;
    }
    console.log("I like swimming")
}

for (let day = 1; day <= 7; day++) {
    if (day == 5) {
        break;
    }
    console.log("The day is Thursday")
}

// continue statememnt: jumps the current iteration in a loop.
// example: a loop counting from 1 to 20 but continues if the current value = 4: 
// this jumps 4, continues at 5 up to the desired end.

for (let p = 1; p < 21; p++) {
    if (p == 4) {
        continue;
    }
    console.log(p)
}

let k = 0
while (k < 7) {
    if (k == 2) {
        k++;
        continue;
    }
    console.log(k);
    k++;
}

// Control flow:
// Control Flow is the order in which statements are executed in a program. 
// By default, JavaScript runs code from top to bottom and left to right. 
// Control flow statements let you change that order, based on conditions, loops or keywords.

// 1. Conditional Control Flow: Conditions let you make decisions using:
// if, if...else, switch, & ternary (? :)

// 2. Loops (Repetition Control Flow): Loops let you run code multiple times using:
// for, while, do...while

// 3. Jump Statements: Jump statements let you change the flow abruptly using:
// break - exits a loop or switch; continue - skips the current loop iteration; return - exits from a function; 
// throw - jumps to error handling

// 4. Function Flow: Functions are callable and reusable code blocks, Functions will run when they are called.

// 5. JavaScript Is Single-Threaded: 
// JavaScript runs on a single thread.
// It can only do one thing at a time.
// Every task has to wait for the previous one to finish.
// This can freeze an application during slow operations (like file requests).