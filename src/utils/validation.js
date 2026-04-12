// These are the only tone choices our app accepts.
const ALLOWED_TONES = ["formal", "casual", "concise"];

// This checks the data sent from the frontend.
function validateReplyRequest(body) {
  // The frontend must send JSON.
  if (!body || typeof body !== "object") {
    return { valid: false, message: "Request body must be a JSON object." };
  }

  // Clean up the email and tone values.
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const tone = typeof body.tone === "string" ? body.tone.trim().toLowerCase() : "";

  // Email is required.
  if (!email) {
    return { valid: false, message: "Email input is required." };
  }

  // This prevents tiny messages like "hi".
  if (email.length < 10) {
    return { valid: false, message: "Email input must be at least 10 characters long." };
  }

  // This prevents someone from sending way too much text.
  if (email.length > 4000) {
    return { valid: false, message: "Email input must be 4000 characters or fewer." };
  }

  // Tone must be formal, casual, or concise.
  if (!ALLOWED_TONES.includes(tone)) {
    return {
      valid: false,
      message: `Tone must be one of: ${ALLOWED_TONES.join(", ")}.`
    };
  }

  // If everything is okay, return the cleaned data.
  return {
    valid: true,
    data: { email, tone }
  };
}

module.exports = { ALLOWED_TONES, validateReplyRequest };
