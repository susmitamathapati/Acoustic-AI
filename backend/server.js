// =====================================================
// LOAD ENVIRONMENT VARIABLES FIRST
// =====================================================

const dotenv = require("dotenv");

dotenv.config();


// =====================================================
// IMPORT PACKAGES
// =====================================================

const express = require("express");
const cors = require("cors");


// =====================================================
// IMPORT DATABASE
// =====================================================

const connectDB = require("./config/db");


// =====================================================
// IMPORT ROUTES
// =====================================================

const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");

const detectionRoutes = require("./routes/detectionRoutes");

const alertRoutes = require("./routes/alertRoutes");

const emailRoutes = require("./routes/emailRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const analyticsRoutes = require("./routes/analyticsRoutes");

const contactRoutes = require("./routes/contactRoutes");


// =====================================================
// CONNECT DATABASE
// =====================================================

connectDB();


// =====================================================
// CREATE EXPRESS APP
// =====================================================

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);


// =====================================================
// API ROUTES
// =====================================================

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/users",
  userRoutes
);

app.use(
  "/api/detections",
  detectionRoutes
);

app.use(
  "/api/alerts",
  alertRoutes
);

app.use(
  "/api/email",
  emailRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/analytics",
  analyticsRoutes
);

app.use("/api/contact", contactRoutes);
// =====================================================
// TEST ROUTE
// =====================================================

app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message:
      "Acoustic-AI Backend API is running",

  });

});


// =====================================================
// START SERVER
// =====================================================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0",() => {

  console.log(
    `Acoustic-AI server running on http://localhost:${PORT}`
  );

});
