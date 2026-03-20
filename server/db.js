const mysql = require("mysql2");
require("dotenv").config();

const pool = mysql.createPool(process.env.MYSQL_URL);

pool.getConnection((err, connection) => {
    if (err) {
        console.log("DB connection failed:", err);
    } else {
        console.log("MySQL Connected ✅");
        connection.release();
    }
});

module.exports = pool.promise();