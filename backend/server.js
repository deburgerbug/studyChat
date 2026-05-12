import 'dotenv/config'
import express from "express"
import mongoose from 'mongoose'
import { createServer } from 'node:http'
import { Server } from "socket.io"
import router from './routes/rooms.js'

const uri = process.env.MONGO_URI;
const port =  process.env.PORT

const app = express()
app.use(express.json())
app.use('/api', router)
const server = createServer(app);
const io = new Server(server);


app.get('/', (req, res) => {
    res.send("Socket.io is ready")
})
app.get('/test', (req, res) => {
    res.json({ message: "working" })
})
io.on('connection', (socket) => {
    console.log("Connected with socket.io")
})

mongoose.connect(uri)
    .then(() => {
        console.log("Connected to MongoDB")
        server.listen(port, () => {
            console.log(`server running at http://localhost:${port}`)
        })
    })
    .catch(err => console.error(err));

