const accountId = 144553
let accountEmail = "fatimasheikh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed


accountEmail ="hc@bc.com"
accountPassword = "8765"
accountCity = "Sagar"

console.log(accountId);

/*
Prefer not to use var 
because of issue in block scope and functional scope
*/

console.table([ accountId, accountEmail, accountPassword, accountCity, accountState])
