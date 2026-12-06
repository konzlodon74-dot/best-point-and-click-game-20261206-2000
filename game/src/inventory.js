// inventory.js - items the keeper carries and the use-item puzzle rules.
export const ITEMS = {
  sardine: { id: 'sardine', name: 'Sardine Tin', desc: 'A tin of sardines. Miso has opinions about these.' },
  wrench: { id: 'wrench', name: 'Rusty Wrench', desc: 'A rusty wrench, still good for stubborn bolts.' },
  key: { id: 'key', name: 'Brass Key', desc: 'A heavy brass key, warm from the sun-warmed stones.' },
};

export function newInventory() {
  return ['sardine', 'wrench'];
}

export function hasItem(inv, id) { return inv.includes(id); }
export function addItem(inv, id) { if (!inv.includes(id)) inv.push(id); }
export function removeItem(inv, id) {
  const i = inv.indexOf(id);
  if (i >= 0) inv.splice(i, 1);
}

// Returns a result object describing what happened when itemId is used on hotspotId.
export function useItemOn(itemId, hotspotId, state) {
  if (itemId === 'sardine' && hotspotId === 'cat') {
    return { ok: true, consume: 'sardine', flag: 'fedCat', line: 'Miso devours the sardines, then bats a Brass Key out from under the crate. Clever cat.' };
  }
  if (itemId === 'key' && hotspotId === 'door') {
    return { ok: true, flag: 'doorOpen', line: 'The brass key turns with a deep clunk. The Lantern Door swings open.' };
  }
  if (itemId === 'wrench' && hotspotId === 'drum') {
    return { ok: true, flag: 'lanternLit', line: 'You crack the drum seal and fill the lantern reservoir. One spark later, Gullrock Light burns bright.' };
  }
  return { ok: false, line: 'That does not work here.' };
}
