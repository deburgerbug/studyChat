import express from 'express'
import crypto from 'crypto'
import Room from '../modals/Room.js'

const router = express.Router()

router.post('/rooms', async (req, res) => {
    try {
        const token = crypto.randomUUID();
        const room = new Room({ token: token, hostId: token})
        await room.save()
        res.json({ token })
    } catch(err) {
        res.status(500).json({ error: err.message })
    }
})

router.post('/rooms/joinRoom', async (req, res)=>{
    try{
        const { joinToken } = req.body;
        const findRoom = await Room.findOne({ token: joinToken})
        if (!findRoom){
            return res.status(404).json({error: "Room  not found"})    
        }
        if(new Date() > findRoom.expiresAt) {
            return res.status(403).json({ error: " Room has expired "})
        }

        res.status(200).json({ message: "Room found"})

    }catch(err){
        res.status(500).json({ error: err.message})
    }
})

export default router