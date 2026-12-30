// Load covers through a proxy, resized to the size we need
export const cover = (url, size) =>
  url
    ? `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${size}&h=${size}&output=webp`
    : "";
