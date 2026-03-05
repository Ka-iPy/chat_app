import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
  },
    content:String,
    date: {
        type: Date,
        default: Date.now,
  },
  chat:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"Chat"
  }
})


export default mongoose.model("Message", MessageSchema)
