const name = "Vivek"
const repoCount = 7

// console.log(name + " " + repoCount + " Value");    //we should not use this syntax as it is outdated

// we should use String Interpolation 

// One of the advantages of String InterPolation is that we can use functions and methods on the way
// console.log(`Hello my name is ${name.toLocaleUpperCase()} and my repo count is ${repoCount}`);

const discordName= new String('LaterVivek');
// console.log(discordName[5]);
// console.log(discordName.__proto__);

// console.log(discordName.length);
// console.log(discordName.toUpperCase());

// console.log(discordName.charAt(5));
// console.log(discordName.indexOf('v'));

const newString = discordName.substring(0,4); // in substring function the start and end should be provided and same for slice i.e. (start, end)
// console.log(newString);
//unlike substring in slice the indexing can be negative  
const anotherString = discordName.slice(-10, 4)
// console.log(anotherString);

const newStringOne ="      Vivek           "
console.log(newStringOne);
console.log(newStringOne.trim()); // trim removes the extra spaces between string
