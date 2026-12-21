
// loads .env file contents
require('dotenv').config()

// express
const express = require('express')

// cors
const cors = require('cors')

// routes
const router = require('./Router/route')

// config
require('./Config/db')

// create server
const bookServer = express()

// use cors
bookServer.use(cors())

// middleware
bookServer.use(express.json())

// serve uploaded images
bookServer.use('/uploads', express.static('./uploads'))

// use routes
bookServer.use(router)

// setup port
const PORT = process.env.PORT || 3000

bookServer.listen(PORT, () => {
    console.log(`Book Store Server started running at PORT:${PORT}`)
})

// resolve API
bookServer.get('/', (req, res) => {
    res.status(200).send(
        "<h1 style=color:blue>Book store server started running!!!</h1>"
    )
})
