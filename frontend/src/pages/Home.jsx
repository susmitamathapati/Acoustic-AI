import { Link } from "react-router-dom";

import {
  FaMicrophoneLines,
  FaBrain,
  FaBell,
  FaMicrochip,
  FaWifi,
  FaArrowTrendUp,
} from "react-icons/fa6";

import { FaWaveSquare } from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import mountainRoad from "../assets/blindcornerimage.png";

import "../styles/Home.css";

function Home() {
  const systemFeatures = [
    {
      icon: <FaMicrophoneLines />,
      title: "Acoustic Sensing",
      description: "High sensitivity sound detection",
      color: "purple",
    },
    {
      icon: <FaBrain />,
      title: "AI Detection",
      description: "Edge AI models for vehicle detection",
      color: "blue",
    },
    {
      icon: <FaBell />,
      title: "Real-Time Alerts",
      description: "Instant audio-visual warnings",
      color: "orange",
    },
    {
      icon: <FaMicrochip />,
      title: "Edge Computing",
      description: "Raspberry Pi based local processing",
      color: "green",
    },
    {
      icon: <FaWifi />,
      title: "IoT Connectivity",
      description: "Seamless data transmission",
      color: "cyan",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="home-page">

        {/* ================= HERO SECTION ================= */}

        <section className="hero">

          <div className="hero-overlay"></div>

          <div className="hero-content">

            {/* LEFT SIDE */}

            <div className="hero-text">

              <h1>
                <span>Acoustic-AI:</span>
                Edge Listener for
                <br />
                Blind Corners
              </h1>

              <p>
                Real-time acoustic sensing and AI detection system that helps
                vehicles and pedestrians detect approaching vehicles around
                blind corners.
              </p>

              <div className="hero-buttons">

                <Link
                  to="/live-detection"
                  className="primary-btn"
                >
                  <FaMicrophoneLines />
                  Explore System
                </Link>

                <Link
                  to="/dashboard"
                  className="secondary-btn"
                >
                  <FaArrowTrendUp />
                  View Dashboard
                </Link>

              </div>

            </div>


            {/* ================= REALISTIC BLIND CORNER ================= */}

            <div
              className="corner-visual realistic-corner"
              style={{
                backgroundImage: `url(${mountainRoad})`,
              }}
            >

              {/* Dark overlay */}
              <div className="corner-dark-overlay"></div>


              {/* Monitoring status */}

              <div className="detection-badge">

                <span className="detection-dot"></span>

                Acoustic Monitoring Active

              </div>


              {/* Raspberry Pi / Acoustic Sensor */}

              <div className="real-sensor">

                <FaMicrophoneLines />

              </div>


              {/* Acoustic detection waves */}

              <div className="real-wave real-wave-1"></div>

              <div className="real-wave real-wave-2"></div>

              <div className="real-wave real-wave-3"></div>


              {/* Vehicle detection notification */}

              <div className="vehicle-warning">

                <strong>
                  Vehicle Detected
                </strong>

                <span>
                  Approaching blind corner
                </span>

              </div>

            </div>

          </div>


          {/* ================= SYSTEM FEATURE CARDS ================= */}

          <div className="system-feature-row">

            {systemFeatures.map((feature) => (

              <div
                className="system-card"
                key={feature.title}
              >

                <div
                  className={`system-icon ${feature.color}`}
                >
                  {feature.icon}
                </div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* ================= POWERFUL FEATURES ================= */}

        <section className="powerful-features">

          <div className="section-heading">

            <h2>
              Powerful Features
            </h2>

            <div className="heading-line">

              <span></span>

              <FaWaveSquare />

              <span></span>

            </div>

            <p>
              Advanced technology stack for accurate detection and
              real-time awareness.
            </p>

          </div>


          <div className="feature-grid">

            <FeatureCard
              icon={<FaMicrophoneLines />}
              title="Acoustic Detection"
              text="Detect approaching vehicles using advanced acoustic sensors."
              color="orange"
            />

            <FeatureCard
              icon={<FaBrain />}
              title="AI-Powered"
              text="AI models classify vehicle sounds with high confidence."
              color="blue"
            />

            <FeatureCard
              icon={<FaMicrochip />}
              title="Edge Computing"
              text="Local Raspberry Pi processing provides fast response."
              color="purple"
            />

            <FeatureCard
              icon={<FaBell />}
              title="Instant Alerts"
              text="LED and buzzer warnings provide immediate awareness."
              color="red"
            />

            <FeatureCard
              icon={<FaWifi />}
              title="Wi-Fi Connectivity"
              text="Detection information is transmitted to the monitoring dashboard."
              color="green"
            />

            <FeatureCard
              icon={<FaArrowTrendUp />}
              title="Data Dashboard"
              text="Monitor detections, alerts and historical analytics."
              color="blue"
            />

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <Footer />

    </>
  );
}


/* ================= FEATURE CARD COMPONENT ================= */

function FeatureCard({
  icon,
  title,
  text,
  color,
}) {

  return (

    <div className="feature-card">

      <div
        className={`feature-card-icon ${color}`}
      >
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

    </div>

  );
}

export default Home;
