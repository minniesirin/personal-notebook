const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../config/database')
const express = require('express')
const router = express.Router()

router.post('/', async (req, res) => {
    const { username, password } = req.body

    if(!(username && password)){
        return res.status(400).send({
            fields: ['username', 'password'],
            message: 'All input is required'
        })
    }
    
    try{
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE username = ? LIMIT 1;',
            [username]
        )

        if(rows.length === 0){
            return res.status(401).json({
                fields: ['username', 'password'],
                message: 'Invalid username or password'
            })
        }

        const user = rows[0]

        if(username && (await bcrypt.compare(password, user.password))){
            const payload = {
                id: user.id,
                username
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '1h'})

            return res.status(200).json({token})
        }

        return res.status(401).json({
            fields: ['username', 'password'],
            message: 'Invalid username or password'
        })
    }
    catch(err){
        console.log(err)
    }
})

module.exports = router