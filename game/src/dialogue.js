// dialogue.js - spoken lines; Miso the cat remembers what the keeper did.
export function catLine(state) {
  const f = state.flags;
  if (f.ended) return 'Miso curls up in the bow of the boat. "Mrrp." (Translation: home before dawn.)';
  if (f.lanternLit) return 'Miso watches the beam sweep the water. "Mrrrow." (Translation: you did it, keeper.)';
  if (f.fedCat && f.hasKey) return 'Miso remembers the sardines and purrs. "Mrrp." (Translation: the key is yours now, fair trade.)';
  if (f.fedCat) return 'Miso remembers the sardines and nudges the crate. Something brass glints underneath...';
  if (f.metCat) return 'Miso remembers you, keeper. "Mrrrow?" (Translation: still no sardines? A cat can wait. Barely.)';
  return 'Miso the lighthouse cat regards you from the crate. "Mrrp?" (Translation: state your business, keeper.)';
}

export function hotspotLine(id, state) {
  const f = state.flags;
  switch (id) {
    case 'cat': return catLine(state);
    case 'door': return f.doorOpen ? 'The Lantern Door stands open. Warm light spills down the steps.' : 'The Lantern Door is locked tight. A heavy brass keyhole gleams.';
    case 'drum': return f.lanternLit ? 'The oil drum sits empty and satisfied. The lantern above burns steady.' : 'A full oil drum. The seal is rusted shut; a wrench would open it.';
    case 'boat': return f.ended ? 'The rowboat rides the tide toward the village lights.' : (f.lanternLit ? 'The lantern is lit and the tide is right. Time to row home.' : 'The rowboat waits, but you cannot leave Gullrock dark. Light the lantern first.');
    case 'key': return 'A Brass Key, dropped by a grateful cat. You take it.';
    default: return '';
  }
}

export function speakerFor(id) {
  return id === 'cat' ? 'Miso' : 'Keeper Rowan';
}
