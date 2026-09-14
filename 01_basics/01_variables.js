const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

/* 
prefer not to use var keyword because of issue in block basically in scope   */

//accountId = 2 // not allowed

console.log(accountId);

accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "bengaluru"


console.table([accountId , accountEmail , accountPassword , accountCity, accountState])
