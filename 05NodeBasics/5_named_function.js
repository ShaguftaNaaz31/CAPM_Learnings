//funciton to split the string by using delimiter
function splitString(str, delimiter) {
    return str.split(delimiter);
}

//function to print salary of employeefrom array
function showMeRealSalary(employees, empName) {
    for (let i = 0; i < employees.length; i++) {
        if (employees[i].name === empName) {
            console.log(`${employees[i].name}'s salary is : ${employees[i].salary}`);
            return;
        }
    }
}

//CLASS VARIABLE IN JS
this.tax = 100;

//increase salary of all empoyees by a certain percentage
function increaseSalary(employees, percentage) {
    for (let i = 0; i < employees.length; i++) {
        employees[i].salary += employees[i].salary * (percentage / 100);
    }
}

//Syntax 2  for function : Function is created as variable
var increaseSalaryV2 = function (employees, percentage) {
    for (let i = 0; i < employees.length; i++) {
        employees[i].salary += employees[i].salary * (percentage / 100);
    }
}


//function to validate email
function validateEmail (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

//function to perform string length
function getStringLength(str){
    return str.length;
}

//this.tax variable will not be accessible by above to function methods.
//however this.tax can be accessible by using below arrow function

//Syntax 3 for function : Arrow function - very important ins modern JS and CAPM
//arrow functions do not have their own 'this', they inherit 'this' from parent scope
var increaseSalaryV3 = (employees, percentage) => {
    var total = 0;
    for (let i = 0; i < employees.length; i++) {
        employees[i].salary += employees[i].salary * (percentage / 100) + this.tax;
        total += employees[i] + salary;
    }
    console.log(`Total Salary after increase : ${total}`);
}

var employees = [
    { "name": "Alice Boston", "salary": 50000 },
    { "name": "Bob Robber", "salary": 60000 },
    { "name": "Charlie Chaplin", "salary": 70000 }
]

showMeRealSalary(employees, 'Charlie Chaplin');
console.log('Before increasing salary');
console.log(employees);
increaseSalaryV3(employees, 10);
console.log('After salary is increased by 10 %');
console.log(employees);

//map function- calculate the total salary of all employees
var salaries = employees.map(emp => emp.salary);
console.log(`Salary array: ${salaries}`);

var salesTotal = salaries.reduce((total, salary) => total + salary, 0);
console.log(`Total of All Salaries: ${salesTotal}`);

/**
 * A map() function creates a new array by applying a function to each element of the original array
 * a Reduce() function - Calculate sum of all salaries
 */