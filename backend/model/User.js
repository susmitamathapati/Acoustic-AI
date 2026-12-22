const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ================= BASIC USER DETAILS =================

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // ================= EMAIL ALERT SETTINGS =================

    // Master switch for all email notifications
    emailAlerts: {
      type: Boolean,
      default: true,
    },

    // Email address where safety alerts will be sent
    alertEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },

    // Send emails for HIGH-risk detections
    highRiskEmail: {
      type: Boolean,
      default: true,
    },

    // Send emails for MEDIUM-risk detections
    mediumRiskEmail: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
