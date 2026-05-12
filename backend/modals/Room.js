import mongoose from 'mongoose'

const {Schema} = mongoose;
const roomSchema = new Schema ({
    token: { type: String, required: true },
    hostId:{ type: String, required: true},
    members: [],
    createdAt: {type: Date, default: Date.now},
    expiresAt: { type: Date, default: () => new Date(Date.now() + 60 * 60 * 1000) } ,
    active: Boolean
})
const Room = mongoose.model('Room', roomSchema)

export default Room