// consume the reusable module
const express = require('express');

//create an instance of express application
const app = express();

//Define the Handler to handle HTTP GET request
//we are creating a server here 0> of Client server architecture
app.get('/', (req, res) => {
    res.send('Hello from Node.js Microservice!');
});

//serve static files from the 'webapp' directory - whole directory on internet
app.use(express.static('webapp'));

// app.get('/Employee', (req, res) => {
//     const employee = {
//         "id": 101,
//         "name": "John Doe",
//         "position": "Software Engineer",
//         "department": "IT"
//     };

//     res.json(employee);
// })

// app.get('/vendor', (req, res) => {
//     const vendor = {
//         "id": 201,
//         "name": "Acme Supplies",
//         "service": "Office Supplies",
//         "contact": "+91-8736218372"
//     };

//     res.json(vendor);
// })

//start the server and listen on the port 3000
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
    console.log(`Server is running on the https://localhost:${PORT}, Ctrl+C to stop`);
})
