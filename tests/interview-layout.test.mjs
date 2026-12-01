import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {QUESTIONS} from '../public/interviews.js';
import {ROOMS} from '../public/rooms-data.js';
const css=readFileSync('public/styles.css','utf8');
const app=readFileSync('public/app.js','utf8');
test('all 5 questions remain present, last is workplace problem',()=>{
 assert.equal(QUESTIONS.length,5);
 assert.equal(QUESTIONS[4][0],'problems');
 assert.ok(QUESTIONS[4][1].includes('Schwierigkeiten'));
 for(const room of Object.values(ROOMS))for(const person of room.people)
  assert.ok(room.interviews[person.id]?.answers?.problems?.text?.length>20,person.id);
});
test('all five questions share the same style, with asked-state violet and scroll support',()=>{
 assert.doesNotMatch(css,/workplace-question/);
 assert.doesNotMatch(app,/workplace-question/);
 assert.match(css,/\.story-choice\.asked\{[^}]*background:#e8d9ff;[^}]*color:#24173b;/s);
 assert.match(css,/\.story-choice\{[^}]*background:#303d68;[^}]*color:#f6f9ff;/s);
 assert.match(css,/\.dialog\s*\{[^}]*-webkit-overflow-scrolling:touch/s);
 assert.match(app,/scrollTop=0/);
 assert.ok(app.includes('im Gesprächsfenster nach unten scrollen'));
});
