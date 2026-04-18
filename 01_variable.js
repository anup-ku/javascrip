const account_Id = 144222
let accountEmail="anup"
var accountPassword="12345"
accountCity="Bangalore"
let  accountState;

//accountId =2//  not allowed

accountEmail = "ram"
accountPassword="3947939"
accountCity="Mumbai"

console.log(account_Id);

/*
Prefer not to use var because of issue in block
scope and function scop.

*/

console.table([account_Id,accountEmail,accountPassword,accountCity,accountState]);