// Arrays

const myArray = [1,2,3,4,5,6,7]
// console.log(myArray[2]);
// console.log(myArray);

const myHeros = ["shaktimaan", "helloworld"]
// when a copy is created in JS of an array it uses the shallow copies
const myArray2 = [5, 6, 7, 8]
// console.log(myArray2[2]);

//Array methods

myArray.push(9) //pushing a value in the array by push( ) function 
myArray.push(10)
myArray.push(11)
myArray.push(12)
myArray.push(13)
// console.log(myArray)
myArray.pop()
// console.log(myArray);

myArray.unshift(0) // adds the value at the staring of the array
// console.log(myArray);

myArray.shift()
//console.log(myArray);

// console.log(myArray.includes(9))
// console.log(myArray.indexOf(3))

// .join() adds all the element of an array in String
// const myArr = myArray.join()
const myArr = myArray
// console.log(myArray);
// console.log(newArr)

//**********Slice and Splice************* 
console.log("A: ", myArr);
const myn1 = myArr.slice(1, 3) //By slice method we don't change anything in the Array, Slice command returns the starting and ending point index values that is provided with the method's function brackets, the ending point index is not included in the output
console.log(myn1);
console.log("B: ", myArr);

const myn2 = myArr.splice(1, 3) //In splice command the ending index is included and unlike slice, the splice cuts the part of the array i.e. from the starting and ending point of the Arrays and displays the full array from starting to ending index, also if you check the orignal array that part of the array is removed from the array
console.log("c", myArr); // splice manipulates the original array
console.log(myn2)