// Scope 
// var -> function ,  let -> block , const -> block

if (true){
    let a = 10
    const b = 20
    var c = 30
}

// console.log(a)  give error
// console.log(b)  give error
// console.log(c)  print 30

function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username) // print hitesh
    }
    console.log(website) // but this will give error  
}

one()