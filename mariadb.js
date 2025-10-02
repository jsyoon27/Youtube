// Get the client
// import mysql from 'mysql2/promise';
const mysql = require('mysql2');

// Create the connection to database
// const connection = await mysql.createConnection({
//   host: 'localhost',
//   port: 3307,
//   user: 'root',
//   password : 'root',
//   timezone : 'Asia/Seoul',
//   database: 'Youtube',
//   dateStrings : true
// });

const connection = mysql.createConnection({
  host: '127.0.0.1',
  port: 3307,
  user: 'root',
  password : 'root',
  timezone : 'Asia/Seoul',
  database: 'Youtube',
  dateStrings : true
});

// A simple SELECT query
module.exports = connection
