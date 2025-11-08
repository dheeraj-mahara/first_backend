const CryptoJS = require("crypto-js")

function checkapi(req, res, next) {
    try {
        const apiKey = req.headers["api-key"];

        if (!apiKey) {
            return res.status(401).json({ error: "API key not found" });
        }
console.log(apiKey)
        const bytes = CryptoJS.AES.decrypt(apiKey, process.env.API_SRC);
        const username = bytes.toString(CryptoJS.enc.Utf8);

        if (!username) {
            return res.status(403).json({ error: "Invalid or expired API key" });
        }

        req.username = username;

        next();
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal server error", err });
    }
}

module.exports = { checkapi }