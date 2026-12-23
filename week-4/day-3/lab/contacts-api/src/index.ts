// Load environment variables from the .env file.
import "dotenv/config";
import app from "./app.js";

// Use the PORT value from the environment, or 3000 if it is not provided.
const port = Number(process.env.PORT) || 3000;

// Start the server and display the port it is running on.
app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
