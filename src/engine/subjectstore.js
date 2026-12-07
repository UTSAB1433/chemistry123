// ============ which store records an answer ============
/**
 * Every subject has its own mastery store, but the question card is shared.
 * Rather than making the card import each subject (and create a cycle), the
 * subject views register their store here and the card asks for it by subject id.
 */
const stores = new Map();

export function registerStore(subject, store) {
  stores.set(subject, store);
  return store;
}

export const storeFor = (subject) => stores.get(subject) || null;
