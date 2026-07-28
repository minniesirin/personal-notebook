const auth = require('../middleware/auth')
const pool = require('../config/database')
const express = require('express')
const router = express.Router()

router.get('/', auth, async (req, res) => {
    const { id, username } = req.user

    try{
        const [results] = await pool.query(
            'SELECT id, title, content, last_modified FROM notebooks WHERE user_id = ? AND deleted_at IS NULL',
            [id]
        )

        res.status(200).json({
            message: "Selected successfully",
            selectedRows: results
        })
    }
    catch(err){
        console.log(err)
        res.status(404).json({
            message: "Cannot select"
        })
    }
})

module.exports = router