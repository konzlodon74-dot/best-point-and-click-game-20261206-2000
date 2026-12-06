// world.js - scene data, hotspots, and story state for The Lantern Keeper's Cat.
export const WORLD = {
  width: 1280,
  height: 720,
  groundY: 560,
  keeperStart: { x: 300, y: 560 },
  catPos: { x: 880, y: 585 },
};

export const HOTSPOTS = [
  { id: 'cat', name: 'Miso the Cat', x: 838, y: 520, w: 110, h: 95, walkX: 800, verb: 'Talk to' },
  { id: 'door', name: 'Lantern Door', x: 470, y: 300, w: 120, h: 260, walkX: 520, verb: 'Open' },
  { id: 'drum', name: 'Oil Drum', x: 1080, y: 470, w: 95, h: 110, walkX: 1040, verb: 'Look at' },
  { id: 'boat', name: 'Rowboat', x: 90, y: 480, w: 190, h: 110, walkX: 220, verb: 'Board' },
  { id: 'key', name: 'Brass Key', x: 860, y: 600, w: 60, h: 40, walkX: 830, verb: 'Take' },
];

export function newState() {
  return {
    keeper: { x: WORLD.keeperStart.x, y: WORLD.keeperStart.y, targetX: null, facing: 1, walking: false },
    flags: { metCat: false, fedCat: false, hasKey: false, doorOpen: false, lanternLit: false, ended: false, talkedCount: 0 },
    dialogue: 'Night is falling on Gullrock Light. The lantern must shine before the tide turns.',
    speaker: 'Keeper Rowan',
    hover: null,
    selectedItem: null,
    pendingAction: null,
    time: 0,
  };
}
