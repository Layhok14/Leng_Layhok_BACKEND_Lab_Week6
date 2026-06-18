import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// TODO
// Create the pool to connect to the database
// Use the database settings from the .env file


//This is  for commonjs
// const mysql = require('mysql2')
// require('dotenv').config()   //read the .env data

const pool = mysql.createPool({  //create connection pool instead of a single database connection
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,  //access env data
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

// // Create the connection to database
// const pool = await mysql.createConnection({
//   host: `${process.env.DB_HOST}:${process.env.DB_PORT}`,// localhost:3456
//   user: process.env.DB_USER,
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASSWORD,
// });



export { pool };
