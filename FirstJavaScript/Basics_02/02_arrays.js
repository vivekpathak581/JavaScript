const Marvel_Heros = ["Thor", "Ironman", "CaptainAmerica"]
const DC_Heros = ["Batman", "Superman", "Flash"]
// *************push()***************
// Marvel_Heros.push(DC_Heros) // push method adds the entire array in an array and the array that is pushed gets the index (current_array_index+1)
// console.log(Marvel_Heros);
// console.log(Marvel_Heros[3][2]);


// ***********concat()**********
// const All_Heros = Marvel_Heros.concat(DC_Heros) // unlike push() the concat() adds the entire array elements in the array separately
// console.log(All_Heros);


// **********Spread operator*****************
// Spread operator spreads the arrays element as spreading them separately
const allNewHeros = [...Marvel_Heros, ...DC_Heros]
// console.log(allNewHeros);

// ************Nested Arrays*************
// How to solve nested arrays? => by flat()
const anotherArray = [1, 2, 3, [4, 5, 6] , 7, [6, 7, [4, 5]]]
const real_anotherArray = anotherArray.flat(3)/

// const real_anotherArray = anotherArray.flat(Infinity) // by infinity as a parameter in flat(), the flat() automatically checks the depth till which it needs to separate the arrays value
// infinty should be avoided if you know till which depth the arrays needs to be sorted

// console.log(real_anotherArray);

// console.log(Array.isArray("Vivek")); // isArray tells whether the entered value is Array or not

// console.log(Array.from("Vivek")); // from() converts the String to array separately

console.log(Array.from({name: "vivek"})) //interesting
// console.log(Object.entries(name));

let score1 = 100
let score2 = 200
let score3 = 300
let total_score = Array.of(score1, score2, score3);
// console.log(total_score);


// ************map()*************************
const myNums = [1, 2, 3, 4, 5];

const newNums = myNums.map((num) => { //map () is used to transform an array elements i.e. example given below
    return num * 10;
});

console.log(newNums);