
const Detection = require("../models/Detection");
const Alert = require("../models/Alert");

// =====================================================
// GET DASHBOARD DATA
// =====================================================

const getDashboardData = async (req, res) => {
  try {
    // 1. TOTAL DETECTIONS
    const totalDetections = await Detection.countDocuments();

    // 2. TODAY'S DETECTIONS (Indian timezone)
    const now = new Date();

    const indiaDate = new Date(
      now.toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
      })
    );

    const startOfToday = new Date(indiaDate);
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date(indiaDate);
    endOfToday.setHours(23, 59, 59, 999);

    // Convert India-local boundaries to UTC
    const offset = 330 * 60 * 1000;

    const startUTC = new Date(
      startOfToday.getTime() - offset
    );

    const endUTC = new Date(
      endOfToday.getTime() - offset
    );

    const todaysDetections = await Detection.countDocuments({
      createdAt: {
        $gte: startUTC,
        $lte: endUTC,
      },
    });

    // 3. ACTIVE ALERTS
    const activeAlerts = await Alert.countDocuments({
      status: "Active",
    });

    // 4. AVERAGE CONFIDENCE
    const confidenceResult = await Detection.aggregate([
      {
        $group: {
          _id: null,
          averageConfidence: {
            $avg: "$confidence",
          },
        },
      },
    ]);

    const averageConfidence =
      confidenceResult.length > 0
        ? Number(
            confidenceResult[0].averageConfidence.toFixed(1)
          )
        : 0;

    // 5. VEHICLE DISTRIBUTION
    const vehicleAggregation = await Detection.aggregate([
      {
        $group: {
          _id: "$vehicleType",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    // Only the four supported ML classes
    const vehicleDistribution = {
      Car: 0,
      Motorcycle: 0,
      Ambulance: 0,
      Background: 0,
    };

    vehicleAggregation.forEach((vehicle) => {
      if (
        Object.prototype.hasOwnProperty.call(
          vehicleDistribution,
          vehicle._id
        )
      ) {
        vehicleDistribution[vehicle._id] = vehicle.count;
      }
    });

    // 6. RECENT DETECTIONS
    const recentDetectionDocuments = await Detection.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentDetections = recentDetectionDocuments.map(
      (detection) => ({
        id: detection._id,
        vehicle: detection.vehicleType,
        direction: detection.direction,
        confidence: detection.confidence,
        risk: detection.riskLevel,
        location: detection.location,
        deviceId: detection.deviceId,
        createdAt: detection.createdAt,
      })
    );

    // 7. LATEST ACTIVE HIGH-RISK WARNING
    const latestHighRiskAlert = await Alert.findOne({
      risk: {
        $regex: /^high$/i,
      },
      status: "Active",
    }).sort({
      createdAt: -1,
    });

    let latestWarning = null;

    if (latestHighRiskAlert) {
      latestWarning = {
        id: latestHighRiskAlert._id,
        vehicle: latestHighRiskAlert.type,
        confidence: latestHighRiskAlert.confidence,
        direction: latestHighRiskAlert.direction,
        risk: latestHighRiskAlert.risk,
        location: latestHighRiskAlert.location,
        message: latestHighRiskAlert.message,
        createdAt: latestHighRiskAlert.createdAt,
      };
    }

    // 8. DETECTION ACTIVITY (INDIAN TIMEZONE)
    const activityAggregation = await Detection.aggregate([
      {
        $group: {
          _id: {
            $hour: {
              date: "$createdAt",
              timezone: "Asia/Kolkata",
            },
          },
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    const detectionActivity = activityAggregation.map(
      (activity) => {
        const hour = activity._id;

        const period = hour >= 12 ? "PM" : "AM";

        let displayHour = hour % 12;

        if (displayHour === 0) {
          displayHour = 12;
        }

        return {
          hour,
          label: `${displayHour} ${period}`,
          count: activity.count,
        };
      }
    );

    // 9. RESPONSE
    return res.status(200).json({
      success: true,

      stats: {
        totalDetections,
        todaysDetections,
        activeAlerts,
        averageConfidence,
      },

      vehicleDistribution,
      detectionActivity,
      recentDetections,
      latestWarning,
    });

  } catch (error) {
    console.error("Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching dashboard data",
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  getDashboardData,
};
