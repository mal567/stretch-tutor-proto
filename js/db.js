// Tiny IndexedDB layer. All data stays on the device.
// Keys: 'roster' -> [{ id, name, year, created }], 'state:<id>' -> per-child
// state. Legacy key 'state' (single-profile prototype) is migrated on first load.

const DB_NAME = 'stretch-proto';
const STORE = 'kv';

export async function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(STORE); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx(mode, fn) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    const req = fn(store);
    t.oncomplete = () => resolve(req?.result);
    t.onerror = () => reject(t.error);
  });
}

export async function loadRoster() {
  try { return (await tx('readonly', (st) => st.get('roster'))) || []; } catch { return []; }
}

export async function saveRoster(roster) {
  await tx('readwrite', (st) => st.put(roster, 'roster'));
}

export async function loadState(id) {
  try {
    const key = id ? `state:${id}` : 'state';
    return (await tx('readonly', (st) => st.get(key))) || null;
  } catch { return null; }
}

export async function saveState(state) {
  const key = state.child && state.child.id ? `state:${state.child.id}` : 'state';
  await tx('readwrite', (st) => st.put(state, key));
}

export async function clearAll(id) {
  if (id) {
    await tx('readwrite', (st) => st.delete(`state:${id}`));
    const roster = await loadRoster();
    await saveRoster(roster.filter((c) => c.id !== id));
  } else {
    await tx('readwrite', (st) => st.clear());
  }
}

// One-time migration: legacy single-profile state -> roster + per-child key.
// Returns the roster (existing or newly migrated).
export async function migrateLegacy() {
  const roster = await loadRoster();
  if (roster.length) return roster;
  const legacy = await loadState();
  if (!legacy || !legacy.child) return roster;
  const id = legacy.child.id || `c${Date.now().toString(36)}`;
  legacy.child.id = id;
  const entry = { id, name: legacy.child.name, year: legacy.child.year, created: legacy.child.created || Date.now() };
  await tx('readwrite', (st) => st.put(legacy, `state:${id}`));
  await tx('readwrite', (st) => st.delete('state'));
  await saveRoster([entry]);
  return [entry];
}
