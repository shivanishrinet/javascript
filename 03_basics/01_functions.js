function sayMyName(){console.log("h")
console.log("i")
console.log("t")
console.log("e")
console.log("s")
console.log("h")
}

/*//sayMyName()
function addTwoNumbers(number1 , number2){
    console.log(number1 + number2);
}*/
function addTwoNumbers(number1 , number2){
    //let result = number1 + number2
  //  return result
  return number1 + number2

    console.log("hitesh");
}

const result = addTwoNumbers(3,"4")


console.log("Result :" ,result);

function loginUserMessage(username = "sam"){
    if(username === undefined){
        console.log("please enter a user name");
        return
    }
    return `${username}just logged in`
}
console.log(loginUserMessage("hitesh"))
//console.log(logiinUserMessage()) no argument => undefined






function calculateCartPrice(val1 , val2 , ...num1){
    return num1
}
console.log(calculateCartPrice(200,400,500,2000))


const user = {
    username : "hitesh" , 
    price: 199

}
function handleObject(anyobject){
console.log(`Username is ${anyobject} and price is ${user}`);
}