import express from "express";
import session from "express-session";
import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config({path:'./config/.env'});
import connectDB from "./config/db.js";
import MongoStore from "connect-mongo";
import mainRoutes from "./routes/main.js";
import chatRoutes from "./routes/chats.js";
import { ensureAuth } from "./middleware/authMiddle.js";
import User from "./models/User.js"
import MessageService from "./models/msgService.js";
// Commit message: Gonna implement real-time message updates instead or reloading the page on every post request

// Importing http and socket because a socket can't attatch to an express application
import { createServer } from "node:http";
import { Server } from "socket.io";
////////////////////////////////////////////////////////////////////////////////////


// Definitions:
let port = process.env.PORT ?? 3333;
const app = express();
// Creating an http server from our express app
const httpServer = createServer(app);
// Creating new socket server instance from the http server
const io = new Server(httpServer);

app.set("view engine", "ejs");

connectDB()
// setup my db -> setup the session middleware -> stored the session in the db using connect-mongo
const sessionMiddleware = session({
  secret: "Key that is a string",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.DB_STRING,
    ttl: 14 * 24 * 60 * 60
  })
});

app.use(sessionMiddleware)

//Send the user object with every request to render the nav bar buttons accordingly
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

//Body Parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Routing middleware
app.use(async (req, res, next) => {
  if (!req.session.userId) return next();

  try {
    const user = await User.findById(req.session.userId);
    req.user = user;          // attach to request
    res.locals.user = user;   // attach to view templates
  } catch (err) {
    console.error(err);
  }

  next();
});
app.use("/", mainRoutes);
app.use("/chats", ensureAuth, chatRoutes)
// Socket middleware
io.use((socket, next) => {
  sessionMiddleware(socket.request, {}, next);
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
  const userId = socket.request.session.userId;

  if (!userId) {
    return socket.disconnect();
  }

  socket.on("joinRoom", (chatId) => {
    socket.join(chatId);
  });

  socket.on("sendMessage", async ({ chatId, content }) => {
    try {
      console.log("Received message event:", chatId, content);
      const message = await MessageService.sendMessage({
        userId,
        content,
        chatId
      });

      io.to(chatId).emit("newMessage", message);

    } catch (err) {
      console.error(err);
    }
  });

});

httpServer.listen(port, () =>{
  console.log(`All up and running! Port => ${port}`)
});
