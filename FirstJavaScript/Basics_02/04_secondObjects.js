// const redditUser = new Object() // this is singleton object 
const redditUser = {} // non singleton object
// console.log(redditUser);

redditUser.id = "101ABC"
redditUser.name = "Sammy"
redditUser.isLoggedIn = false
// console.log(redditUser);
redditUser.id = "1024GHD" 
// console.log(redditUser);


const regularUser = {
email : "sammy581@gmail.com",
fullName : {
    userFullName : {
        firstUserFullName : "Sammy",
        secondUserFullName : "Rizwan"
    }
}
}
// console.log(regularUser.fullName); // accessing the nested object in an object

// console.log(regularUser.fullName.userFullName.firstUserFullName); // three levels of nesting in accessing objects 

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

// ***********First method :- using assign() to add two objects************* 


// const obj3 = {obj1 , obj2} //nested objects problem and key value
// const obj4 = Object.assign(obj1, obj2) // all the keys and values one after another
const obj5 = Object.assign({}, obj1, obj2) //gives the same output as above but this gives the exact value also it's your choice whether to give {} or not, because by this we say that all the values will surely combine and we will get this result guaranteed.

// in assign() the {} is used to gurantee that {} is target and rest are source and if we don't give this all the values are moving to obj1 in this case
const obj6 = Object.assign(obj1, obj2)
// console.log(`This is object 5: ${obj5}`); // this is wrong
// console.log(`This is object 5: ${JSON.stringify(obj5)})`); // we have to use JSON.stringify to print it this way
// console.log(obj2);
// console.log(obj5 === obj1)
// console.log(obj1); // this is because we skipped the {} in assign() so the new empty object is not the only one to be stored with those value
// console.log(obj6);
// console.log(obj2); // this will not have those values

// ****************Second method:- using spread operator**********************

const obj7 = {...obj1, ...obj2} //spread operator breaks the object and the combines them. Mostly used
// console.log(obj7);


// **************Database Value********************
// will mostly have array values
//Example:-

const users = [
    {
        id : 1,
        email : "vivek581@gmail.com"
    },
    {
        id : 2,
        email : "vivekhello@gmail.com"
    },
    {

    }
]

// console.log(users[1].email);
// console.log(redditUser);

//Keys and Values:- 

// console.log(Object.keys(redditUser)); // using the Object.keys(object_name) we get the output value as array and what is happening behind the scene is that we are putting all the object keys in an Array. 
// console.log(Object.values(redditUser)); // this put all the object values in an Array

// console.log(Object.entries(redditUser)); // With this all the key values of an objects are converted in array and sub arrays

//If we loop through an object to find or access some values so many time we may not get that value or it is not existing so in that case we may crash: 

console.log(redditUser.hasOwnProperty('isLoggedIn'))