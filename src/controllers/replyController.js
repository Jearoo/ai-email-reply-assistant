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
    const result = await generateEmailReply(validation.data);

    // Send the generated reply back to the frontend.
    res.json({
      reply: result.reply,
      tone: validation.data.tone,
      provider: result.provider
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { generateReply };
