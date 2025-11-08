const express = require("express")
const router = express.Router()
const multer = require("multer")

const { generateOtp, sendMail } = require("../utils/otp-manager")
const { createUserDir } = require("../utils/dirManager")
const bcrypt = require("bcrypt")
const cryptoJs = require("crypto-js")
const path = require("path")
const fs = require("fs")
const jwt = require("jsonwebtoken")
const { Uniquenames } = require("../utils/usernameManager.js")

const basePath = path.resolve(__dirname, "..")
let otpdata = {}
router.get("/register", (req, res) => {
    res.render("signup")
})


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads')
    },
    filename: function (req, file, cb) {
        console.log(file)
        const uniqueSuffix = Date.now() + '-' + file.originalname
        cb(null, file.fieldname + '-' + uniqueSuffix)

    }
})

const upload = multer({ storage: storage })




router.post("/signup", upload.single("image"), async (req, res) => {

    const image = req.file.path

    const { fullname, passwordValue, emailValue, appname, numberValue } = req.body
    // console.log(fullname, passwordValue, emailValue, appname, numberValue)
    const username = Uniquenames(fullname)
    // console.log(req.file)
    otpdata[emailValue] = {
        otp: generateOtp(),
        gmail: emailValue,
        createAt: new Date().getTime(),
        expire: new Date().getTime() + 5 * 60 * 1000,
        fullname, passwordValue, emailValue, appname, numberValue, username, image


    }

    let result = await sendMail(emailValue, otpdata[emailValue].otp)
    // console.log(result, "as")
    // console.log(result)
    if (result) {
        res.json({ redirect: `/auth/verify-otp?email=${encodeURIComponent(emailValue)}` })
        // console.log('ok result');
    }

})

router.get("/verify-otp", (req, res) => {
    const email = req.query.email
    res.render("verifyotp", { email })
})


router.post("/cheakotp", async (req, res) => {

    const { otp, email } = req.body
    // console.log(otp);

    let data = otpdata[email]

    // console.log(data.otp == otp && Date.now() < data.expire);
    const isvalid = data.otp == otp && Date.now() < data.expire
    // console.log(isvalid);

    if (isvalid) {


        const jsonpath = path.join(basePath, "database/main/db.json")
        if (fs.existsSync(jsonpath)) {

            cheak = JSON.parse(fs.readFileSync(jsonpath), "utf8") || {}
        }
        let slat = await bcrypt.genSalt(10)
        let hash = await bcrypt.hash(data.passwordValue, slat)
        let apikey = cryptoJs.AES.encrypt(data.username, process.env.API_SRC).toString()


        cheak[data.username] = {
            username: data.username,
            email: email,
            password: hash,
            fullname: data.fullname,
            number: data.numberValue,
            appname: data.appname,
            apikey,
            image: data.image
        }
        fs.writeFileSync("database/main/db.json", JSON.stringify(cheak, null, 2))
        let token = jwt.sign({ username: data.username }, process.env.sc_key)
        res.cookie("token", token)
        let result = createUserDir(data.username)
        if (result) {
            delete otpdata[email]
        }
        res.redirect("/")

    }


})

module.exports = router