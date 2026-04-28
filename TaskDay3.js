// Level 1 – Functions Basics

// Task 1: Prints formatted student details using parameters
function studentForm(name, age, course) {
    console.log(`Name: ${name}\nAge: ${age}\nCourse: ${course}`);
}
studentForm("Naveen", 22, "MERN");

// Task 2: Performs multiple math operations within one function
function calc(a, b) {
    console.log("Addition:", a + b);
    console.log("Subtraction:", a - b);
    console.log("Multiplication:", a * b);
}
calc(10, 5);

// Task 3: Demonstrates reusability by calling the same function with different data
function greet(user) {
    console.log(`Hello ${user}`);
}
greet("Kamal");
greet("Praveen");
greet("Sai");



// Level 2 – Return & Scope

// Task 4: Uses 'return' to send the result back to the caller instead of just printing
function square(num) {
    return num * num;
}
console.log(square(5)); 

// Task 5: Demonstrates that 'let' variables inside functions cannot be accessed outside
function checkScope() {
    let secret = "javascript";
}
// console.log(secret);
// Observation: ReferenceError occurs because 'secret' is local to the function.
// Why: 'secret' is function-scoped. It only exists inside the function.



// Level 3 – Spread / Rest

// Task 6: Uses the spread operator (...) to unpack and combine two arrays into one
let boys = ["car", "bike"];
let girls = ["doll", "teddy"];
let combined = [...boys, ...girls];
console.log(combined);

// Task 7: Uses rest parameters (...) to accept any number of arguments as an array
function sumAll(...nums) {
    let total = 0; // Initialize a starting value
    
    for (let n of nums) {
        total += n; 
    }
    
    return total;
}
console.log(sumAll(10, 20, 30, 40));



// Level 4 – Destructuring

// Task 8: Extracts values from an array into individual variables in one line
let colors = ["red", "green", "blue"];
let [c1, c2, c3] = colors;
console.log(c1, c2, c3);

// Task 9: Extracts specific properties from an object using their keys
let emp = { name: "Naveen", role: "Developer", salary: "5LPA" };
let { name, role } = emp;
console.log(name, role);



// Level 5 – Real-Time Logic

// Task 10: Offer Generator Function
function* offerGenerator() {
    yield "10% cashback";
    yield "20% cashback";
    yield "50% cashback";
    yield "Try again";
    return "No more offers";
}

const getOffer = offerGenerator();

console.log(getOffer.next().value); 
console.log(getOffer.next().value);
console.log(getOffer.next().value);
console.log(getOffer.next().value);
console.log(getOffer.next().value);



// Level 6 – Advanced

// Task 11: Curry Function
function add(a) {
    return function(b) {
        return function(c) {
            console.log(a + b + c);
        };
    };
}

// Calling the curried function
add(10)(20)(30);

// Task 12: Processes a rest array to calculate both sum and mathematical average
function marks(...nums) {
    let total = 0;
    
    for (let n of nums) {
        total += n;
    }
    
    let avg = total / nums.length;
    
    console.log(`Total = ${total}\nAverage = ${avg}`);
}
marks(80, 90, 70, 60);



// Challenge Task

// Task 13: Challenge Task (Employee Registration System)
function register(name, role, ...skills) {
    console.log(`Name: ${name}`); 
    console.log(`Role: ${role}`); 
    
    let skillList = ""; 
    
    for (let s of skills) {
        skillList += s + " "; // Manually builds a string by adding spaces between words
    }
    
    console.log(`Skills: ${skillList}`); 
}

register("Naveen", "Frontend", "HTML", "CSS", "JS", "React");