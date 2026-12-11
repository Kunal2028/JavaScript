// two types of memory
// stack and heap
// Stack is used in Primitive -> in stack we get copy 
// Heap is used in Non-Primitive -> in heap we get reference

let temp1 = "hello"
let temp2 = temp1 // it will create copy

console.log(temp1); // hello
console.log(temp2); // hello

temp2 = "world"

console.log(temp1); // hello
console.log(temp2); // world

let userOne = {               // userOne and userTwo will present in stack memeory
    email: "user@gmail.com",  // since it is reffering to object which is non primitive
    upi: "user@ybl"           // hence they are reffering heap memory
}                             // so both userOne and userTwo will refer to same location

let userTwo = userOne

console.log(userOne.email)  // user@gmail.com
console.log(userTwo.email)  // user@gmail.com

userTwo.email = "kunal@gmail.com"

console.log(userOne.email)  // kunal@gmail.com
console.log(userTwo.email)  // kunal@gmail.com