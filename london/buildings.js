import {verified} from './source.js';

// The remote atlas remains the fallback. A row binds one complete local tile
// to the precise atlas tile whose group IDs and order it preserves.
const index = {path:'buildings.json',bytes:331189};
const digest = '037b818d5ec1b5b98d4174af1b1d0b2bc634e5850a199cc890c710801c825adc';
let catalogue;

export async function buildingJob(original) {
  if (original.status!=='base' || original.kind!=='buildings') return original;
  if (!catalogue) catalogue = verified(index,digest).then(JSON.parse).catch(error => {
    catalogue = null;
    throw error;
  });
  const tile = (await catalogue)[original.id];
  if (!tile || tile.atlasSha!==original.sha) return original;
  // Keep the viewer's visibility claims. Only the source hash and number
  // of building profiles change between these two versions of the tile.
  const file = {path:'buildings/'+original.id+'/scene.js',bytes:tile.bytes};
  return {...original,file,sha:tile.sha,profiles:tile.profiles};
}
