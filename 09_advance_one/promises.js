const promiseOne  = new Promise(function(resolve , reject){
    // Do an async task
    // DB calls,  cryptography , network
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()
    },1000)
})
promiseOne.then(function(){
    console.log("Promise consume");

})

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 resolved");
})

const promiseThree = new  Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "chai", email: "chai@example.com" })
    },2000)
})

promiseThree.then(function(user){
    console.log(user);
})

const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false
        if (!error){
            resolve({usernamee: "hitesh", password: "123"})
        } else {
            reject('ERROR: Something went wrong')
        }

    },1000)
})

promiseFour.then((user) => {
  console.log(user);
  return user.username
}).then((username)=>{
    console.log(username);;
}).catch(function(error) {
    console.log(error);
}).finally(()=> console.log("The promise is either resolved or rejected"))

async function consumePromiseFive(){
    try {
        const response = await PromiseFive
        console.log(response);
    } catch(error){
        console.log(error);
    }
}
consumePromiseFive()

// async function getAllUsers(){
//   try{ const response = await fetch('http://isonplaceholder.typicode.com/user')

//     const data = await response.json()
//     console.log(data);
//   }  catch (error){
//     console.log("E",error);
//   }
// }

// getAllUsers()

fetch('https://jsonplaceholder.typicode.cpm/users')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => {
   console.log(error)

})