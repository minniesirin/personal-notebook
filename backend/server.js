require('dotenv').config()
const mysql = require('mysql2/promise')
const express = require('express')

const app = express()

const pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
})

app.listen(process.env.PORT, () => {
    console.log('Server started successfully');
})