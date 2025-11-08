const fs = require('fs');
const path = require('path');
const utilspath = path.resolve(__dirname, '..');

function readapi() {
    try {
        const db = JSON.parse(fs.readFileSync(path.join(utilspath, process.env.Main_db, 'apidata.json'), 'utf8'));
        return db;
    } catch (error) {
        console.error('Error reading apidata.json:', error);
        return null;
    }
}

function saveapi(api) {
    try {
        fs.writeFileSync(path.join(utilspath, process.env.Main_db, 'apidata.json'), JSON.stringify(api), 'utf8');
        return true;
    } catch (error) {
        console.error('Error saving apidata.json:', error);
        return false;
    }
}

module.exports = { saveapi, readapi };
