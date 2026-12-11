// Primitive

// 7 types : String , Number , Boolean , null , undefined , Symbol, BigInt

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId)

// Reference (Non primitive)

// Array, Objects, Functions

//Array
const heros = ["shaktiman","naagraj","doga"]

//Objects
let myobj = {
    name:"hitesh",
    age:20,
}


//function
const myfunction = function(){
     console.log("this is my function");
}

