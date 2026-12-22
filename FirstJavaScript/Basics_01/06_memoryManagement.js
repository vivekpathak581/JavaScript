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
// output of both the objects will be same because user 1 and user 2 are both on Stack memory and pointing towards a single block of heap memory (code). So, if any of the object changes the value in that block with their reference it will change the value for both objects ( because of dynamic allocation and management of heap memory) 
console.log(user1);
console.log(user2);

