const reuse = require('./util/resue');

let employees = [
    {"name":"John", "salary": 50000, "email": "john@example.com"},
    {"name":"Jane", "salary": 55000, "email": "jane@example.com"},
    {"name":"Doe", "salary": 60000, "email": "doe@example.com"}
];

reuse.increaseSalaryV3(employees, 10);

console.log("Employees after salary increase: ");
console.log(employees);