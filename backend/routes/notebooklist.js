const auth = require('../middleware/auth')
const express = require('express')
const router = express.Router()

router.get('/', auth, (req, res) => {
    const {id, username} = req.user
    
    res.send(`Welcome ${username}`)
})

module.exports = router