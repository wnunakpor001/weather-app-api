const express = require("express");
const router = express.Router();
const { getWeather } = require("../controllers/weatherController");

// GET /weather?city=Accra
router.get("/", getWeather);

module.exports = router;
