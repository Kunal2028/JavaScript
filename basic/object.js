const user = {
    name : "Kunal",
    email : "kunal@gmail.com"
}

console.log(user.name);
console.log(user["name"]);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

const obj3 = {...obj1,...obj2}
console.log(obj3)

// object destructuring
const course = {
    name : "javascript",
    price : "999",
    instructor : "hitesh"
}

const {instructor} = course
console.log(instructor)