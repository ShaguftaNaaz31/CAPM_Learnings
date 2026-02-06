module.exports = {

    //increase salary of all empoyees by a certain percentage
    increaseSalary: function (employees, percentage) {
        for (let i = 0; i < employees.length; i++) {
            employees[i].salary += employees[i].salary * (percentage / 100);
        }
    },

    //Syntax 2  for function : Function is created as variable
    increaseSalaryV2: function (employees, percentage) {
        for (let i = 0; i < employees.length; i++) {
            employees[i].salary += employees[i].salary * (percentage / 100);
        }
    },


    //function to validate email
    validateEmail: function (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    //function to perform string length
    getStringLength: function (str) {
        return str.length;
    },

    increaseSalaryV3: (employees, percentage) => {
        var total = 0;
        for (let i = 0; i < employees.length; i++) {
            employees[i].salary += employees[i].salary * (percentage / 100);
            total += employees[i].salary;
        }
        console.log(`Total Salary after increase : ${total}`);
    }

}