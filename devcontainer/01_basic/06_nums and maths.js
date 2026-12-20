const score = 400
console.log(score);

const accountBalance = new Number(100)
console.log(accountBalance);

console.log(accountBalance.toString().length);

console.log(accountBalance.toFixed(2)); // After decimalvalue 

const otherNumber = 23.98
//console.log(otherNumber.toFixed(1));

//console.log(otherNumber.toPrecision(4));// priority is given to number before the decimal

const hundreds = 1000000
//console.log(hundreds.toLocaleString()); //converted based on US systems
//console.log(hundreds.toLocaleString('en-IN')); // converted based on Indian systems

////////////// MATHS /////////////////////

console.log(Math);
console.log(Math.abs(-4));
console.log(Math.round(4.5));
console.log(Math.ceil(4.1));
console.log(Math.floor(4.9));

//console.log(Math.random());
console.log((Math.random()*10)+1);

const min = 10
const max = 20
console.log(Math.floor(Math.random()*(max-min+1))+min);




