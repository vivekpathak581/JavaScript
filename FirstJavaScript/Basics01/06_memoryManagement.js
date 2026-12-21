// Stack memory is used when we use Primitive datatype
// Heap memory is used when we use Non Primitive data types(Reference)

let myYoutubeName = "vivekplayz.com"
let anotherName = myYoutubeName
// console.log(anotherName);

anotherName = 'VivekKodes'

// console.log(anotherName)

let user1={
    email: 'vivekpathak5827@gmail.com',
    upi: "vivekpathak@hdfcbank"
}

let user2=user1

user2.email= "vivek581@gmail.com"

console.log(user1);
console.log(user2);

