# Azure AI Handoff

## Goal

Connect Azure OpenAI to the backend without changing the frontend contract.

Required architecture:

`Frontend -> Backend API -> Azure AI -> Backend API -> Frontend`

The browser should never call Azure directly.

## Current Status

The project already has:

- a previewable frontend served by Express from `public/`
- a backend route for generating replies
- request validation for `email` and `tone`
- a demo-mode fallback so the app works before Azure is connected

## Files You Will Touch

Primary integration file:

- `src/services/aiReplyService.js`

Related backend files:

- `src/controllers/replyController.js`
- `src/routes/replyRoutes.js`
- `src/utils/validation.js`
- `.env.example`

## API Contract You Should Preserve

### Request

`POST /generate-reply`

Request body:

```json
{
  "email": "string",
  "tone": "formal | casual | concise"
}
```

### Response

Keep the successful response shape exactly as:

```json
{
  "reply": "string"
}
```

### Error Response

Errors should stay JSON and follow the current pattern:

```json
{
  "error": "string"
}
```

Do not add provider metadata or extra fields to the success response unless the frontend is intentionally updated to use them.

## Current Flow

1. Frontend posts `email` and `tone` to `/generate-reply`
2. `src/controllers/replyController.js` validates the request
3. Controller calls `generateEmailReply(validation.data)`
4. `src/services/aiReplyService.js` either:
   - returns a demo reply when `DEMO_MODE !== "false"`
   - calls Azure when `DEMO_MODE === "false"`
5. Controller returns `{ reply }`

## Existing Azure Hook

The Azure integration stub already exists in `src/services/aiReplyService.js`.

Current env vars:

```env
PORT=3000
DEMO_MODE=true
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_DEPLOYMENT=
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

The current implementation expects a deployment-based chat completions endpoint and uses:

- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY`
- `AZURE_OPENAI_DEPLOYMENT`
- `AZURE_OPENAI_API_VERSION`

## What To Keep Stable

- Keep `generateEmailReply({ email, tone })` returning a plain reply string
- Keep validation for the allowed tones: `formal`, `casual`, `concise`
- Keep the frontend calling the backend only
- Keep the route available at `/generate-reply`
- If you add `/api/generate-reply` support, make sure `/generate-reply` still works too

## Recommended Azure Tasks

### 1. Confirm the Azure API shape

Verify that the team’s Azure resource, deployment name, and API version match the request format in `src/services/aiReplyService.js`.

### 2. Keep prompt behavior simple

The current prompt design is:

- a system message instructing the model to return only the reply
- a user message containing:
  - tone instruction
  - original email text

That is a good baseline. If you improve prompting, keep the output plain text only.

### 3. Harden error handling

If Azure fails:

- preserve JSON error output through the existing error middleware
- avoid leaking secrets
- return clear messages for missing config vs Azure response failures

### 4. Test all three tones

Make sure:

- `formal` sounds polished and professional
- `casual` sounds natural but still appropriate
- `concise` is noticeably shorter

## Manual Test Checklist

Before handing off the Azure version, run these checks:

1. Start the app with demo mode on and confirm the UI still works at `http://localhost:3000`
2. Set `DEMO_MODE=false` and add valid Azure env vars
3. Submit a valid email for each tone
4. Confirm the response still looks like:

```json
{
  "reply": "..."
}
```

5. Send invalid input and confirm validation still returns JSON errors
6. Break one Azure env var on purpose and confirm the backend returns a useful error

## Notes For The Next Person

- The frontend preview lives in `public/index.html` and `public/app.js`
- The UI already supports loading, error display, editable output, and copy to clipboard
- If you need to change model behavior, do it in the backend service layer, not in the browser
- If you later switch from demo mode to real Azure, the frontend should not need any code changes
