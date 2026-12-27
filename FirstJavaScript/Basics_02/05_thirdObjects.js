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
 