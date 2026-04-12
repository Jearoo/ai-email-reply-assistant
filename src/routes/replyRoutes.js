const express = require("express");
const { generateReply } = require("../controllers/replyController");

// A router is where we list related API routes.
const router = express.Router();

// This creates the main backend route.
// Full route used by the frontend: POST /api/generate-reply
// The frontend sends email + tone here to get a generated reply.
router.post("/generate-reply", generateReply);

module.exports = router;
