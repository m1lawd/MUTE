// ========================================
// MUTE - EXPLORE
// ========================================

// CONFIGURATION
// ========================================

// Initial catalog storefront.
// Change this to "de" for Germany, for example.

const APPLE_COUNTRY = "us";

const API_BASE_URL = "http://localhost:3000";
const TOP_PODCASTS_URL = `${API_BASE_URL}/api/podcasts/top`;
const APPLE_SEARCH_URL = "https://itunes.apple.com/search";

// SELECT ELEMENTS
// ========================================

const searchInput = document.querySelector("#podcast-search");
const clearButton = document.querySelector("#search-clear");

const podcastGrid = document.querySelector("#podcast-grid");
const sectionTitle = document.querySelector("#podcast-section-title");
const podcastStatus = document.querySelector("#podcast-status");

const podcastMessage = document.querySelector("#podcast-message");
const retryButton = document.querySelector("#podcast-retry");

// STATE
// ========================================

let topPodcasts = [];
let searchTimeout = null;
let searchController = null;

// ========================================
// UI HELPERS
// ========================================

function setLoading(message) {
  podcastGrid.replaceChildren();

  podcastMessage.hidden = true;
  retryButton.hidden = true;

  podcastStatus.textContent = message;
}

function showMessage(message, showRetry = false) {
  podcastGrid.replaceChildren();

  podcastMessage.textContent = message;
  podcastMessage.hidden = false;

  retryButton.hidden = !showRetry;

  podcastStatus.textContent = "";
}

// ========================================
// CREATE PODCAST CARD
// ========================================

function createPodcastCard(podcast) {
  const card = document.createElement("a");

  card.className = "podcast-card";

  card.href = podcast.url || "#";
  card.target = "_blank";
  card.rel = "noopener noreferrer";

  // ARTWORK

  const artwork = document.createElement("div");

  artwork.className = "podcast-card__artwork";

  const image = document.createElement("img");

  image.src = podcast.artwork;
  console.log("Artwork URL:", podcast.artwork);
  image.alt = `${podcast.title} artwork`;
  image.loading = "lazy";

  image.onerror = () => {
    artwork.replaceChildren();
  };

  artwork.appendChild(image);

  // TITLE

  const title = document.createElement("h3");

  title.className = "podcast-card__title";
  title.textContent = podcast.title;

  // ARTIST

  const artist = document.createElement("p");

  artist.className = "podcast-card__artist";
  artist.textContent = podcast.artist;

  // APPEND ELEMENTS

  card.append(artwork, title, artist);

  return card;
}

// ========================================
// RENDER PODCASTS
// ========================================

function renderPodcasts(podcasts) {
  podcastGrid.replaceChildren();

  podcastMessage.hidden = true;
  retryButton.hidden = true;

  if (podcasts.length === 0) {
    showMessage("No podcasts found. Try another search.");
    return;
  }

  const cards = podcasts.map(createPodcastCard);

  podcastGrid.append(...cards);

  podcastStatus.textContent = `${podcasts.length} podcasts`;
}

// ========================================
// LOAD TOP PODCASTS
// ========================================

async function loadTopPodcasts() {
  sectionTitle.textContent = "Top podcasts";

  setLoading("Loading podcasts...");

  try {
    const response = await fetch(TOP_PODCASTS_URL);

    if (!response.ok) {
      throw new Error("Unable to load top podcasts.");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Backend failed to load podcasts.");
    }

    const results = data.results?.feed?.results || [];

    topPodcasts = results.map((podcast) => ({
      id: podcast.id,
      title: podcast.name,
      artist: podcast.artistName,
      artwork: podcast.artworkUrl100,
      url: podcast.url,
      genre: podcast.genres?.[0]?.name || "Podcast",
    }));

    renderPodcasts(topPodcasts);
  } catch (error) {
    console.error("Top Podcasts error:", error);

    showMessage(
      "Couldn't load podcasts. Check your connection and try again.",
      true,
    );
  }
}
// ========================================
// SEARCH PODCASTS
// ========================================

async function searchPodcasts(term) {
  if (searchController) {
    searchController.abort();
  }

  searchController = new AbortController();

  const params = new URLSearchParams({
    term: term,
    media: "podcast",
    entity: "podcast",
    limit: "24",
    country: APPLE_COUNTRY,
  });

  const url = `${APPLE_SEARCH_URL}?${params.toString()}`;

  setLoading("Searching podcasts...");

  try {
    const response = await fetch(url, {
      signal: searchController.signal,
    });

    if (!response.ok) {
      throw new Error("Podcast search failed.");
    }

    const data = await response.json();

    const results = data.results || [];

    const podcasts = results.map((podcast) => ({
      id: podcast.collectionId,
      title: podcast.collectionName || podcast.trackName,
      artist: podcast.artistName,
      artwork: podcast.artworkUrl600 || podcast.artworkUrl100,
      url: podcast.trackViewUrl,
      genre: podcast.primaryGenreName || podcast.genres?.[0] || "Podcast",
    }));

    renderPodcasts(podcasts);
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    console.error("Podcast search error:", error);

    showMessage("Something went wrong. Please try again.", true);
  }
}

// ========================================
// SEARCH INPUT
// ========================================

function handleSearch() {
  const term = searchInput.value.trim();

  clearButton.hidden = term.length === 0;

  clearTimeout(searchTimeout);

  if (term.length === 0) {
    if (searchController) {
      searchController.abort();
      searchController = null;
    }

    sectionTitle.textContent = "Top podcasts";

    renderPodcasts(topPodcasts);

    return;
  }

  sectionTitle.textContent = "Search results";

  searchTimeout = setTimeout(() => {
    searchPodcasts(term);
  }, 450);
}

searchInput.addEventListener("input", handleSearch);

// ========================================
// CLEAR SEARCH
// ========================================

clearButton.addEventListener("click", () => {
  searchInput.value = "";

  handleSearch();

  searchInput.focus();
});

// ========================================
// RETRY
// ========================================

retryButton.addEventListener("click", () => {
  const term = searchInput.value.trim();

  if (term) {
    searchPodcasts(term);
  } else {
    loadTopPodcasts();
  }
});

// ========================================
// INITIALIZE
// ========================================

loadTopPodcasts();
