//First class Function
function sayHello() {
    console.log("Hello!");
}

function executeFunction(callback) {
    callback();
}

executeFunction(sayHello);

// 
let useRandom = true;
let getNumber;
if (useRandom) {
    getNumber = randomNum;
} else {
    getNumber = specificNum;
}
function addTwoNums(a, b) {
    return a + b;
}

function randomNum() {
    return Math.floor(Math.random() * 10) + 1;
}

function specificNum() {
    return 42;
}