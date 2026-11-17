// Write a small set of JavaScript utility functions that use arrays, objects, and functions, apply common built-in methods, correctly handle undefined vs null vs "", and demonstrate defensive programming with throw and try/catch.

// Submit one code block containing the starter data, all functions, Part C answers (as comments), and the required test calls with expected outputs.

// 1.
// Question 1
// Starter Data:

// const users = [

//   { id: 101, name: " Ada ", scores: [10, 20, 30] },

//   { id: 102, name: "", scores: [5, 0, 15] },

//   { id: 103, name: null, scores: [7, 14] },

//   { id: 104, /* name missing on purpose */ scores: [3, 3, 3, 3] },

//   { id: 105, name: "Grace", scores: [] }

// ];

// Tasks (implement exactly these 6 items)
const users = [
    { id: 101, name: " Ada ", scores: [10, 20, 30] },
    { id: 102, name: "", scores: [5, 0, 15] },
    { id: 103, name: null, scores: [7, 14] },
    { id: 104, /* name missing on purpose */ scores: [3, 3, 3, 3] },
    { id: 105, name: "Grace", scores: [] }
];
// 1. normalizeName(value) Return "Unknown" if value is null, undefined,
//  or trims to ""; else return value.trim(). Must use trim() and typeof at least once.
function normalizeName(value) {

    
    if (value === null || typeof value === "undefined") {
        return "Unknown";
    }

    
    if (typeof value !== "string") {
        return "Unknown";
    }

    //if it string eventhrough it has no space it will return false right
    if (value.trim() === "") {
        return "Unknown";
    }

    return value.trim();
}
console.log(normalizeName("sakada "));
// 2. averageScore(scores)
// function averageScore(scores){
function averageScore(scores) 

//     if (Array.isArray(scores)){
//         console.log("This is an array.")
//     }
// }
// If not an array: throw new Error("scores must be an array")

// If empty array: return null

// Else return average rounded to 2 decimalsMust use Array.isArray() and Math.round() (or equivalent math rounding).
function averageScore(scores){
    if (!Array.isArray(scores)){
        throw  new Error("score must be an array");
    }
    if (scores.length == 0){
        return null
    }else{
        return 
    }
} 
    
// 3. buildUserSummary(user)

// If not a non-null object: throw new Error("user must be an object")Return { id, name, scoreCount, avg } using the rules:

// name: normalizeName(user.name)

// scoreCount: number of scores; if missing/not array use 0

// avg: averageScore(scores); if missing/not array treat as empty → nullMust use dot and bracket notation at least once each.

// 4. summarizeUsers(userArray)

// If not an array: throw new Error("userArray must be an array")

// Return userArray.map(buildUserSummary)Must use map().

// 5. safeSummarizeUsers(userArray)Use try/catch around summarizeUsers. Return:

// success: { ok: true, data: ... }

// error: { ok: false, error: "<message>" }

// 6. getUserDisplayNameById(userArray, id)

// If userArray not array: throw new Error("userArray must be an array")

// If id not number: throw new Error("id must be a number")

// Use find() to locate user by id; if not found: throw new Error("user not found")

// Return normalizeName(found.name)

// Part C:

// // Part C answers:

// // 1) typeof undefined = ?

// // 2) typeof null = ?

// // 3) Why treat "" differently than null/undefined in normalizeName (conceptually)?

// Required test calls:

// console.log(normalizeName(" Ada "));               // expected:

// console.log(normalizeName("   "));                 // expected:

// console.log(normalizeName(null));                  // expected:

// console.log(averageScore([10, 20, 30]));           // expected:

// console.log(averageScore([]));                     // expected:

// console.log(buildUserSummary(users[0]));           // expected:

// console.log(buildUserSummary(users[3]));           // expected:

// console.log(safeSummarizeUsers(users).ok);         // expected:

// console.log(getUserDisplayNameById(users, 105));   // expected:

// console.log(safeSummarizeUsers("not an array"));   // expected: