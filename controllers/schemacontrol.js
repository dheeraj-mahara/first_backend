const fs = require("fs");
const path = require("path");
const { isBooleanObject } = require("util/types");
require("dotenv").config();
const baseDir = path.resolve(__dirname, "..");
const userDB = path.join(baseDir, process.env.User_db);
const { v4: uuidv4 } = require('uuid')

function saveschemaonly(body, username) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "Schema")

    let filepath = path.join(patth, `${body.name}.json`)
    let obj = {
        name: body.name,
        data: body.fields
    }

    fs.writeFileSync(filepath, JSON.stringify(obj))
    return {
        code: 200,
        success: true,
        message: "Schema saved successfully"
    };
}

function allschemadata(username) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "Schema")

    let filepath = fs.readdirSync(patth)
    let data = []
    filepath.forEach(file => {
        let files = path.join(patth, file)
        let filedata = JSON.parse(fs.readFileSync(files));
        data.push(filedata)
    });
    return data
}

function schemadata(username, name) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "Schema")

    let filename = path.join(patth, `${name}.json`)
    let onedata = JSON.parse(fs.readFileSync(filename))
    return onedata
}

function schemadelete(username, name) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "Schema")

    let filename = path.join(patth, `${name}.json`)
    fs.unlinkSync(filename)
    return { file: "filedeleted" }
}

function savedata(fields, info) {

    let missFiled = fields.filter(filed => !(filed.name in info)).map(filed => filed.name)
    let resuirdFiled = fields.filter(filed => filed.reauired && missFiled.includes(filed.name))
    let reqfiname = resuirdFiled.map(item => item.name);


    if (resuirdFiled.length > 0) {
        
        return {
            code: 404,
            success: false,
            message: `${reqfiname}  is require`
        };

    }

if (typeof(info.username) != "string") {
return {
            code: 404,
            success: false,
            message: ` type of username should be string`
        };

}

            

    let result;

    for (const field of fields) {
        const fieldName = field.name;
        const expectedType = field.type;
        const value = info[fieldName];
        const actualType = typeof value;



        if (actualType !== expectedType) {
            if (expectedType === "string" && (actualType === "number" || actualType === "boolean")) {
                info[fieldName] = value.toString();
            } else if (expectedType === "number" && (actualType === "string" || actualType === "boolean")) {
                info[fieldName] = Number(value);
            } else if (expectedType === "boolean" && (actualType === "string" || actualType === "number")) {
                info[fieldName] = Boolean(value);
            } else {
                result = { success: false, code: 401, message: `${fieldName} type should be ${expectedType} while ${actualType}` };
                break; // stop the loop here
            }
        }
    }

    if (result) {
        return result
    }

    return { info }
}

function mainonly(body, username) {

    const db = path.join(userDB, username);
    const maindatabase = path.join(db, "MainDataBase");
    const schema = path.join(db, "Schema");

    try {
        if (!body.name || !body.name) {
            return {
                code: 404,
                success: false,
                message: "schema not found..."
            };
        }

        if (!fs.readdirSync(schema).includes(`${body.name}.json`)) {
            return {
                code: 400,
                success: false,
                message: "Invalid file name: 'no file avilabli of such name"
            };

        }

        let schemaPath = path.join(schema, `${body.name}.json`)

        if (!fs.existsSync(schemaPath)) {
            console.log("not found....")
            return {
                code: 400,
                success: false,
                message: "Invalid input: 'name' and 'fields' are required."
            };
        }

        let filepath = path.join(maindatabase, `${body.name}.json`)
        let fields = JSON.parse(fs.readFileSync(schemaPath, "utf-8"))

        const cdata = savedata(fields.data, body.fields)
        // console.log(cdata);


        // console.log(cdata,'cdata');

        if (!cdata.info) {
            return cdata
        }








        if (!fs.existsSync(filepath)) {
            fs.writeFileSync(filepath, JSON.stringify({ name: body.name, data: [] }));
        }

        const fileData = fs.readFileSync(filepath, 'utf-8');
        let obj = JSON.parse(fileData);

        if (!obj.data) {
            obj.data = [];
        }

        body.fields['id'] = uuidv4()
        obj.data.push(body.fields);
        fs.writeFileSync(filepath, JSON.stringify(obj, null, 2));

        return {
            code: 200,
            success: true,
            message: "Schema saved successfully"
        };
    } catch (error) {
        console.error("Error processing file:", error);

        return {
            code: 500,
            success: false,
            message: "Internal server error while saving schema"
        };
    }
}

function mainalldata(username) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "MainDataBase")
    let filepath = fs.readdirSync(patth)
    let data = []

    filepath.forEach(file => {
        let files = path.join(patth, file)
        let filedata = JSON.parse(fs.readFileSync(files));
        data.push(filedata)

    });
    return data
}

function maindata(username, name) {
    const db = path.join(userDB, username);
    let patth = path.join(db, "MainDataBase")

    let filename = path.join(patth, `${name}.json`)
    let onedata = JSON.parse(fs.readFileSync(filename))

    return onedata
}

function mainupdate(username, uuid, body) {

    const db = path.join(userDB, username);
    let patth = path.join(db, "MainDataBase")

    let filename = path.join(patth, `${body.name}.json`)
    let onedata = JSON.parse(fs.readFileSync(filename))

    for (let i = 0; i < onedata.data.length; i++) {
        if (onedata.data[i].id === uuid) {

            onedata.data[i] = body.fields
            onedata.data[i]['id'] = uuid
            fs.writeFileSync(filename, JSON.stringify(onedata), "utf-8")

            return {
                status: 201,
                data: {
                    success: true,
                    message: "Data Updated successfully",
                    Updated: onedata.data[i],
                },
            }
        };
    }
}

function maindelete(username, uuid, body) {

    const db = path.join(userDB, username);
    let patth = path.join(db, "MainDataBase")

    let filename = path.join(patth, `${body.name}.json`)
    let onedata = JSON.parse(fs.readFileSync(filename))

    for (let i = 0; i < onedata.data.length; i++) {
        if (onedata.data[i].id === uuid) {

            onedata.data[i] = body.fields
            onedata.data[i]['id'] = uuid
            fs.writeFileSync(filename, JSON.stringify(onedata), "utf-8")

            return {
                status: 201,
                data: {
                    success: true,
                    message: "Data Updated successfully",
                    Updated: onedata.data[i],
                },
            }
        };
    }
}

module.exports = { schemadata, saveschemaonly, allschemadata, schemadelete, mainonly, mainalldata, maindata, mainupdate, maindelete, savedata }