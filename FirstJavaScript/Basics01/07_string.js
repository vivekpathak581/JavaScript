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
// console.log(newStringOne);
// console.log(newStringOne.trim()); // trim removes the extra spaces between string

// Replace function - Used to replace some thing in the url or links or strings, or entire string
const url ="https://www.github.com/vivek%20pathak581"
// console.log(url.replace('%20', ''));

//console.log(url.includes('vivek'));
// Split is used to split the string on the basis of a parameter
// can be used whith value, limit and only value can also be used
const newStringTwo ="Vivek-Pathak-"
console.log(newStringTwo.split('-'));
