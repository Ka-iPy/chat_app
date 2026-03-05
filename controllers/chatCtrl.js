import User from "../models/User.js";
import Chat from "../models/Chat.js";
import Message from "../models/Message.js";
import MessageService from "../models/msgService.js";


export const getChatsPage = async (req, res) => {
    let users = await User.find({
      userName: {$ne: req.user.userName}
  }).lean();
    res.render('chats', {users})
}


export const getOrPostReqChat = async (req, res) => {
    const ratId = req.params.id;
    const currentId = req.user._id;
    let chat = await Chat.findOne({
    users: {$all: [currentId, ratId]}
  })
    if(!chat){
      chat = await Chat.create({
        users: [currentId, ratId]
    })
  }
  res.redirect(`/chats/${chat._id}`);
}

export const getDMessages = async (req, res) => {
    const chatId = req.params.chatId;
    let messages = await Message.find({
      chat: chatId
  }).populate("user").sort({date: 1})
    res.render("chat", {messages, chatId,currentUser: req.user})
}



