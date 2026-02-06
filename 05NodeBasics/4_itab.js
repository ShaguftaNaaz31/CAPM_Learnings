//create a employee internal table which contains data of many employees
var aEmployees = [
    {
        "id": 1,
        "name": "John Doe",
        "position": "Developer",
        "smoker": false,
        "age": 30,
        "salary": 60000,
        "sex": "M"
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "position": "Designer",
        "smoker": true,
        "age": 28,
        "salary": 55000,
        "sex": "F"
    },
    {
        "id": 3,
        "name": "Sam Brown",
        "position": "Manager",
        "smoker": false,
        "age": 40,
        "salary": 80000,
        "sex": "M"
    },
    {
        "id": 1,
        "name": "Lisa White",
        "position": "Tester",
        "smoker": false,
        "age": 25,
        "salary": 50000,
        "sex": "F"
    }
]

////print the salary of Sam Brown
console.log(aEmployees[2].salary);

//using the loop
for (var i = 0; i < aEmployees.length; i++) {
    console.log(`${aEmployees[i].name} - ${aEmployees[i].salary}`);
}

for (var i = 0; i < aEmployees.length; i++) {
    if (aEmployees[i].name === "Sam Brown") {
        console.log(`Salary of ${aEmployees[i].name} is ${aEmployees[i].salary}`);
        aEmployees[i].starEmployee = true;
        break; //will come out if the loop
    }
}

console.log(aEmployees); //print the entire employee object of Sam Brown with Property
console.log('==============================================')
//template of anonymous function

console.log("Emp Name - Emp Position");
console.log('----------------------------------------');

aEmployees.forEach(
    function (employee) {
        console.log(`${employee.name} - ${employee.position}`);
    }
)