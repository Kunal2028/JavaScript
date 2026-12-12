function add(num1,num2){
     console.log(num1+num2);
}

function login(user){
    return `${user} logged in`
}

add(3,4)
add(3,"4")
add("3",4)
console.log(login("kunal"))
console.log(login( ))

function calculate(...num){
    return num
}

console.log(calculate(100,200,300,400)) // [100,200,300,400]