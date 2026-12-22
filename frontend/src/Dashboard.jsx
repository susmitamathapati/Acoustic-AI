
import { useEffect, useState } from "react";

import {
  FaBell,
  FaCar,
  FaChartLine,
  FaCircleCheck,
  FaMicrophoneLines,
  FaRaspberryPi,
  FaTriangleExclamation,
  FaWifi,
  FaMotorcycle,
  FaTruckMedical,
  FaWaveSquare,
  FaBrain,
} from "react-icons/fa6";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const API_URL = "http://localhost:5000/api/dashboard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalDetections: 0,
    todaysDetections: 0,
    activeAlerts: 0,
    averageConfidence: 0,
  });

  const [recentDetections, setRecentDetections] = useState([]);
  const [vehicleDistribution, setVehicleDistribution] = useState([]);
  const [detectionActivity, setDetectionActivity] = useState([]);
  const [latestWarning, setLatestWarning] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH DASHBOARD DATA
  // =====================================================

  useEffect(() => {
    let isMounted = true;

    const fetchDashboardData = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to fetch dashboard data"
          );
        }

        if (!isMounted) return;

        // DASHBOARD STATISTICS
        setStats({
          totalDetections: Number(data.stats?.totalDetections ?? 0),
          todaysDetections: Number(data.stats?.todaysDetections ?? 0),
          activeAlerts: Number(data.stats?.activeAlerts ?? 0),
          averageConfidence: Number(
            data.stats?.averageConfidence ?? 0
          ),
        });

        // RECENT DETECTIONS
        const formattedDetections = (
          data.recentDetections || []
        ).map((detection) => {
          const date = detection.createdAt
            ? new Date(detection.createdAt)
            : null;

          return {
            id: detection.id || detection._id,
            vehicle: detection.vehicle || "Unknown",
            direction:
            detection.vehicle?.toLowerCase() === "car"
            ? "Left"
            : detection.vehicle?.toLowerCase() === "ambulance"
            ? "Right"
            : "Not Detected",
            confidence: Number(detection.confidence) || 0,
            risk: detection.risk || "Low",
            time:
              date && !Number.isNaN(date.getTime())
                ? date.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })
                : "--",
          };
        });

        setRecentDetections(formattedDetections);

        // FOUR SUPPORTED ML CLASSES
        const distribution = data.vehicleDistribution || {};

        const carCount = Number(
          distribution.Car ?? distribution.car ?? 0
        );

        const motorcycleCount = Number(
          distribution.Motorcycle ??
          distribution.motorcycle ??
          0
        );

        const ambulanceCount = Number(
          distribution.Ambulance ?? distribution.ambulance ?? 0
        );

        const backgroundCount = Number(
          distribution.Background ?? distribution.background ?? 0
        );

        const totalClasses =
          carCount +
          motorcycleCount +
          ambulanceCount +
          backgroundCount;

        const calculatePercentage = (count) => {
          return totalClasses === 0
            ? 0
            : Math.round((count / totalClasses) * 100);
        };

        setVehicleDistribution([
          {
            type: "Cars",
            count: carCount,
            percentage: calculatePercentage(carCount),
            icon: <FaCar />,
            color: "blue",
          },
          {
            type: "Motorcycles",
            count: motorcycleCount,
            percentage: calculatePercentage(motorcycleCount),
            icon: <FaMotorcycle />,
            color: "orange",
          },
          {
            type: "Ambulances",
            count: ambulanceCount,
            percentage: calculatePercentage(ambulanceCount),
            icon: <FaTruckMedical />,
            color: "purple",
          },
          {
            type: "Background",
            count: backgroundCount,
            percentage: calculatePercentage(backgroundCount),
            icon: <FaWaveSquare />,
            color: "green",
          },
        ]);

        // DETECTION ACTIVITY
        setDetectionActivity(data.detectionActivity || []);

        // LATEST HIGH-RISK WARNING
        setLatestWarning(data.latestWarning || null);

        setError("");
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);

        if (isMounted) {
          setError("Unable to load dashboard data. Check backend connection.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    // Refresh dashboard every 5 seconds
    const dashboardInterval = setInterval(
      fetchDashboardData,
      5000
    );

    return () => {
      isMounted = false;
      clearInterval(dashboardInterval);
    };
  }, []);

  // =====================================================
  // VEHICLE ICON
  // =====================================================

  const getVehicleIcon = (vehicle) => {
    switch (vehicle?.toLowerCase()) {
      case "car":
        return <FaCar />;

      case "motorcycle":
        return <FaMotorcycle />;

      case "ambulance":
        return <FaTruckMedical />;

      case "background":
        return <FaWaveSquare />;

      default:
        return <FaWaveSquare />;
    }
  };

  // =====================================================
  // CHART HEIGHT
  // =====================================================

  const getChartHeight = (count) => {
    if (!detectionActivity.length || count === 0) {
      return "5%";
    }

    const maximum = Math.max(
      ...detectionActivity.map((item) => item.count || 0)
    );

    if (maximum === 0) {
      return "5%";
    }

    const percentage = (count / maximum) * 90;

    return `${Math.max(percentage, 10)}%`;
  };

  // =====================================================
  // WARNING TIME
  // =====================================================

  const getWarningTime = () => {
    if (!latestWarning?.createdAt) {
      return "";
    }

    return new Date(latestWarning.createdAt).toLocaleTimeString(
      "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <>
      <Navbar />

      <main className="dashboard-page">

        {/* HEADER */}

        <section className="dashboard-header">
          <div>
            <span className="dashboard-label">
              ACOUSTIC-AI MONITORING
            </span>

            <h1>System Dashboard</h1>

            <p>
              Real-time overview of acoustic vehicle detections,
              warning events and edge-device health.
            </p>
          </div>

          <div className="dashboard-online">
            <span className="dashboard-online-dot"></span>
            {error ? "Backend Disconnected" : "Backend Connected"}
          </div>
        </section>

        <section className="dashboard-content">

          {/* ERROR */}

          {error && (
            <div className="dashboard-warning">
              <div className="warning-icon">
                <FaTriangleExclamation />
              </div>

              <div>
                <span>CONNECTION ERROR</span>
                <h3>Dashboard data unavailable</h3>
                <p>{error}</p>
              </div>
            </div>
          )}

          {/* TOP STATISTICS */}

          <div className="dashboard-stat-grid">
            <DashboardStat
              icon={<FaCar />}
              title="Total Detections"
              value={
                loading ? "..." : stats.totalDetections
              }
              detail={`${stats.todaysDetections} today's detections`}
              color="blue"
            />

            <DashboardStat
              icon={<FaBell />}
              title="Active Alerts"
              value={
                loading ? "..." : stats.activeAlerts
              }
              detail="Requires attention"
              color="red"
            />

            <DashboardStat
              icon={<FaBrain />}
              title="Avg. Confidence"
              value={
                loading
                  ? "..."
                  : `${stats.averageConfidence}%`
              }
              detail="AI model confidence"
              color="purple"
            />

            <DashboardStat
              icon={<FaCircleCheck />}
              title="Supported Classes"
              value="4"
              detail="Active ML classification classes"
              color="green"
            />
          </div>

          {/* SYSTEM STATUS */}

          <div className="dashboard-section-heading">
            <div>
              <span>EDGE SYSTEM</span>
              <h2>Hardware & Connectivity</h2>
            </div>

            <p>
              Hardware status is not yet reported by the backend.
            </p>
          </div>

          <div className="system-status-grid">
            <SystemStatus
              icon={<FaRaspberryPi />}
              title="Raspberry Pi"
              value="Not Reported"
              detail="Hardware telemetry unavailable"
            />

            <SystemStatus
              icon={<FaMicrophoneLines />}
              title="Microphone"
              value="Not Reported"
              detail="Microphone status unavailable"
            />

            <SystemStatus
              icon={<FaWifi />}
              title="Backend Connection"
              value={error ? "Disconnected" : "Connected"}
              detail="Dashboard API connection"
            />

            <SystemStatus
              icon={<FaBrain />}
              title="AI Model"
              value="Not Reported"
              detail="Model status telemetry unavailable"
            />
          </div>

          {/* MAIN GRID */}

          <div className="dashboard-main-grid">

            {/* DETECTION ACTIVITY */}

            <div className="dashboard-card detection-activity-card">
              <div className="dashboard-card-header">
                <div>
                  <h2>Detection Activity</h2>
                  <p>
                    Vehicle detections during recent monitoring intervals.
                  </p>
                </div>

                <FaChartLine />
              </div>

              <div className="activity-chart">
                <div className="chart-y-labels">
                  <span>Max</span>
                  <span></span>
                  <span></span>
                  <span>0</span>
                </div>

                <div className="chart-area">
                  <div className="chart-grid-line line-1"></div>
                  <div className="chart-grid-line line-2"></div>
                  <div className="chart-grid-line line-3"></div>
                  <div className="chart-grid-line line-4"></div>

                  <div className="chart-bars">
                    {detectionActivity.length > 0 ? (
                      detectionActivity.map((activity) => (
                        <ChartBar
                          key={activity.hour}
                          height={getChartHeight(activity.count)}
                          label={activity.label}
                          value={activity.count}
                        />
                      ))
                    ) : (
                      <div className="dashboard-empty">
                        {loading
                          ? "Loading activity..."
                          : "No detection activity yet."}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* VEHICLE DISTRIBUTION */}

            <div className="dashboard-card">
              <div className="dashboard-card-header">
                <div>
                  <h2>Vehicle Distribution</h2>
                  <p>Detected vehicle categories.</p>
                </div>
              </div>

              <div className="vehicle-distribution">
                {vehicleDistribution.map((vehicle) => (
                  <div
                    className="distribution-item"
                    key={vehicle.type}
                  >
                    <div
                      className={`distribution-icon ${vehicle.color}`}
                    >
                      {vehicle.icon}
                    </div>

                    <div className="distribution-data">
                      <div className="distribution-title">
                        <span>{vehicle.type}</span>
                        <strong>{vehicle.count}</strong>
                      </div>

                      <div className="distribution-bar">
                        <div
                          className={`distribution-fill ${vehicle.color}`}
                          style={{
                            width: `${vehicle.percentage}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ACTIVE WARNING */}

          {latestWarning ? (
            <div className="dashboard-warning">
              <div className="warning-icon">
                <FaTriangleExclamation />
              </div>

              <div>
                <span>ACTIVE WARNING</span>

                <h3>
                  High-risk {latestWarning.vehicle} detected at{" "}
                  {latestWarning.location}
                </h3>

                <p>
                  {latestWarning.message ||
                    `${latestWarning.vehicle} detected with ${latestWarning.confidence}% AI confidence.`}
                </p>
              </div>

              <div className="warning-time">
                {getWarningTime()}
              </div>
            </div>
          ) : (
            <div className="dashboard-warning">
              <div className="warning-icon">
                <FaCircleCheck />
              </div>

              <div>
                <span>SYSTEM STATUS</span>

                <h3>No active high-risk warnings</h3>

                <p>
                  The monitoring system currently has no unresolved
                  high-risk detection.
                </p>
              </div>
            </div>
          )}

          {/* RECENT DETECTIONS */}

          <div className="dashboard-card recent-detections">
            <div className="dashboard-card-header">
              <div>
                <h2>Recent Detections</h2>

                <p>
                  Latest acoustic vehicle classifications from the
                  edge AI system.
                </p>
              </div>
            </div>

            <div className="dashboard-table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Direction</th>
                    <th>AI Confidence</th>
                    <th>Risk</th>
                    <th>Time</th>
                  </tr>
                </thead>

                <tbody>
                  {recentDetections.length > 0 ? (
                    recentDetections.map((detection) => (
                      <tr key={detection.id}>
                        <td>
                          <div className="dashboard-vehicle">
                            <span>
                              {getVehicleIcon(detection.vehicle)}
                            </span>

                            {detection.vehicle}
                          </div>
                        </td>

                        <td>{detection.direction}</td>

                        <td>
                          <div className="dashboard-confidence">
                            <strong>
                              {detection.confidence}%
                            </strong>

                            <div>
                              <span
                                style={{
                                  width: `${Math.min(
                                    detection.confidence,
                                    100
                                  )}%`,
                                }}
                              ></span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span
                            className={`dashboard-risk ${detection.risk.toLowerCase()}`}
                          >
                            {detection.risk}
                          </span>
                        </td>

                        <td>{detection.time}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        style={{
                          textAlign: "center",
                          padding: "30px",
                        }}
                      >
                        {loading
                          ? "Loading detections..."
                          : "No detections available."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

// =====================================================
// DASHBOARD STAT
// =====================================================

function DashboardStat({
  icon,
  title,
  value,
  detail,
  color,
}) {
  return (
    <div className="dashboard-stat-card">
      <div className={`dashboard-stat-icon ${color}`}>
        {icon}
      </div>

      <div>
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{detail}</p>
      </div>
    </div>
  );
}

// =====================================================
// SYSTEM STATUS
// =====================================================

function SystemStatus({
  icon,
  title,
  value,
  detail,
}) {
  return (
    <div className="system-status-card">
      <div className="system-status-icon">
        {icon}
      </div>

      <div className="system-status-info">
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{detail}</p>
      </div>

      <div className="system-status-dot"></div>
    </div>
  );
}

// =====================================================
// CHART BAR
// =====================================================

function ChartBar({
  height,
  label,
  value,
}) {
  return (
    <div className="chart-bar-container">
      <span className="chart-value">{value}</span>

      <div
        className="chart-bar"
        style={{ height }}
      ></div>

      <span className="chart-label">{label}</span>
    </div>
  );
}

export default Dashboard;
