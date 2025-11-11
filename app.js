const express = require("express")
const app = express()

const PORT = process.env.PORT || 3000
const path = require("path")
const cookieParser = require('cookie-parser');


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname,'uploads')))

require("dotenv").config()
const mainRounter = require("./routers/main")

const  authRouter  = require("./routers/auth")
const  schemaRonter  = require("./routers/schemaApi")


app.set("view engine", "ejs")

 
app.use("/", mainRounter)
app.use("/auth",authRouter)
app.use("/api/schema",schemaRonter)

if (process.env.NODE_ENV == "developement") {
    app.listen(PORT ,()=>{
        console.log("server run at http://127.0.0.1:"+ PORT);
        
    } )
} else{
app.listen(8080,"0.0.0.0",()=>{
    console.log("server starn at http://0.0.0.0:8080");
    
})
}



