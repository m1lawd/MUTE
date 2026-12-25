// Apple از JSONP پشتیبانی می‌کند، پس بدون سرور و بدون مشکل CORS کار می‌کند
let count = 0;

function get(path) {
  return new Promise((resolve, reject) => {
    const name = `muteCallback${count++}`;
    const script = document.createElement("script");
    const done = () => { clearTimeout(timer); script.remove(); window[name] = () => delete window[name]; };
    const fail = () => { done(); reject(new Error("Apple did not respond")); };
    const timer = setTimeout(fail, 12000);
    window[name] = (data) => { done(); resolve(data.results); };
    script.onerror = fail;
    script.src = `https://itunes.apple.com/${path}&callback=${name}`;
    document.head.append(script);
  });
}

export async function searchShows(term) {
  const found = await get(`search?media=podcast&limit=30&term=${encodeURIComponent(term)}`);
  return found.map((p) => ({ id: p.collectionId, title: p.collectionName, author: p.artistName, art: p.artworkUrl600 }));
}

export async function getEpisodes(id) {
  const found = await get(`lookup?id=${id}&entity=podcastEpisode&limit=100`);
  return found.filter((e) => e.wrapperType === "podcastEpisode" && e.episodeUrl);
}
