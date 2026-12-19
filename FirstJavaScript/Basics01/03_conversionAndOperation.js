let score = 33
/* 
We need to know the type of value(score), because some times we don't know which type of value is recieved from frontend or form
*/
// const {score} = req.body;
//console.log(typeof score); // OR  console.log(typeof(score));

let num = "33"
//console.log("Type of a number in string type: ", typeof num);
//suppose we have recieved value in String and we need to perform the operations in numbers
let valueInNumber = Number(num)
// console.log("Value of number that is in form of string and later converted in number: ", valueInNumber);

// console.log("Type of a number in string value when it is converted in Number:", typeof valueInNumber);

//suppose the string (data) is like "123abc"
let data="123abc" 
let valueInNumber2 = Number(data)
// console.log("Type of String and Number: ", typeof data);
// console.log("Type of String and Number when it is converted in Number(): ", typeof valueInNumber2); //gives number as output and a total string will have this same
// //but when we check the value of valueInNumber2, it will return NaN and a total string will ahve also NaN
// console.log("Value of string and number in Number form: ", valueInNumber2);

// for null 
let data2=null
let valueInNumber3 = Number(data2)
// console.log("Type of null: ", typeof data2);
// console.log("Type of null when it is converted in Number(): ", typeof valueInNumber3); //gives NaN (not a number) as output
// //but when we check the value of valueInNumber3, it will return 0
// console.log("Value of null in Number form: ", valueInNumber3);

//for undefined
let data3=undefined
let valueInNumber4 = Number(data3)
// console.log("Type of undefined: ", typeof data3);
// console.log("Value of undefined: ", data3);

// console.log("Type of undefined when it is converted in Number(): ", typeof valueInNumber4); //gives number as output
// //but when we check the value of valueInNumber4, it will return NaN
// console.log("Value of undefined in Number form: ", valueInNumber4);

//for boolean values
let data4 = true
let valueInNumber5 = Number(data4)
// console.log("Type of boolean: ", typeof data4);
// console.log("Type of boolean when it is converted in Number", typeof valueInNumber5); //gives number as output
// //but when we check the value of valueInNumber5, it will return 1
// console.log("Value of boolean: ", valueInNumber5);


/*
*********************************Operations*******************************
*/

let value = 3
let negvalue = -value 
// console.log(negvalue);
// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(11/2);
// console.log(11%2);
let str1= "Hello"
let str2= " Vivek"
// console.log(str1 + str2);
//* ***Avoid these types of approaches, beacause it reduces code readability: *** */
// console.log("1"+2);
// console.log(1+"2");
// console.log("1"+2+2);
// console.log(1+2+"2");

// let num1, num2, num3
// num1=num2=num3=4*5
// console.table([num1, num2, num3])

let gameCounter=100
// gameCounter++
// console.log(gameCounter);

/*
************Postfix and Prefix*****************
*/

let x = 3;
const y = x++;

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"
