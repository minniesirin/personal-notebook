require('dotenv').config()
const express = require('express')
const cors = require('cors')
const indexRouter = require('./routes')
const registerRouter = require('./routes/register')
const loginRouter = require('./routes/login')
const notebooklistRouter = require('./routes/notebooklist')
const notebookRouter = require('./routes/notebook')

const app = express()

const corsOption = {
    origin: process.env.FRONTEND_URL
}

app.use(cors(corsOption))

app.use(express.json())

app.use('/', indexRouter)
app.use('/register', registerRouter)
app.use('/login', loginRouter)
app.use('/notebook-list', notebooklistRouter)
app.use('/notebook', notebookRouter)

app.listen(process.env.PORT, () => {
    console.log('Server started successfully')
})