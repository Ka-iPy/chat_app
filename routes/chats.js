import express from "express";
const router = express.Router();
import { getChatsPage } from "../controllers/chatCtrl.js";
import { getOrPostReqChat } from "../controllers/chatCtrl.js";
import { getDMessages } from "../controllers/chatCtrl.js";

router.get("/", getChatsPage);
router.get("/user/:id", getOrPostReqChat);
router.get("/:chatId", getDMessages);
export default router;
