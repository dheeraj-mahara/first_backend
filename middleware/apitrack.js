const { saveapi, readapi } = require("../config/managedata");

function trackApi(req, res, next) {
    const startTime = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const username = req.username
        const read = readapi();

        if (!read[username]) {
            read[username] = {
                totalRequest: 0,
                success: 0,
                fail: 0,
                activities: []
            };
        }

        const userData = read[username];
        userData.totalRequest++;

        const isSuccess = res.statusCode >= 200 && res.statusCode < 300;
        if (isSuccess) userData.success++;
        else userData.fail++;



        read[username].activities.push({
            method: req.method,
            endpoint: req.originalUrl,
            responseStatus: isSuccess ? "Success" : "Fail",
            statuscode: res.statusCode,
            responseTimeMs: duration,
            timestamp: new Date().toISOString(),
            message: res.locals.responseDate.message,
            ip: req.ip,
            request: {
                body: req.body,
                query: req.query
            }
        });
        saveapi(read);
    });

    next();
}

module.exports = { trackApi };
