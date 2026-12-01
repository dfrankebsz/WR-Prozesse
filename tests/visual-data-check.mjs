import {ROOMS,ROOM_ORDER,ALL_PEOPLE,ALL_OBJECTS,ALL_MISSION_IDS} from '../public/rooms-data.js';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';

assert.deepEqual(ROOM_ORDER,['einkauf','vertrieb','personal','buchhaltung','produktion']);
assert.equal(ALL_PEOPLE.length,20);
assert.equal(ALL_OBJECTS.length,10);
assert.equal(ALL_MISSION_IDS.length,30);
for (const roomId of ROOM_ORDER){
 const r=ROOMS[roomId];
 assert.equal(r.people.length,4);assert.equal(r.objects.length,2);assert.equal(r.missions.length,6);
 assert.equal(Object.keys(r.interviews).length,4);
 const bytes=readFileSync(`public/assets/${roomId}-raum.webp`);
 assert.equal(bytes.subarray(8,12).toString('ascii'),'WEBP');
 assert.ok(bytes.length>250000,`image ${roomId} seems too small`);
 for (const p of [...r.people,...r.objects]){
  assert.ok(p.x>0&&p.x<1672&&p.y>0&&p.y<941,`${roomId}: hotspot ${p.id} not on image`);
  assert.ok(p.approach.x>=450&&p.approach.x<=1200,`${roomId}: approach x for ${p.id}`);
  assert.ok(p.approach.y>=410&&p.approach.y<=850,`${roomId}: approach y for ${p.id}`);
 }
 for (const p of r.people)assert.ok(r.interviews[p.id],`${roomId}: missing interview ${p.id}`);
 console.log(`${roomId}: 4 Personen + 2 Bildobjekte + 6 Mini-Missionen + aktuelles Bild OK (${bytes.length} Bytes)`);
}
