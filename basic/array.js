const myArr = [0,1,2,3,4,5]
// diff types of data can be present in array
const myArr1 = [0,1,2,4,true,"kunal"]

// shallow copy -> share the same refernces
// deep copy -> do not share the same references

// copy-array operation create shallow copy

// Array Methods

myArr.push(6)
myArr.push(7)
console.log(myArr);

myArr.pop()
console.log(myArr);

// to add element in start
myArr.unshift(8)
console.log(myArr);

// to remove from start
myArr.shift(8)
console.log(myArr);


// to merge two array use concat
const all = myArr.concat(myArr1)
console.log(myArr);
console.log(all);

