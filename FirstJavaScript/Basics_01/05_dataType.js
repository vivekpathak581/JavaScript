// ************************Primitive DataType************************

// There are 7 types of Primitive DataType: 
// String, Number, Boolean, null. undefined, symbol, BigInt

// Java Script is Dynamic or Static type language? :- Dynamically Typed

const score = 100
const scoreValue = 100.3
const isLoggedIn = false
const outSideTemperature = null
let userEmail;
// console.table([score, scoreValue, isLoggedIn, outSideTemperature, userEmail]);


const id = Symbol('123')
const anotherId = Symbol('123');
// console.log(id===anotherId)

// for bigInt
const bigNumber = 2333336666688888888n
// console.log(typeof bigNumber);

// console.table([id, anotherId]);
//**************Non primitive (reference)*************** 

// Array, objects, Functions

const heros = ["shaktimaan", "naagraj", "flyingjatt"]
let myObj = {
    name: "vivek",
    age: 20,
}

const myFunction = function(){
    console.log("Hello World");
    }

    console.log(typeof myFunction);
    console.log(typeof myObj)