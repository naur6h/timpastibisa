const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_payment",
  port: 3308
});
//db.co

module.exports = db;