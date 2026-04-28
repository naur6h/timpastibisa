const express = require("express");
const app = express();
const paymentRoutes = require("./routes/paymentRoutes");

app.use(express.json());

app.use("/api", paymentRoutes);

const db = require("./db");


db.getConnection((err, connection) => {
  if (err) {
    console.error("Database payment tidak terhubung:", err);
  } else {
    console.log(" Database payment berhasil terhubung");
    connection.release();
  }
});
app.listen(3303, () => {
    console.log("Server running on http://localhost:3303");
});