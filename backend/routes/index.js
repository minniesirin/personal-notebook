const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../config/database')
const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send("Welcome")
})

module.exports = router