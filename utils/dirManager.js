const path = require("path")
const fs = require("fs")

const dataBasePath = path.resolve(__dirname, "..")

function createUserDir(username) {
    let userDir = path.join(dataBasePath, process.env.User_db, username)
    let userSchema=path.join(userDir,"Schema")
    let userMainDataBase=path.join(userDir,"MainDataBase")
    let userAuthDataBase=path.join(userDir,"AuthDataBase")
    
    try {
        if (!fs.existsSync(userDir)) {
            fs.mkdirSync(userDir, { recursive: true }); 
            fs.mkdirSync(userSchema, { recursive: true }); 
            fs.mkdirSync(userMainDataBase, { recursive: true }); 
            fs.mkdirSync(userAuthDataBase, { recursive: true }); 
            return true; // directory created
        }
        return false; // already exists
    } catch (err) {
        console.error("Error creating user directory:", err.message);
        return false;
    }
}

module.exports={createUserDir}