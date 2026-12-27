const course = {
    courseName : "JS in Hindi",
    price : "Free",
    courseInstructor : "Hitesh"
}

//console.log(course.courseInstructor);

// Destructuring objects
// Instead of this we can use this syntax: 
const{courseInstructor: instr, price: pr} = course //by using courseInstructor: instr this helps write instr to use courseInstructor
// console.log(instr);
// console.log(pr);

// This is react js concept :-
// const navbar = ({company}) => {

// }
// navbar(company = "vivek")

// *************API's Concept*********************
// apna kaam dusre ke sar pe daal dena hi API hai

// APIs value in JSON:
// {
//     "name" : "Vivek",
//     "courseName" : "Js in Hindi",
//     "price" : "2000"
// }


//Sample API
 /*
{"results":[{"gender":"female","name":{"title":"Ms","first":"Eusébia","last":"Freitas"},"location":{"street":{"number":4145,"name":"Rua Dezesseis de Maio"},"city":"Rio Verde","state":"Piauí","country":"Brazil","postcode":32727,"coordinates":{"latitude":"-73.2913","longitude":"98.8301"},"timezone":{"offset":"+7:00","description":"Bangkok, Hanoi, Jakarta"}},"email":"eusebia.freitas@example.com","login":{"uuid":"57ac64ba-4bda-4685-94a4-b5b4bf7d2acf","username":"crazyostrich436","password":"omega1","salt":"RYOzIuKr","md5":"c9fba23d3de2bfad253973394f5c3ec8","sha1":"0307b450aaef199c7d07a90a972f3f6faf70d83d","sha256":"a36f795329da97c0bef811e05e84cd7d90429aa86ed9776fef1eb5675aea8a80"},"dob":{"date":"1985-11-23T19:19:54.832Z","age":41},"registered":{"date":"2008-02-19T05:56:41.987Z","age":18},"phone":"(94) 8167-9863","cell":"(82) 1992-5461","id":{"name":"CPF","value":"742.717.500-42"},"picture":{"large":"https://randomuser.me/api/portraits/women/72.jpg","medium":"https://randomuser.me/api/portraits/med/women/72.jpg","thumbnail":"https://randomuser.me/api/portraits/thumb/women/72.jpg"},"nat":"BR"}],"info":{"seed":"d10d3a2890bcae1e","results":1,"page":1,"version":"1.4"}}
 */ 