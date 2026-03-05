import Message from "./Message.js";

class MessageService {
    static async sendMessage({ userId, content, chatId }) {

        if (!content) {
            throw new Error("Message cannot be empty");
        }

        const message = await Message.create({
            user: userId,
            content,
            chat: chatId
        });

        return message.populate("user");
    }
}

export default MessageService;