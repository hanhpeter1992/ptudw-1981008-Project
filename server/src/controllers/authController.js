const controller = {};
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const { User } = require("../models");
const { Op } = require("sequelize");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const { addToBlackList } = require("../utils/tokenBlackList");


controller.register = async (req, res) => {
  const { firstName, lastName, password, confirmPassword, email, phoneNumber } =
    req.body;
console.log(req.body);
  // Kiem tra du lieu dau vao (Check input data)
  if (!email || !password || !confirmPassword || !firstName || !lastName) {
    throw new ApiError(400, "Thieu thong tin bat buoc."); // Missing required information.
  }

  // Kiem tra format cua email (Check email format)
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailRegex.test(email)) {
    throw new ApiError(400, "Email khong hop le"); // Invalid email.
  }

 // Kiem tra chieu dai password toi thieu 6 ky tu (Check minimum password length of 6 characters)
if (password.length < 6) {
  throw new ApiError(400, "Mat khau phai co it nhat 6 ky tu"); // Password must have at least 6 characters
}

// Kiem tra xac nhan mat khau = mat khau (Check confirmed password = password)
if (password !== confirmPassword) {
  throw new ApiError(400, "Xac nhan mat khau khong dung"); // Confirmed password is not correct
}

// Kiem tra email da ton tai (Check if email already exists)
const existingUser = await User.findOne({ where: { email } });
if (existingUser) {
  throw new ApiError(409, "Email da duoc su dung"); // Email already in use
}

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

const newUser = await User.create({
  email,
  password: hashedPassword,
  firstName,
  lastName,
  phoneNumber,
  role: "User",
});

const userResponse = { ...newUser.toJSON() };
delete userResponse.password;

return res
  .status(201)
  .json(new ApiResponse(201, userResponse, "Dang ky thanh cong"));
};

controller.login = async (req, res) => {
    const { email, password } = req.body;

    // Kiem tra du lieu dau vao
    if (!email || !password) {
        throw new ApiError(400, "Email va mat khau la bat buoc");
    }

    // Tim user
    const user = await User.findOne({ where: { email } });
    if (!user) {
        throw new ApiError(401, "Email ko ton tai");
    }

    // Kiem tra mat khau
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new ApiError(401, "Mat khau ko dung");
    }
    
    

    // tao jwt
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
        },
        process.env.JWT_SECRET || "default_secret",
        {
            expiresIn: "1d",
        }
    );

    const userResponse = { ...user.toJSON() };
    delete userResponse.password;

    return res
        .status(200)
        .json(
            new ApiResponse(200, { ...userResponse, token }, "Dang nhap thanh cong")
        );
    
};

controller.logout = (req, res) => {
    // lay token
    const token = req.token;

    if (token) {
        addToBlackList(token);
    } else {
        throw new ApiError(400, null, "Thieu token");
    }

    res.status(200).json(new ApiResponse(200, null, "Dang xuat thanh cong"));
};


module.exports = controller;