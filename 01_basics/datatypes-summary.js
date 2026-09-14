// primitive


// 7 types : String,, Number  , Boolean , null , Undefined ,  Symbol , BigInt

const score = 100
const score_ = false
const scoreValue = 100.3
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

//const bigNumber = 23467897554567n

console.log(id === anotherId);


// Reference (Non primitive)


// Arrays , objects , Functions

const heros =  ["shaktiman" , "naagraj" , "doga"]
let myObj ={
    name : "hitesh",
    age : 22
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof bigNumber);
console.log(typeof myFunction);

console.log(typeof heros);





//++++++++++++Memory+++++++++++++

// stack memory , heap memory  

// stack (primitive) , Heap(Non-primitive)

let myYoutubename = "hiteshchoudharydotcom"

let anothername =  myYoutubename
anothername  = "chaiaurcode"

console.log(myYoutubename);
console.log(anothername);


let userOne = {
    email : "user@ggl.com" ,
    upi : "user@ybl"
}

let userTwo = userOne

userTwo.email = "hitesh@google.com"

console.log(userOne);
console.log(userOne.email);
console.log(userTwo.email);




