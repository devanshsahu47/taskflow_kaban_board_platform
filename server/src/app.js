const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRouter = require('./routes/auth')
const boardsRouter = require('./routes/boards')
const columnsRouter = require('./routes/columns')
const cardsRouter = require('./routes/cards')
const errorHandler = require('./middleware/errorHandler')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/boards', boardsRouter)
app.use('/api/columns', columnsRouter)
app.use('/api/cards', cardsRouter)

app.use(errorHandler)

module.exports = app
