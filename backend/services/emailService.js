const nodemailer = require("nodemailer");


// =====================================================
// EMAIL TRANSPORTER
// =====================================================

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});


// =====================================================
// SEND VEHICLE ALERT EMAIL
// =====================================================

const sendVehicleAlertEmail = async ({
  to,
  vehicleType,
  confidence,
  direction,
  riskLevel,
  location,
  deviceId,
}) => {
  try {

    const mailOptions = {

      from: `"Acoustic-AI Safety System" <${process.env.EMAIL_USER}>`,

      to,

      subject: `🚨 Acoustic-AI ${riskLevel} Risk Blind-Corner Alert`,

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <div
            style="
              background: #081426;
              color: white;
              padding: 24px;
            "
          >

            <h2 style="margin: 0;">
              🚨 Acoustic-AI Safety Alert
            </h2>

            <p
              style="
                margin: 8px 0 0;
                color: #cbd5e1;
              "
            >
              Blind-Corner Vehicle Detection System
            </p>

          </div>


          <div style="padding: 24px;">

            <h2 style="color: #dc2626;">
              ${riskLevel.toUpperCase()}-RISK ALERT
            </h2>

            <p>
              Acoustic-AI has detected an approaching
              vehicle near the monitored blind corner.
            </p>


            <table
              style="
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
              "
            >

              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Vehicle
                </td>

                <td style="padding: 10px;">
                  ${vehicleType}
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Direction
                </td>

                <td style="padding: 10px;">
                  ${direction}
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  AI Confidence
                </td>

                <td style="padding: 10px;">
                  ${confidence}%
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Risk Level
                </td>

                <td
                  style="
                    padding: 10px;
                    color: #dc2626;
                    font-weight: bold;
                  "
                >
                  ${riskLevel.toUpperCase()}
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Location
                </td>

                <td style="padding: 10px;">
                  ${location}
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Device
                </td>

                <td style="padding: 10px;">
                  ${deviceId}
                </td>
              </tr>


              <tr>
                <td style="padding: 10px; font-weight: bold;">
                  Time
                </td>

                <td style="padding: 10px;">
                  ${new Date().toLocaleString()}
                </td>
              </tr>

            </table>


            <div
              style="
                margin-top: 24px;
                padding: 16px;
                background: #fff7ed;
                border-left: 4px solid #f97316;
              "
            >

              <strong>
                ⚠ Safety Warning
              </strong>

              <p style="margin-bottom: 0;">
                Slow down and approach the blind corner
                carefully. An approaching vehicle may not
                be visible from your side.
              </p>

            </div>

          </div>


          <div
            style="
              background: #f8fafc;
              padding: 16px;
              text-align: center;
              color: #64748b;
              font-size: 12px;
            "
          >
            Acoustic-AI — Edge Listener for Blind Corners
          </div>

        </div>
      `,
    };


    const info = await transporter.sendMail(
      mailOptions
    );


    console.log(
      "Alert email sent:",
      info.messageId
    );


    return {
      success: true,
      messageId: info.messageId,
    };

  } catch (error) {

    console.error(
      "Email Sending Error:",
      error
    );


    return {
      success: false,
      error: error.message,
    };

  }
};


// =====================================================
// SEND CONTACT FORM EMAIL
// =====================================================

const sendContactEmail = async ({
  name,
  email,
  subject,
  message,
}) => {

  try {

    const mailOptions = {

      // Email is sent using your Gmail account
      from: `"Acoustic-AI Contact Form" <${process.env.EMAIL_USER}>`,

      // Contact messages arrive in your Gmail
      to: process.env.EMAIL_USER,

      // Reply button will reply to the visitor
      replyTo: email,

      subject: `📩 Acoustic-AI Contact: ${subject}`,

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <div
            style="
              background: #081426;
              color: white;
              padding: 24px;
            "
          >

            <h2 style="margin: 0;">
              📩 New Acoustic-AI Contact Message
            </h2>

            <p
              style="
                margin: 8px 0 0;
                color: #cbd5e1;
              "
            >
              Website Contact Form Submission
            </p>

          </div>


          <div style="padding: 24px;">

            <p>
              A new message has been submitted through
              the Acoustic-AI website.
            </p>


            <table
              style="
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
              "
            >

              <tr>
                <td
                  style="
                    padding: 10px;
                    font-weight: bold;
                  "
                >
                  Name
                </td>

                <td style="padding: 10px;">
                  ${name}
                </td>
              </tr>


              <tr>
                <td
                  style="
                    padding: 10px;
                    font-weight: bold;
                  "
                >
                  Email
                </td>

                <td style="padding: 10px;">
                  ${email}
                </td>
              </tr>


              <tr>
                <td
                  style="
                    padding: 10px;
                    font-weight: bold;
                  "
                >
                  Subject
                </td>

                <td style="padding: 10px;">
                  ${subject}
                </td>
              </tr>


              <tr>
                <td
                  style="
                    padding: 10px;
                    font-weight: bold;
                  "
                >
                  Submitted At
                </td>

                <td style="padding: 10px;">
                  ${new Date().toLocaleString()}
                </td>
              </tr>

            </table>


            <div
              style="
                margin-top: 24px;
                padding: 18px;
                background: #f8fafc;
                border-left: 4px solid #2583ff;
                border-radius: 6px;
              "
            >

              <strong>
                Message
              </strong>

              <p
                style="
                  margin-bottom: 0;
                  line-height: 1.6;
                "
              >
                ${message}
              </p>

            </div>


            <div
              style="
                margin-top: 20px;
                padding: 14px;
                background: #eff6ff;
                border-radius: 8px;
                color: #1e40af;
              "
            >

              You can reply directly to this email
              to respond to ${name}.

            </div>

          </div>


          <div
            style="
              background: #f8fafc;
              padding: 16px;
              text-align: center;
              color: #64748b;
              font-size: 12px;
            "
          >

            Acoustic-AI — Edge Listener for Blind Corners

          </div>

        </div>
      `,
    };


    const info = await transporter.sendMail(
      mailOptions
    );


    console.log(
      "Contact email sent:",
      info.messageId
    );


    return {
      success: true,
      messageId: info.messageId,
    };

  } catch (error) {

    console.error(
      "Contact Email Error:",
      error
    );


    return {
      success: false,
      error: error.message,
    };

  }
};


// =====================================================
// EXPORT EMAIL FUNCTIONS
// =====================================================

module.exports = {
  sendVehicleAlertEmail,
  sendContactEmail,
};
