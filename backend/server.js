require('dotenv').config()
const express = require('express')
const indexRouter = require('./routes')
const registerRouter = require('./routes/register')
const loginRouter = require('./routes/login')
const notebooklistRouter = require('./routes/notebooklist')

const app = express()

app.use(express.json())

app.use('/', indexRouter)
app.use('/register', registerRouter)
app.use('/login', loginRouter)
app.use('/notebook-list', notebooklistRouter)

app.listen(process.env.PORT, () => {
    console.log('Server started successfully')
})