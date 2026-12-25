import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// Allow requests from our Front-End
app.use(
  cors({
    origin: "http://127.0.0.1:5500",
  }),
);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    app: "Mute",
    message: "API is running",
    version: "1.0.0",
  });
});

// Get Top Podcasts from Apple
app.get("/api/podcasts/top", async (req, res) => {
  try {
    const response = await fetch(
      "https://rss.marketingtools.apple.com/api/v2/us/podcasts/top/50/podcasts.json",
    );

    if (!response.ok) {
      throw new Error(`Apple API Error: ${response.status}`);
    }

    const data = await response.json();

    res.json({
      success: true,
      results: data,
    });
  } catch (error) {
    console.error("Top Podcasts Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch top podcasts",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Mute server is running on http://localhost:${PORT}`);
});
