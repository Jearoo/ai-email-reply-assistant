const { createHttpError } = require("../utils/httpErrors");
const { validateReplyRequest } = require("../utils/validation");
const { generateEmailReply } = require("../services/aiReplyService");

// This function runs when the frontend calls POST /api/generate-reply.
async function generateReply(req, res, next) {
  try {
    // req.body is the JSON sent by the frontend.
    // Example: { email: "Hello...", tone: "formal" }
    const validation = validateReplyRequest(req.body);

    // If the email or tone is bad, return an error instead of continuing.
    if (!validation.valid) {
      throw createHttpError(400, validation.message);
    }

    // Send the clean email + tone to the AI service.
    const reply = await generateEmailReply(validation.data);

    // Keep the API contract simple for the frontend:
    // the frontend only needs the generated reply text.
    res.json({ reply });
  } catch (error) {
    next(error);
  }
}

module.exports = { generateReply };
