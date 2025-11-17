const express = require("express");
const router = express.Router();
const controller = require("./controller");

router.get("/", controller.getMessage);

module.exports = router;
