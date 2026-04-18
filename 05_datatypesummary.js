//Primitive data types
// 7 types : String, Number, Boolean, Null, Undefined, Symbol, BigInt


const score = 100;
const scoreValue = 100.3;
const isLoggedIn = false;
const outsideTemp = null;
let userEmail;
const id = Symbol('1234');
const anotherId = Symbol('1234');

console.log(id === anotherId); // false, because each Symbol is unique

const bigNumber = 9007199254740991n; // BigInt literal



// Reference (non-primitive) data types
// Objects, Arrays, Functions

const heros =["Superman", "Batman","dogs"];
const myObj = {
    name: "John",
    age: 30,
    isAdmin: true
}
const myFunction = function() {
    console.log("Hello World");
}

console.log(typeof heros); // Output: "number"
console.log(typeof bigNumber); // Output: "bigint"

console.log(typeof myFunction); // Output: "function"


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++


//Stack (Primitive) this is a out of copy,   
//  Heap (non-primitive) this a out of reference

let myYouTubeChannel = "Anup.com";


let anotherChannel = myYouTubeChannel; // anotherChannel gets a copy of the value of myYouTubeChannel
anothername = "chaiaurecode"
console.log(myYouTubeChannel); // Output: "Anup.com"
console.log(anothername); // Output: "chaiaurecode"


let userOne = {
    email: "userone@example.com",
    upi: "userone@upi"
}

let userTwo = userOne; // userTwo gets a reference to the same object in memory as userOne


userTwo.email ="userTwo@example.com"

console.log(userOne.email); // Output: "userTwo@example.com"
console.log(userTwo.email); // Output: "userTwo@example.com"
