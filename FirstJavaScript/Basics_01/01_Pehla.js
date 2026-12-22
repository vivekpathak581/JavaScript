const accountId=14443333
let accountEmail="user@example.com"
var accountPassword="helloworld"
accountCity="Jaipur"
let accountState

/* 
Avoid or don't use var keyword for declaring variable,
because of var issue in block scope and function.
only use let and const for variable declaration in place of var.
*/

// accountId=2

accountEmail="abc@gmail.com"
accountPassword=12345678
accountCity="Mumbai"

// console.log(accountId);
// console.log(accountEmail);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
