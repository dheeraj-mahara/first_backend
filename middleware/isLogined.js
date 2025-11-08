const jwt = require("jsonwebtoken")

function cheaklogin(req, res, next) {
    let token = req.cookies.token;
    console.log(token);
    if (token == "" || token == undefined) res.redirect('/login')
    let data = jwt.verify(token, process.env.sc_key)
    req.user = data
    console.log(req.user)
    next()
}



module.exports = { cheaklogin }