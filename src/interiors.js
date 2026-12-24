// Interior aggregate: hex transit tunnel (corridor.js), control room (controlroom.js)
// and observation terrace (terrace.js). The three modules share one continuous anchor
// chain along the camera path: z -598..-790 tunnel, -831..-1016 control room,
// -1016..-1262 terrace. Order matters only for readability; geometry is disjoint.
import { kurCorridor } from './corridor.js';
import { kurControlRoom } from './controlroom.js';
import { kurTerrace } from './terrace.js';

export function kurInteriors(parent, T, MAT) {
  const corridor = kurCorridor(parent, T, MAT);
  const control = kurControlRoom(parent, T, MAT);
  const terrace = kurTerrace(parent, T, MAT);
  return { corridor, control, terrace };
}
