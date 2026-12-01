import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';

const html=readFileSync('public/ue2.html','utf8');
const js=readFileSync('public/ue2-app.js','utf8');
const css=readFileSync('public/ue2.css','utf8');
const index=readFileSync('public/index.html','utf8');
// Only evaluate static declarations of this local, audited source. No DOM/browser functions execute.
const dataSource=js.slice(js.indexOf('const QUIZ=['),js.indexOf('const keys=['));
const data=Function(`${dataSource}\nreturn {QUIZ,E1,E2,E1_LABELS,E2_LABELS,STAGES};`)();
const {QUIZ,E1,E2,E1_LABELS,E2_LABELS,STAGES}=data;

test('UE2 links into the original application without removing UE1 rooms',()=>{
 assert.match(index,/href="ue2\.html"/);
 assert.match(html,/href="index\.html"/);
 assert.ok(existsSync('public/assets/einkauf-raum.webp'));
 assert.match(html,/id="ue2Canvas"/);assert.match(html,/id="ue2Pad"/);
 assert.match(js,/keydown/);assert.match(js,/pointerdown/);assert.match(js,/setPointerCapture/);assert.match(js,/requestAnimationFrame/);
 assert.match(css,/@media\(max-width:620px\)/);
});
test('5 curriculum-based quiz questions and four E1 stations',()=>{
 assert.equal(QUIZ.length,5);
 assert.equal(E1.length,4);
 assert.ok(QUIZ.every(q=>q.options.length===3&&q.correct>=0&&q.correct<3&&q.explain));
 assert.deepEqual(E1.map(s=>s.station),['Auftragstafel','Lagerterminal','Disposition','Bedarfsliste']);
 assert.ok(E1.some(s=>s.lead.includes('180')));
 assert.ok(E1.some(s=>s.lead.includes('60')));
 assert.ok(E1.some(s=>s.success.includes('120')));
 assert.deepEqual(E1_LABELS,['Auftragsmenge erfassen','Lagerbestand prüfen','Keinen Nachkauf vermerken','Fehlmenge berechnen','Bedarfsliste abschließen']);
});
test('E2 has eight decision stations, deviations, corrective loops, fair alternative and paper first',()=>{
 assert.equal(E2.length,8);
 assert.equal(E2_LABELS.length,11);
 assert.ok(E2.some(s=>s.lead.includes('102')&&s.lead.includes('120')),'Order correction');
 assert.ok(E2.some(s=>s.lead.includes('Donnerstag')),'Delivery deviation');
 assert.ok(E2.some(s=>s.lead.includes('FairWear')&&s.lead.includes('BudgetTex')),'Supplier comparison');
 assert.ok(E2.some(s=>s.success.includes('84 €')),'Cost tradeoff');
 assert.ok(js.includes('Sind Sie wirklich sicher?'));
 assert.ok(js.includes('Letzte Entscheidung: Hilfeschema öffnen?'));
 assert.ok(js.includes('alleine auf Papier'));
 assert.ok(js.includes('Draggable')||js.includes('draggable="${!inUse.has(i)}"'));
 assert.ok(js.includes("e.dataTransfer.setData('text/plain'"));
 assert.ok(js.includes('Jetzt ein leeres BPMN-Feld antippen'));
});
test('existing Netlify progress compatible: <= 135 choices and valid identifiers',()=>{
 const ids=[...QUIZ.map((_,i)=>`ue-two-quiz-${'abcde'[i]}`),...E1.map(s=>s.id),'ue-two-intro-bpmn',...E2.map(s=>s.id),'ue-two-paper','ue-two-order-help'];
 assert.equal(new Set(ids).size,ids.length);
 assert.ok(ids.every(x=>/^[a-z-]{1,28}$/.test(x)));
 assert.ok(ids.length+100<=135,'100 interview answers plus UE2 milestones fit saved choice quota');
 assert.ok(js.includes('cp-progress')&&js.includes('/api/progress')&&js.includes('/api/auth'));
 assert.match(readFileSync('netlify/lib/shared.mjs','utf8'),/epoch/);
 assert.deepEqual(STAGES.map(s=>s.id),['quiz','e1','map','e2','paper']);
});
test('teacher BPMN solutions are not linked to student app and the helper remains unfilled',()=>{
 assert.ok(existsSync('public/assets/e2-bpmn-strukturhilfe.svg'));
 const helpSvg=readFileSync('public/assets/e2-bpmn-strukturhilfe.svg','utf8');
 assert.match(helpSvg,/Tätigkeit 01/);
 assert.ok(!helpSvg.includes('Angebote vergleichen'), 'SVG must not contain filled solution terms');
 assert.ok(!html.includes('.drawio'));
 assert.ok(!js.includes('.drawio'));
});
