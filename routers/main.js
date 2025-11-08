const express = require("express")
const { cheaklogin } = require("../middleware/isLogined")
const router = express.Router()
const fs = require("fs")
const path = require("path")
const basePath = path.resolve(__dirname, "..")
const bcrypt = require("bcrypt")
const cryptoJs = require("crypto-js")
const jwt = require("jsonwebtoken")
const { readapi } = require("../config/managedata")
const utilspath = path.resolve(__dirname, '..');


router.get("/", cheaklogin, (req, res) => {
    // first read file
const username  =req.user.username
let total = 0
    const db = fs.readdirSync(path.join(utilspath, process.env.User_db,username,"Schema" ))
    const dbmain = fs.readdirSync(path.join(utilspath, process.env.User_db,username,"MainDataBase" ))

    // console.log(db,dbmain);
    db.forEach(file => {
        const fil = fs.statSync(path.join(utilspath, process.env.User_db,username,"Schema",file)).size
        total += fil
        
    });

     dbmain.forEach(file => {
        const fil = fs.statSync(path.join(utilspath, process.env.User_db,username,"MainDataBase",file)).size
        total += fil
        
    });    

    const api = readapi()
    let apdata = api[username]    

    let cheak
    const jsonpath = path.join(basePath, "database/main/db.json")
    if (fs.existsSync(jsonpath)) {
        cheak = JSON.parse(fs.readFileSync(jsonpath), "utf8") || {}
        let detail = cheak[username]

        // then send data to ejs file {detail}
        res.render("index", { detail, apdata ,total })

    }
})

router.post("/logindata", (req, res) => {
    const { username, password } = req.body
    // console.log(username, password);

    const jsonpath = path.join(basePath, "database/main/db.json")
    if (fs.existsSync(jsonpath)) {
        cheak = JSON.parse(fs.readFileSync(jsonpath), "utf8") || {}

        // console.log(cheak);
        // console.log(cheak[username])
    }
    if (!cheak[username]) {
        res.send("! Oops something was wrong ")

    }
    bcrypt.compare(password, cheak[username].password, (err, sucess) => {
        if (sucess) {
            // console.log("sucess");
            let token = jwt.sign({ email: cheak[username].email, username: username }, process.env.sc_key)
            res.cookie("token", token)
            res.redirect('/')
        }
        else {
            res.send("!Oops somthing wrong...")
        }
    })
})

router.get("/login", (req, res) => {
    res.render("login")
})

router.get("/logout", (req, res) => {
    res.cookie("token", "")
    res.redirect("/login")
})

module.exports = router




