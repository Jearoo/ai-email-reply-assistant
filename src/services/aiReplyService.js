// These instructions tell the AI how the reply should sound.
const TONE_INSTRUCTIONS = {
  formal: "Write a polished, respectful, professional reply.",
  casual: "Write a friendly, natural reply that still sounds appropriate.",
  concise: "Write a short reply that keeps only the essential message."
};

// This is the main AI service function.
// The controller sends email + tone here and gets back reply text.
async function generateEmailReply({ email, tone }) {
  // Demo mode lets the project work before Azure OpenAI is connected.
  if (shouldUseDemoMode()) {
    return buildDemoReply(email, tone);
  }

  return generateWithAzureOpenAI(email, tone);
}

function shouldUseDemoMode() {
  // If DEMO_MODE is not false, the app uses demo replies.
  return process.env.DEMO_MODE !== "false";
}

// This function calls Azure OpenAI when DEMO_MODE=false.
async function generateWithAzureOpenAI(email, tone) {
  // These values come from the .env file.
  const endpoint = requireEnv("AZURE_OPENAI_ENDPOINT");
  const apiKey = requireEnv("AZURE_OPENAI_API_KEY");
  const deployment = requireEnv("AZURE_OPENAI_DEPLOYMENT");
  const apiVersion =
    process.env.AZURE_OPENAI_API_VERSION || "2024-02-15-preview";

  const url = `${endpoint.replace(/\/$/, "")}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey
    },
    body: JSON.stringify({
      messages: [
        {
          role: "system",
          content:
            "You help users draft email replies. Return only the finished reply text, with no labels, no markdown, and no explanation."
        },
        {
          role: "user",
          content: [
            TONE_INSTRUCTIONS[tone] ||
              "Write a clear and appropriate email reply.",
            "Reply to the following email or message.",
            "",
            "Rules:",
            "- Return only the reply text",
            "- Keep the response natural and relevant",
            "- Do not invent details that are not mentioned",
            "- Keep it reasonably short",
            "",
            "Email:",
            email
          ].join("\n")
        }
      ],
      temperature: tone === "concise" ? 0.3 : 0.6,
      max_tokens: 300
    })
  });

  let data;
  try {
    data = await response.json();
  } catch {
    const error = new Error("Azure OpenAI returned an invalid response.");
    error.statusCode = 502;
    throw error;
  }

  // If Azure has an error, send a clean error through our backend.
  if (!response.ok) {
    const message =
      data?.error?.message || "Azure OpenAI request failed.";
    const error = new Error(message);
    error.statusCode = response.status || 502;
    throw error;
  }

  const reply = data?.choices?.[0]?.message?.content?.trim();

  // Make sure Azure actually gave us text back.
  if (!reply) {
    const error = new Error("Azure OpenAI returned an empty response.");
    error.statusCode = 502;
    throw error;
  }

  return reply;
}

// This makes simple fake replies for testing before real AI is connected.
function buildDemoReply(email, tone) {
  const topic = summarizeEmail(email);

  if (tone === "formal") {
    return `Hello,

Thank you for your message regarding ${topic}. I appreciate you reaching out. I will review the details and follow up with the next steps as soon as possible.

Best regards,`;
  }

  if (tone === "casual") {
    return `Hi,

Thanks for sending this over about ${topic}. I will take a look and get back to you soon.

Thanks!`;
  }

  return `Hi,

Thanks for the update about ${topic}. I will review it and follow up soon.

Best,`;
}

// This shortens the email text so demo replies are not too long.
function summarizeEmail(email) {
  const cleaned = email.replace(/\s+/g, " ").trim();
  const shortText = cleaned.length > 70 ? `${cleaned.slice(0, 70)}...` : cleaned;
  return shortText || "your email";
}

// This checks that required .env values exist.
function requireEnv(name) {
  const value = process.env[name];

  if (!value) {
    const error = new Error(`${name} is required when DEMO_MODE=false.`);
    error.statusCode = 500;
    throw error;
  }

  return value;
}

module.exports = { generateEmailReply };