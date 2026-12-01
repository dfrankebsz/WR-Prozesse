import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {ROOMS,ROOM_ORDER,ALL_MISSION_IDS,ALL_PEOPLE,ALL_OBJECTS} from '../public/rooms-data.js';

const roots = new Set();
test('fünf tatsächlich verschiedene, vorhandene Räume',()=>{
 assert.equal(ROOM_ORDER.length,5);
 const signatures=[];
 for(const id of ROOM_ORDER){
  const r=ROOMS[id];
  assert.ok(existsSync('public/'+r.image),'missing '+id);
  const raw=readFileSync('public/'+r.image);
  signatures.push(createHash('sha256').update(raw).digest('hex'));
  assert.ok(raw.byteLength>90000,id+' too small');
  assert.equal(r.people.length,4);
  assert.equal(r.objects.length,2);
  assert.equal(r.missions.length,6);
  assert.ok(r.name);
 }
 assert.equal(new Set(signatures).size,5,'duplicated room image');
});
test('eindeutige Mitarbeiter- und Dokumentpunkte in den Fachräumen',()=>{
 const coords = [];
 for(const id of ROOM_ORDER){
  const r=ROOMS[id];
  for(const p of r.people){
   assert.ok(p.x>0&&p.x<1586&&p.y>0&&p.y<992);
   assert.ok(p.approach.x>=450 && p.approach.x<=1200);
   assert.ok(p.approach.y>=410 && p.approach.y<=850);
   assert.ok(r.interviews[p.id],p.id+' missing dialogue');
   if(p.portrait){
    assert.ok(existsSync('public/'+p.portrait),p.portrait+' missing');
    const sz=readFileSync('public/'+p.portrait).byteLength;
    assert.ok(sz>3000, 'portrait too small');
   }else{
    assert.ok(p.face && p.hit, 'V8 image-backed person must have face and click region');
   }
  }
  for(const o of r.objects){
   assert.ok(o.x>0&&o.x<1586&&o.y>0&&o.y<992);
   assert.ok(o.approach.x>=450 && o.approach.x<=1200);
   assert.ok(o.approach.y>=410 && o.approach.y<=850);
   assert.ok(o.text.length>60);
  }
  coords.push(r.people.map(p=>`${p.x},${p.y}`).join('|'));
 }
 assert.equal(new Set(coords).size,5,'all departments have same person layout');
 assert.equal(ALL_PEOPLE.length,20);
 assert.equal(ALL_OBJECTS.length,10);
 assert.equal(ALL_MISSION_IDS.length,30);
});
test('Interviews, Aufgaben und neue Portraitanzeige vorhanden',()=>{
 const app=readFileSync('public/app.js','utf8');
 assert.ok(app.includes('portraitImages'));
 assert.ok(app.includes('QUESTIONS.map'));
 assert.ok(app.includes("?'gefragt':'neu'"));
 assert.ok(app.includes('openObject(id)'));
 assert.ok(app.includes('openMission(id)'));
});
