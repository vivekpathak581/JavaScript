// Dates

let myDate = new Date()
// console.log(myDate.toDateString());
// console.log(myDate.toString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

let myCreatedDate =new Date(2026, 11, 11)
// console.log(myCreatedDate.toString());
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp) // will return the value in millisecond
// console.log(myCreatedDate.getTime()); //value in millisecond


// To convert in Seconds
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
// console.log(newDate); // we get Date from this and external functions can be used with it
// console.log(newDate.getMonth() + 1); // we get the month number
// console.log(newDate.getDay()); // we get the day number

// console.log(`${newDate} is the date for the current day`);

console.log(newDate.toLocaleString('en-IN', {
    weekday : "long",
    month : "long"
}));

