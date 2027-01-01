// let score = "345"
// let score = "345abc"
// let score = null
// let score = undefined
// let score = true
let score = "Fatima"

// console.log(typeof score);
// console.log(typeof(score));

let valueInNumber = Number(score)
// console.log(typeof valueInNumber);
// console.log(valueInNumber);

//"345" => 345
// "345abc" => NaN
// true => 1; false => 0
// null => 0
// undefined => NaN
//"Fatima" => NaN


let isLoggedIn = "Fatima"

let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn);

// 1 => true; 0 => false 
// "" => false
// "fatima" => true

let somNumber = 33 

let stringNumber = String( somNumber)
// console.log(stringNumber);
// console.log( typeof stringNumber);

//***************************** Operations ********************************** *//

let value = 3
let negValue = - value
// console.log(negValue);

// // basic maths operation

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "fatima sheikh"
let str2 = " Electrical engineering"

let str3 = str1 + str2
// console.log(str3);

// console.log("1"+2);
// console.log(1 + "2");
// console.log("1"+"2");
// console.log("1"+2+3);
// console.log(1+2+"5");

// console.log(( 3 + 4 ) * 5 % 3);

// console.log(true);
// console.log(+true);
// console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
gameCounter++;
// console.log(gameCounter);

let x = 3;
const y = x++;

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"