const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Calculator Backend is Running!");
});
app.get("/calculate", (req, res) => {
  const { num1, num2, operator } = req.query;

  let result;

  if (operator === "+") {
    result = Number(num1) + Number(num2);
  } 
  else if (operator === "-") {
    result = Number(num1) - Number(num2);
  } 
  else if (operator === "*") {
    result = Number(num1) * Number(num2);
  } 
  else if (operator === "/") {
    result = Number(num1) / Number(num2);
  } 
  else if (operator === "%") {
    result = Number(num1) % Number(num2);
  } 
  else {
    return res.status(400).json({ error: "Invalid operator" });
  }

  res.json({ result });
});
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running...");
});