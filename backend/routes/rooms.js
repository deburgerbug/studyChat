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

export default router