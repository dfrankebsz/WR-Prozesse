import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ROOMS,ROOM_ORDER,ALL_MISSION_IDS,ALL_PEOPLE,ALL_OBJECTS,ALL_CLUES,ALL_CHECK_IDS} from '../public/rooms-data.js';
import {QUESTIONS} from '../public/interviews.js';
import {MISSIONS,CLUES,cleanProgress} from '../netlify/lib/shared.mjs';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const app=readFileSync('public/app.js','utf8'),html=readFileSync('public/index.html','utf8');
test('five uniquely identified departments, 4 people, exactly 2 inspectable things, 6 missions',()=>{
 assert.deepEqual(ROOM_ORDER,['einkauf','vertrieb','personal','buchhaltung','produktion']);
 assert.equal(ALL_PEOPLE.length,20);assert.equal(ALL_OBJECTS.length,10);assert.equal(ALL_MISSION_IDS.length,30);
 assert.equal(new Set(ALL_MISSION_IDS).size,30);assert.deepEqual(MISSIONS,ALL_MISSION_IDS);
 for(const id of ROOM_ORDER){const r=ROOMS[id];assert.equal(r.people.length,4);assert.equal(r.objects.length,2);assert.equal(r.missions.length,6);assert.equal(r.jobRoles.length,3);assert.equal(r.jobTasks.length,3);assert.equal(r.slide,6+ROOM_ORDER.indexOf(id));assert.equal(r.categories.length,5);assert.equal(Object.keys(r.interviews).length,4);assert.equal(Object.keys(r.hints).length,5);
  for(const p of r.people)assert.ok(r.interviews[p.id],p.id);
  for(const m of r.missions){assert.ok(m.label&&m.question&&m.success);if(['single','multi'].includes(m.type)){assert.ok(m.options.length>=3);assert.ok(m.correct!==undefined);assert.ok(m.type==='multi'?m.correct.every(i=>i>=0&&i<m.options.length):m.correct>=0&&m.correct<m.options.length)}if(m.type==='order')assert.equal(m.options.length,3);}
  for(const [key,items] of Object.entries(r.hints))assert.ok(items.every(([l,v])=>l&&v),key);
 }
});
test('all rooms permit interviews plus individual supplemental documents',()=>{
 assert.equal(QUESTIONS.length,5);
 assert.equal(CLUES.length,new Set(CLUES).size);
 assert.ok(ALL_OBJECTS.every(o=>o.text.length>50&&o.tip.length>30));
 assert.ok(ALL_PEOPLE.every(p=>p.face&&p.approach));
 assert.ok(app.includes('data-question'));assert.ok(app.includes("?'gefragt':'neu'"));
 assert.ok(app.includes('switchRoom'));assert.ok(html.includes('id="roomNav"'));assert.ok(html.includes('id="objectList"'));
});
test('room specific progress survives cleaning and teacher storage accepts full cohort activity',()=>{
 let data={completed:ALL_MISSION_IDS,checked:ALL_CHECK_IDS,clues:Object.keys(ALL_CLUES),choices:{},room:'produktion',homeRoom:'personal'};
 for(const p of ALL_PEOPLE)for(const [q] of QUESTIONS)data.choices[`ask-${p.id}-${q}`]='done';
 const clean=cleanProgress(data);assert.equal(clean.completed.length,30);assert.equal(clean.checked.length,25);assert.equal(clean.clues.length,30);assert.equal(Object.keys(clean.choices).length,100);assert.equal(clean.room,'produktion');assert.equal(clean.homeRoom,'personal');
});
test('Netlify deployment configuration and teacher code remain integrated',()=>{
 assert.ok(readFileSync('netlify.toml','utf8').includes('command = "npm run build"'));
 assert.ok(readFileSync('netlify/functions/admin.mjs','utf8').includes('TEACHER_ACCESS_CODE'));
 assert.ok(readFileSync('netlify/functions/progress.mjs','utf8').includes('cleanProgress'));
 assert.ok(html.includes('mobilePad'));
});

test('all 20 employees have the workplace question and five conflicts are covered',async()=>{
 const {WORKPLACE_PROBLEMS,SCRIPT_CONFLICTS}=await import('../public/workplace-problems.js');
 assert.equal(Object.keys(WORKPLACE_PROBLEMS).length,20);
 assert.equal(Object.keys(SCRIPT_CONFLICTS).length,5);
 assert.equal(QUESTIONS.at(-1)[0],'problems');
 const found=new Set();let internal=0;
 for(const id of ROOM_ORDER){for(const [person,dialogue] of Object.entries(ROOMS[id].interviews)){
  const d=WORKPLACE_PROBLEMS[person];assert.ok(d?.text?.length>80,person);
  assert.equal(dialogue.answers.problems.text,d.text);
  if(d.conflict) {assert.ok(SCRIPT_CONFLICTS[d.conflict]);found.add(d.conflict)}else internal++;
 }}
 assert.deepEqual([...found].sort(),Object.keys(SCRIPT_CONFLICTS).sort());
 assert.ok(internal>=4,'some interview partners should discuss everyday difficulties');
 assert.ok(app.includes('QUESTIONS.length} Fragen'));
});
