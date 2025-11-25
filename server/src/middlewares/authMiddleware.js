const jwt = require("jsonwebtoken");
const ApiError = require("../utils/apiError");
const { User } = require("../models");
const tokenBlackListUtils = require("../utils/tokenBlackList");

const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

        if (!token) {
            throw new ApiError(401, "Thieu token");
        }

        // kiem tra token co trong blacklist
        if (tokenBlackListUtils.isTokenBlacklisted(token)) {
            throw new ApiError(401, "Token da bi vo hieu hoa");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || "default_secret"
        );


        const user = await User.findByPk(decoded.id, {
            attributes: { exclude: ["password"] },
        });
        if (!user) {
            throw new ApiError(401, "User ko ton tai");
        }

        req.user = user;
        req.token = token;

        next();

    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            error = new ApiError(401, "Token ko hop le");
        } else if (error.name === "TokenExpiredError") {
            error = new ApiError(401, "Token da het han");
        }
        next(error);
    }
};

const requireAdmin = (req, res, next) => {
    try {
        if (!req.user) {
            return new ApiError("401", "User chua xac thuc");
        }

        if (req.user.role !== "Admin") {
            return new ApiError("403", "User ko co quyen thuc hien hanh dong nay");
        } else{

        next();
        }
    } catch (error) {
        next(error);
    }
};


module.exports = { authenticateToken, requireAdmin };