let myDate = new Date(); //create an   object and its an instance of that object
//console.log(myDate);
//console.log(myDate.toString()); //Sun Dec 20 2026 17:29:51 GMT+0530 (India Standard Time)
//console.log(myDate.toDateString());// Sun Dec 20 2026
//console.log(myDate.toLocaleDateString()); // 12/20/2026
//console.log(myDate.toISOString()); //2026-12-20T12:01:48.130Z
//console.log(myDate.toLocaleString());// 12/20/2026, 5:32:40 PM

//console.log (typeof myDate);// object


//declare new date

//let myCreatedDate = new Date(1997,9,18,10,57)
//let myCreatedDate = new Date("2023-01-10 ")//yyyy:mm:date
let myCreatedDate = new Date("01-14-2023 ") // mm:date:yyyy
//console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()
//console.log(myTimeStamp);
//console.log(myCreatedDate.getTime());
//console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate.getFullYear());
console.log(newDate.getDay());

newDate.toLocaleDateString('default', {weekday : "long"});





