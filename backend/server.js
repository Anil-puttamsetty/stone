const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/quotes", (req, res) => {
  res.json([
    {
      id: 2571,
      customer: "ABC Company",
      amount: "$305,556",
      status: "Approved"
    },
    {
      id: 2572,
      customer: "XYZ Company",
      amount: "$120,000",
      status: "Pending"
    },
    { 
      id: 2573,
      customer: "ABC Company",
      amount: "$305,556",
      status: "Approved"
    },
    {
      id: 2574,
      customer: "XYZ Company",
      amount: "$120,000",
      status: "Pending"
    }
  ]);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
