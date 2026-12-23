const mysql = require("mysql");

const pool = mysql.createPool({
    connectionLimit: 5,
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "",
    database: "wt_lv9"
});

module.exports = pool;