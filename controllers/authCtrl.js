import User from "../models/User.js";
import bcrypt from "bcrypt";


export const signupController = {
    getSignupPage: (req, res) => {
      res.render("signup.ejs")
  },
    postReqSignup: async (req, res) => {
    let {username, password} = req.body;
    let user = await User.findOne({userName: username})
    if(user){
      return res.redirect("../signup")
    }
    user = new User({
      userName: username,
      password
    })
    await user.save();
    req.session.userId = user._id;
    req.session.isAuth = true;
    res.redirect("/chats")
  }
};

export const loginController = {
    getLoginPage: (req, res) => {
      res.render("login")
  },
    postReqLogin: async(req, res) => {
      let {username, password} = req.body;
      let user = await User.findOne({userName: username});
      if(!user || !(await bcrypt.compare(password, user.password))){
        return res.redirect("../login")
      }
      req.session.userId = user._id;
      req.session.isAuth = true;
      res.redirect("/chats")
  }
}

export const postReqLogout = (req, res) => {
    req.session.destroy((err) => {
      if(err) throw err;
      res.redirect("/")
  });
    
}
