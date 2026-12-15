import {verified} from './source.js';

// The remote atlas remains the fallback. A row binds one complete local tile
// to the precise atlas tile whose group IDs and order it preserves.
const index = {path:'buildings.json',bytes:331074};
const digest = 'ffc22db14fe7833ccb0a2d712fa12a18f5887bcdbb619ea73eed335e3a86d537';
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
