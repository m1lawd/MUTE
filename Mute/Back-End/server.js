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

// Get Podcast Details and Episodes from Apple
app.get("/api/podcasts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate podcast ID
    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    // Build Apple Lookup URL
    const params = new URLSearchParams({
      id,
      entity: "podcastEpisode",
      limit: "50",
      country: "us",
    });

    const url = `https://itunes.apple.com/lookup?${params}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Apple API Error: ${response.status}`);
    }

    const data = await response.json();

    const results = data.results || [];

    // Separate podcast information from episodes
    const podcast = results.find(
      (item) => item.wrapperType === "track" && item.kind === "podcast",
    );

    const episodes = results.filter(
      (item) => item.wrapperType === "podcastEpisode",
    );

    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    res.json({
      success: true,
      podcast,
      episodes,
    });
  } catch (error) {
    console.error("Podcast Details Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch podcast details",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Mute server is running on http://localhost:${PORT}`);
});
