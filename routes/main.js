import express from "express";
import { getIndex } from "../controllers/mainCtrl.js";
import { signupController } from "../controllers/authCtrl.js";
import {loginController} from "../controllers/authCtrl.js";
import { postReqLogout  } from "../controllers/authCtrl.js";
const router = express.Router();

router.get("/", getIndex);

router.get("/signup", signupController.getSignupPage)
router.post("/signup", signupController.postReqSignup)

router.get("/login", loginController.getLoginPage)
router.post("/login", loginController.postReqLogin)

router.post("/logout", postReqLogout)

export default router;
