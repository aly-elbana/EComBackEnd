const { expressjwt: jwt } = require("express-jwt");

const dotenv = require("dotenv");
dotenv.config({ path: "config.env" });


const isRevoked = async (req, token) => {
    if (!token.payload.isAdmin) {
        return true
    }
    return false;
}

function authJWT() {
    const secret = process.env.JWT_SECRET;
    return jwt({
        secret,
        algorithms: ["HS256"],
        isRevoked: isRevoked,
    }).unless({
        path: [
            { url: "/api/v1/users/login", methods: ["POST"] },
            { url: "/api/v1/users/signup", methods: ["POST"] },
            { url: /\/api\/v1\/products\/(.*)/, methods: ["GET", "OPTIONS"] },
            { url: /\/api\/v1\/categories\/(.*)/, methods: ["GET", "OPTIONS"] },
            { url: "/api/v1/orders", methods: ["POST"] },
        ]
    })
}

module.exports = authJWT;