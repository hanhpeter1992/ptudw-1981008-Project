const express = require("express");
const router = express.Router();
const productRouter = require("./productRouter");

router.use("/products", productRouter);
router.use("/auth", require("./authRouter"));
module.exports = router;