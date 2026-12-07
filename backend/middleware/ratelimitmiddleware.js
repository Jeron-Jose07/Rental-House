const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 1*60*1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many requests. Try after sometime"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = limiter;
