// Backend reCAPTCHA Verification Example
// IMPORTANT: This file should ONLY exist on your backend server
// NEVER expose secret keys in your frontend code

const express = require("express");
const app = express();

// Environment-based secret keys
const RECAPTCHA_SECRET_KEYS = {
  development: "6LfejYsrAAAAAFxmCqVxWNWn4MUwO5Z7KMFifsgC",
  production: "6LdNjYsrAAAAAN3lrFQaGISfl5i6HvkWYB4YTt92",
};

// Get the appropriate secret key based on environment
const getSecretKey = () => {
  const environment = process.env.NODE_ENV || "development";
  return RECAPTCHA_SECRET_KEYS[environment];
};

/**
 * Verify reCAPTCHA token with Google
 * @param {string} token - The reCAPTCHA token from frontend
 * @param {string} userIP - User's IP address (optional)
 * @returns {Promise<Object>} Verification result
 */
async function verifyRecaptcha(token, userIP = null) {
  const secretKey = getSecretKey();

  try {
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: token,
          ...(userIP && { remoteip: userIP }),
        }),
      }
    );

    const data = await response.json();

    return {
      success: data.success,
      score: data.score || 0,
      action: data.action,
      challengeTs: data.challenge_ts,
      hostname: data.hostname,
      errorCodes: data["error-codes"] || [],
    };
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return {
      success: false,
      score: 0,
      error: error.message,
    };
  }
}

/**
 * Contact form submission endpoint
 */
app.post("/api/contact", express.json(), async (req, res) => {
  try {
    const { name, email, phone, message, recaptchaToken } = req.body;

    // Verify reCAPTCHA token
    const recaptchaResult = await verifyRecaptcha(
      recaptchaToken,
      req.ip || req.connection.remoteAddress
    );

    // Check verification result
    if (!recaptchaResult.success) {
      return res.status(400).json({
        error: "reCAPTCHA verification failed",
        details: recaptchaResult.errorCodes,
      });
    }

    // Check score (for v3, scores range from 0.0 to 1.0)
    // Higher scores indicate more likely human interaction
    if (recaptchaResult.score < 0.5) {
      console.warn(
        `Low reCAPTCHA score: ${recaptchaResult.score} for action: ${recaptchaResult.action}`
      );
      return res.status(400).json({
        error: "Suspicious activity detected",
        score: recaptchaResult.score,
      });
    }

    // Validate form data
    if (!name || !email || !message) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    // Process the contact form (save to database, send email, etc.)
    console.log("Contact form submission:", {
      name,
      email,
      phone,
      message,
      recaptchaScore: recaptchaResult.score,
      timestamp: new Date().toISOString(),
    });

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Send auto-reply to user

    res.status(200).json({
      success: true,
      message: "Contact form submitted successfully",
      recaptchaScore: recaptchaResult.score,
    });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

// Score interpretation guide:
// 1.0: Very likely human
// 0.9: Likely human
// 0.7: Probably human
// 0.5: Suspicious (set this as your threshold)
// 0.3: Likely bot
// 0.1: Very likely bot
// 0.0: Definitely bot

app.listen(3000, () => {
  console.log("Server running on port 3000");
  console.log(
    `Using reCAPTCHA environment: ${process.env.NODE_ENV || "development"}`
  );
});

module.exports = { verifyRecaptcha, getSecretKey };
