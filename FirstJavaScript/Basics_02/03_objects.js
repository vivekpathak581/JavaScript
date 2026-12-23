// ********************Objects in JS***********************************
// Many ways to declare an object:
// 1. Object Literals

//for using symbols
const mySymbol = Symbol("key1")

const JsUser = {
    name : "Vivek",
    age : 20,
    location : "Mumbai",
    "full Name" : "Vivek Pathak",
    // "fullName" : "Vivek Pathak", // if written this way it can be accessed through .
    // mySymbol : "myKey1",  // datatype of mySymbol is not symbol, when the entire object is console.log() this way the symbol is stored as string key value pair
    [mySymbol] : "$",
    email : "vivekpathak5827@gmail.com",
    isLoggedIn : false,
    lastLogInDays : ["Saturday", "Sunday"]
}
// console.log(JsUser);
// console.log(JsUser.email);
// console.log(JsUser["email"]); // in this method we have to specify the string value as using ""

// console.log(JsUser["full Name"]); //mostly we use values to be accessed through . but sometimes the [] approach is recommended and should be used
// console.log(JsUser.fullName); // if fullName is written this way it can be accessed by object_name. 

// console.log(JsUser.mySymbol);  // datatype of mySymbol is not symbol
// console.log(typeof JsUser.mySymbol); //string datatype but we want symbol
// console.log(JsUser[mySymbol]);
// console.log(JsUser);

// If we need to change the value of a key=>
    JsUser.email = "vivek581@gmail.com"
// Object.freeze(JsUser) // This method freezes the object so no values can be further changed in the object 
JsUser.email = "frustratedbanda5833@gmail.com"
// console.log(JsUser);


// *************Functions*****************
JsUser.greetings = function(){
    console.log("Hello JS User")
    // return "How are you? "; // if return is used the undefined is removed
}

JsUser.greetingsTwo = function(){
    console.log(`Hello JS User, ${this.name}`)
}

//console.log(JsUser.greetings); // gives output as undefined and funtion anonymous
console.log(JsUser.greetings()); // also it will contain undefined as function here is not returning anything, but the function needs to return something as standards

console.log(JsUser.greetingsTwo());



// 2. Object Constructor
// using Object() 
// whenever the object is created through a constructor it is Singleton object i.e. only one of it's kind
// also using object.create()