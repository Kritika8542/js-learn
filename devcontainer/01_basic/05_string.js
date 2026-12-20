const name = "kritika";
const age = 29
//console.log(name + age + "Gender")
//console.log(name + "age" + "Gender")// it is oudated

//console.log(`Hello world my name ${name} and my age is ${age}`);
//String interpulation

const gameNew = new String('kritika-Agarwal')
console.log(gameNew[0]);
console.log(gameNew.toUpperCase());// convert to uppercase
console.log(gameNew.charAt(2));// at 2 which character is
console.log(gameNew.indexOf('a'));// character is at which position


// method2

const newString = gameNew.substring(0,6)// substring
//console.log(newString);

const anotherString = gameNew.slice(-14,8)// slice 
//console.log(anotherString);

const newanotherString  = "      kritika    "
//console.log (newanotherString);
//console.log (newanotherString.trim()); // It trims the whitespace 

const url = "https://kritika.com/kritika%20agarwal"
console.log(url.replace('%20','_'));
console.log(url.includes('kritika'));
console.log(url.endsWith('agarwal'));
console.log(gameNew.split('-'));






