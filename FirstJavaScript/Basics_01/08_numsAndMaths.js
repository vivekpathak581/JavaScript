const num = 300 
// console.log(num);

const balance = new Number(num)
// console.log(balance);

// console.log(balance.toString());

// console.log(typeof(balance.toString()));
// console.log(balance.toFixed(2))
const otherNumber = 3544.5677
// console.log(otherNumber.toPrecision(3));

const numberTwo = 500000
//console.log(numberTwo.toLocaleString('en-in')); //'en-in' is for Indian number system and without it it will follow American standards

// console.log(NUMBER.MAX_SAFE_INTEGER); //this method is only used for console

// console.log(Math);
// console.log(Math.abs(-85)); //abs converts the negative values in positive

// console.log(Math.round(5.678)); // round function in Math gives the round off values of a decimal value
// console.log(Math.ceil(5.1)); // It takes the upper value which converts the value to the next number if it is in Decimal

// console.log(Math.floor(4.9)); //unlike ceil it gives the lowest value not the next value if in decimal

// console.log(Math.random());//values between 0 and 1 by default
// console.log(Math.min(3, 4, 5, 9));
// console.log(Math.max(3, 4, 5, 9));

// console.log(Math.random() * 10 + 1);
// console.log((Math.random() * 10) + 1);

console.log(Math.ceil(Math.random()));
const min = 10
const max =20
console.log(Math.floor(Math.random() * (max - min + 1)) + min ); 
