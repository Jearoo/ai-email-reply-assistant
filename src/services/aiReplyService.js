// These instructions tell the AI how the reply should sound.
const TONE_INSTRUCTIONS = {
  formal: "Write a polished, respectful, professional reply.",
  casual: "Write a friendly, natural reply that still sounds appropriate.",
  concise: "Write a short reply that keeps only the essential message."
};

// This is the main AI service function.
// The controller sends email + tone here.
async function generateEmailReply({ email, tone }) {
  // Demo mode lets the project work before Azure OpenAI is connected.
  if (shouldUseDemoMode()) {
    return {
      reply: buildDemoReply(email, tone),
      provider: "demo"
    };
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
  const apiVersion = process.env.AZURE_OPENAI_API_VERSION || "2024-02-15-preview";
  const url = `${endpoint.replace(/\/$/, "")}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;

  // This sends the email and tone instruction to Azure OpenAI.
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
            "You help users draft email replies. Return only the finished reply, without labels, markdown, or explanations."
        },
        {
          role: "user",
          content: [
            TONE_INSTRUCTIONS[tone],
            "Reply to this email or message:",
            email
          ].join("\n\n")
        }
      ],
      temperature: tone === "concise" ? 0.3 : 0.6,
      max_tokens: 300
    })
  });

  // If Azure has an error, send that error back through our backend.
  if (!response.ok) {
    const details = await response.text();
    const error = new Error(`Azure OpenAI request failed: ${details}`);
    error.statusCode = response.status;
    throw error;
  }

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content?.trim();

  // Make sure Azure actually gave us text back.
  if (!reply) {
    const error = new Error("Azure OpenAI returned an empty response.");
    error.statusCode = 502;
    throw error;
  }

  return {
    reply,
    provider: "azure-openai"
  };
}

// This makes simple fake replies for testing before real AI is connected.
function buildDemoReply(email, tone) {
  const topic = summarizeEmail(email);

  if (tone === "formal") {
    return `Hello,\n\nThank you for your message regarding ${topic}. I appreciate you reaching out. I will review the details and follow up with the next steps as soon as possible.\n\nBest regards,`;
  }

  if (tone === "casual") {
    return `Hi,\n\nThanks for sending this over about ${topic}. I will take a look and get back to you soon.\n\nThanks!`;
  }

  return `Hi,\n\nThanks for the update about ${topic}. I will review it and follow up soon.\n\nBest,`;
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
