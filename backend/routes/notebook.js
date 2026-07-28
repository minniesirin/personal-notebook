const auth = require('../middleware/auth')
const pool = require('../config/database')
const jwt = require('jsonwebtoken')
const express = require('express')
const router = express.Router()

router.post('/', auth, async (req, res) => {
    // create a new notebook
    
    const { title } = req.body
    const { id, username } = req.user

    try{
        const [results] = await pool.query(
            'INSERT INTO notebooks (title, content, user_id, username) VALUES (?, ?, ?, ?)',
            [title, '{}', id, username]
        )

        res.json({
            message: 'Create notebook successfully',
            results: results
        })
    }
    catch(err){
        console.log(err)
        res.status(400).json({
            message: 'Cannot create notebook'
        })
    }
})

router.get('/:id', auth, async (req, res) => {
    // load content from database and send to frontend

    const {id} = req.params

    try{
        const [results] = await pool.query(
            'SELECT title, content FROM notebooks WHERE id = ?',
            [id]
        )

        const selectedRows = results[0]

        res.status(200).json({
            message: "Selected successfully",
            notebookTitle: selectedRows.title,
            notebookContent: selectedRows.content
        })
    }
    catch(err){
        console.log(err)
        res.status(404).json({
            message: "Cannot select"
        })
    }
})

router.patch('/:id', auth, async (req, res) => {
    // save content received from frontend to database

    const {id} = req.params
    const {notebookContent} = req.body

    try{
        const [results] = await pool.query(
            'UPDATE notebooks SET content = ? WHERE id = ?',
            [JSON.stringify(notebookContent), id]
        )

        res.status(200).json({
            message: "Updated successfully"
        })
    }
    catch(err){
        console.log(err)
        res.status(400).json({
            message: "Cannot update"
        })
    }
})

router.delete('/:id', auth, async (req, res) => {
    const { id } = req.params

    try{
        // soft delete
        const [results] = await pool.query(
            'UPDATE notebooks SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?',
            [id]
        )

        res.status(200).json({
            message: 'Deleted successfully'
        })
    }
    catch(err){
        console.log(err)
        res.status(400).json({
            message: 'Cannot delete'
        })
    }
})

module.exports = router