
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors()); 


const students = [
  { id: 1, name: "Aman", age: 20 },
  { id: 2, name: "Priya", age: 22 },
  { id: 3, name: "Rahul", age: 19 },
  { id: 4, name: "Simran", age: 21 },
];


app.get("/api/students", (req, res) => {
  res.json(students);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
