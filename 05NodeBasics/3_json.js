var oEmp = {
    "empId":1001,
    "empName": "Amisha Arora",
    "empSal": 50000,
    "empDept": "IT",
    "currency": "INR",
    "skills": [ "JavaScript", "ABAP", "Workflow"],
    "address": {
        "street": "123, MG Road",
        "city": "Mumbai",
        "state": "Maharashtra",
        "zip": "400001"
    }
}

//Print the entire JSON object
console.log(oEmp);

//Accessing properties
console.log(oEmp.empName);
console.log(oEmp.skills[1]);
console.log(oEmp.address.city);

//convert JSON object to string
var sEmp = JSON.stringify(oEmp);
console.log(sEmp);

//convert string back to JSON
var oEmp2 = JSON.parse(sEmp);
console.log(oEmp2);

for(var prop in oEmp){
    console.log(`${prop} : ${oEmp[prop]}`);
    if(prop === "address"){
        console.log("Address Details: " + JSON.stringify(oEmp[prop]));
    }
}