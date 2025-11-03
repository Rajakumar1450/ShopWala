var mysql = require("mysql");
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database:"shopwalaDB"
});
con.connect(function (err){
    if (err)throw err ;
    console.log("Connected!");
});