require("dotenv").config();

const { createApp } = require("./app");

// This is the port number the backend runs on.
// If there is no PORT in the .env file, it uses 3000.
const port = Number(process.env.PORT || 3000);

// This creates the Express app from app.js.
const app = createApp();

// This starts the backend server.
// When this is running, the app is available at http://localhost:3000.
app.listen(port, () => {
  console.log(`AI Email Reply Assistant API running at http://localhost:${port}`);
});