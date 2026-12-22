const express = require("express");

const {
  getDashboardData,
} = require("../controllers/dashboardController");

const router = express.Router();


// =====================================================
// GET DASHBOARD DATA
// =====================================================

router.get("/", getDashboardData);


module.exports = router;
