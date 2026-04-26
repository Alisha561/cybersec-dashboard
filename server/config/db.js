const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "aliisHa09074",
    database: "cyber_security_db"
});

db.connect((err) => {
    if (err) {
        console.log("DB connection failed", err);
    } else {
        console.log("DB connected");
    }
});

module.exports = db;