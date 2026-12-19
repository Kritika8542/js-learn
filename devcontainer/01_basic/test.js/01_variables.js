const accountId = 1810
var accountEmail = "kritika@example.com"
let accountPassword = "ka@1234"
accountCity = "New York"

//accountId = 1811// Not alowed because accountId is a constant variable

accountEmail = "sachin@example.com"
accountPassword = "sa@1234"
accountCity = "Los Angeles"

console.log(accountId)
/*Prefer not use var because of functional scope*/

console.table([accountId, accountEmail, accountPassword, accountCity])


