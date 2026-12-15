// Chatter catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Basic","cents":0,"features":["Post and reply","Follow topics","One space"]},{"id":"plus","label":"Chatter Blue","cents":900,"features":["Everything in Basic","Longer posts","Spaces Pro"]},{"id":"studio","label":"Verified Org","cents":1900,"features":["Everything in Blue","Team accounts","Analytics dashboard"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Thread Count", artist: "Loop Theory", album: "Signal Path", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Main Character", artist: "Echo Chamber", album: "Signal Path", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Ratio", artist: "Vermillion Kit", album: "Timeline", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Thread Count (Slowed)", artist: "Loop Theory", album: "Signal Path", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Main Character (Live)", artist: "Echo Chamber", album: "Signal Path", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Ratio (Remix)", artist: "Vermillion Kit", album: "Timeline", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Loop Theory", album: "Signal Path", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "Echo Chamber", album: "Signal Path", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Vermillion Kit", album: "Timeline", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Loop Theory", album: "Signal Path", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Main Character — Extended", artist: "Echo Chamber", album: "Signal Path", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Ratio — Deluxe Mix", artist: "Vermillion Kit", album: "Timeline", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Night shift", place: "Trending", alt: "City lights in the rain" },
  { id: 'shore', title: "Deep focus", place: "Trending", alt: "A dark mountain ridge at night" },
  { id: 'ridge', title: "Signal found", place: "Trending", alt: "Neon sign glowing in fog" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
