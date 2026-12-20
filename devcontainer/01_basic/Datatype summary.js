//Primitive datatypes

// Number, String, Boolean, Null, Undefined, Symbol, BigInt

const score = 100; // Number
const scorevalue = 100.5; // Number

const name = "John"; // String

const isLoggedIn = true; // Boolean
const isLoggedOut = false; // Boolean

const outsideTemp = null; // Null

let userEmail; // Undefined

const id = Symbol("123"); // Symbol

const bigNumber = 1234567890123456789012345678901234567890n; // BigInt

//Non primitive datatypes

//Non primitive datatypes are also known as reference types.
//Non primitive datatypes have function as there dataype.


// Object, Array, Function

const myArray = []; // Array
const myObject = {}; // Object
const myFunction = function() {}; // Function



// ++++++++++++++++++++++++++++++++++++++++

// Stack (Primitive), heap (Non Primitive)

let myResume = "Kritika"
let anotherResume = myResume
anotherResume = "sachin"

//console.log(myResume);
//console.log(anotherResume);

let userOne = { 
    userEmail : "user@gmail.com",
    upiId : "user@ybl"
}
let userTwo = userOne
userTwo.email ="ka@gmail.com"
console.log (userOne.email);
console.log (userTwo.email);



