const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../config/database')
const express = require('express')
const router = express.Router()

router.post('/', async (req, res) => {
    const { username, password } = req.body

    if(!(username && password)){
        return res.status(400).json({
            fields: ['username', 'password'],
            message: 'All input is required'
        })
    }

    try{
        const [oldUser] = await pool.query(
            'SELECT * FROM users WHERE username = ? LIMIT 1;',
            [username]
        )

        if(oldUser.length !== 0){
            return res.status(409).json({
                fields: ['username'],
                message: 'This username is already in use'
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const [results] = await pool.query(
            'INSERT INTO users (username, password) VALUES (?, ?);', 
            [username, hashPassword]
        )

        const payload = {
            id: results.insertId,
            username
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '1d'})

        res.status(201).json({token})
    }
    catch(err){
        console.log(err);
    }
})

module.exports = router