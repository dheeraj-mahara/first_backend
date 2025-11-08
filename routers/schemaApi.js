const express = require('express');
const { checkapi } = require("../middleware/cheakapikey");
const { trackApi } = require("../middleware/apitrack")
const router = express.Router();
const path = require("path");
require("dotenv").config();
const { schemadata, saveschemaonly, allschemadata, schemadelete, mainonly, mainalldata, maindata, mainupdate, maindelete, savedata } = require("../controllers/schemacontrol")
    
router.use(trackApi)

router.post("/create", checkapi, (req, res) => {

    const result = saveschemaonly(req.body, req.username);
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.status(result.code).json(res.locals.responseDate);
});

router.get("/allschemadata", checkapi, (req, res) => {
    const result = allschemadata(req.username)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json({ result })
})

router.get("/schemadata", checkapi, (req, res) => {

    const result = schemadata(req.username, req.query.name)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json({ result })

})

router.get("/schemadelete", checkapi, (req, res) => {

    const result = schemadelete(req.username, req.query.name)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json({ result })
})

router.post("/maincreate", checkapi, (req, res) => {
    const result = mainonly(req.body, req.username);
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.status(result.code).json(res.locals.responseDate);
});

router.get("/mainalldata", checkapi, (req, res) => {
    const result = mainalldata(req.username)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json({ result })
})

router.get("/maindata", checkapi, (req, res) => {

    const result = maindata(req.username, req.query.name)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json({ result })

})

router.post("/mainupdate", checkapi, (req, res) => {

    const result = mainupdate(req.username, req.query.uuid, req.body)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json(result)
})

router.post("/maindelete", checkapi, (req, res) => {

    const result = maindelete(req.username, req.query.uuid, req.query.name)
    res.locals.responseDate = {
        success: result.success,
        message: result.message
    }
    res.json(result)
})

module.exports = router;