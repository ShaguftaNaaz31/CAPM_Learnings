// Simple Node.js program to print a message to the control
console.log("Hello, Node.js!");

//Working with Scalar variables
var x = 10;
let y = 20;
const z = x + y;

var nan, val;
nan = val + x;

console.log(`The sum of x and y is : ${z}`);
console.log("Example of NaN here - Sum of x with null value: "+nan);

console.log(`Value of x : ${x} and the data type of x is : ${typeof(x)}`);

let name = 'Naaz';
let age = 31; // age = 16
let isVoter = (age >= 18);

console.log(`Name is : ${name} and the data type of "name" is : ${typeof(name)}`);
console.log(`${name} is a Voter? : ${isVoter} and the data type of 'isVoter' is : ${typeof(isVoter)}`);
console.log(`Age of ${name} is ${age} and the data type of 'age' is : ${typeof(age)}`);
