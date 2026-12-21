export function progress(scroll: number, bottom: number, viewport: number) {
  const distance = bottom - viewport;
  if (distance <= scroll + 1) return 100;
  return Math.max(0, Math.floor(100 * scroll / distance));
}

export function shareData(location: string, title: string) {
  const { origin, pathname } = new URL(location);
  const url = origin + pathname;
  const encoded = encodeURIComponent(url);
  return {
    url,
    links: {
      LinkedIn: "https://www.linkedin.com/sharing/share-offsite/?url=" + encoded,
      X: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(title) + "&url=" + encoded,
      WhatsApp: "https://wa.me/?text=" + encodeURIComponent(title + " " + url),
    },
  };
}
