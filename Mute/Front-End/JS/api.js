const API_URL = "http://localhost:3000";

async function checkAPI() {
  try {
    const response = await fetch(`${API_URL}/api/health`);

    const data = await response.json();

    console.log("Backend response:", data);
  } catch (error) {
    console.error("Could not connect to Backend:", error);
  }
}

checkAPI();
