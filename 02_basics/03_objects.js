// singleton 

// object  literals

const mySym =  Symbol("key1")
const JsUser = {
    name  : "Hitesh" ,
    "full name" : "Hitesh choudhary" ,
    age  : 18 ,
    [mySym] : "mykey1",
    location:  "Jaipur" ,
    email : "hiitesh@google.com" ,
    isLoggedIn : false ,
    lastLoginDays : ["Monday" , "Saturday"] 


}
console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])
console.log(JsUser[mySym])
JsUser.email = "hitesh@chatgpt.com"
//Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
console.log(JsUser);

JsUser.greeting =  function(){
    console.log("hello JS user")

}

JsUser.greetingTwo =  function(){
    console.log(`Hello JS user, ${name}`);
}

console.log(JsUser.greeting());

