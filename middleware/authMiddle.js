export const ensureAuth = (req, res, next) => {
  if(req.session.isAuth){
    next()
  } else {
    res.redirect("/")
  }
}

