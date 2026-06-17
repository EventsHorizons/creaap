/** Persists discover deck position between tab switches (session only). */
let discoverCardIndex = 0;

export function getDiscoverIndex() {
  return discoverCardIndex;
}

export function setDiscoverIndex(index: number) {
  discoverCardIndex = Math.max(0, index);
}
