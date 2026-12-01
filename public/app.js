import { ROOMS,ROOM_ORDER,ALL_MISSION_IDS,ALL_CHECK_IDS,ALL_CLUES,ALL_PEOPLE,QUESTIONS } from './rooms-data.js';
import { OUTFITS,CLUE_NAMES as LEGACY_CLUES } from './adventure-data.js';
const CLUE_NAMES={...LEGACY_CLUES,...ALL_CLUES};
let roomId=ROOM_ORDER.includes(localStorage.getItem('cp-room'))?localStorage.getItem('cp-room'):'einkauf';
let active=ROOMS[roomId], STATIONS=active.missions,PEOPLE=active.people,HOTSPOTS=[...active.people,...active.objects],CATEGORIES=active.categories,SCRIPT_HINTS=active.hints,INTERVIEWS=active.interviews,JOB_ROLES=active.jobRoles,JOB_TASKS=active.jobTasks;
const $ = id => document.getElementById(id);
const esc = val => String(val??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const WIDTH=1672, HEIGHT=941;
const knownClues=Object.keys(CLUE_NAMES);
const askKey=(personId,question)=>`ask-${personId}-${question}`;
const askedCount=personId=>QUESTIONS.filter(([q])=>progress.choices[askKey(personId,q)]==='done').length;

const defaultProgress=()=>({completed:[],checked:[],clues:[],choices:{},outfit:'classic',position:{x:767,y:766},room:roomId,homeRoom:localStorage.getItem('cp-home')||roomId,epoch:'',xp:0,coins:0});
function cleanProgress(raw){
 const d=defaultProgress();if(!raw||typeof raw!=='object')return d;
 d.completed=[...new Set((Array.isArray(raw.completed)?raw.completed:[]).filter(id=>ALL_MISSION_IDS.includes(id)))];
 d.checked=[...new Set((Array.isArray(raw.checked)?raw.checked:[]).filter(id=>ALL_CHECK_IDS.includes(id)))];
 d.clues=[...new Set((Array.isArray(raw.clues)?raw.clues:[]).filter(id=>knownClues.includes(id)))];
 d.choices=Object.fromEntries(Object.entries(raw.choices&&typeof raw.choices==='object'&&!Array.isArray(raw.choices)?raw.choices:{}).filter(([key,value])=>/^[a-z-]{1,28}$/.test(key)&&typeof value==='string'&&/^[a-z-]{1,28}$/.test(value)).slice(0,135));
 d.outfit=Object.keys(OUTFITS).includes(raw.outfit)?raw.outfit:'classic';
 d.epoch=typeof raw.epoch==='string'?raw.epoch:'';d.room=ROOM_ORDER.includes(raw.room)?raw.room:roomId;d.homeRoom=ROOM_ORDER.includes(raw.homeRoom)?raw.homeRoom:(localStorage.getItem('cp-home')||'einkauf');
 const x=Number(raw.position?.x),y=Number(raw.position?.y);
 d.position={x:Number.isFinite(x)?Math.max(450,Math.min(1200,x)):767,y:Number.isFinite(y)?Math.max(410,Math.min(845,y)):766};
 d.xp=d.completed.length*75+d.clues.length*9;d.coins=d.completed.length*12+d.clues.length*2;
 return d;
}
let progress=defaultProgress(),role='guest',user=null,device=localStorage.getItem('cp-device')||null;
let dialogOpen=false,dialogLock=false,soundOn=false,audio=null,frame=0,particles=[];
let movementHeld=new Set(),walkTarget=null,queuedStation=null,view={scale:1,offsetX:0,offsetY:0};
const canvas=$('world'),ctx=canvas.getContext('2d'),room=new Image();room.src=active.image;
room.onload=()=>draw();


// Die Porträts werden als gestaltete Interviewmarkierungen an echte Arbeitsbereiche
// gesetzt; keine künstlich über den Hintergrund gemalten Ganzkörperfiguren.
const portraitImages = new Map();
for(const p of ALL_PEOPLE){
 if(!p.portrait) continue;
 const im=new Image();im.src=p.portrait;im.onload=()=>draw();
 portraitImages.set(p.id,im);
}
function beep(success=true){if(!soundOn)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(success?620:220,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(success?920:180,audio.currentTime+.12);gain.gain.setValueAtTime(.075,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17);osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.18)}catch{}}
function showDialog(html,{locked=false}={}){dialogOpen=true;dialogLock=locked;$('dialogBody').innerHTML=html;$('overlay').querySelector('.dialog').scrollTop=0;$('overlay').classList.remove('hidden');$('overlay').setAttribute('aria-hidden','false');$('closeDialog').style.display=locked?'none':'block';movementHeld.clear();setTimeout(()=>$('dialogBody').querySelector('button,input,select')?.focus(),70)}
function closeDialog(){if(dialogLock)return;dialogOpen=false;$('overlay').classList.add('hidden');$('overlay').setAttribute('aria-hidden','true')}
$('closeDialog').onclick=closeDialog;
$('overlay').addEventListener('click',ev=>{if(ev.target===$('overlay'))closeDialog()});
function onboarding(){showDialog(`<span class="mission-badge">CAMPUSPRINT · UNTERNEHMENSABENTEUER</span><h2>Wie möchten Sie das Adventure spielen?</h2><p>Entscheiden Sie sich für die passende Darstellung. Danach wählen Sie die Ihnen zugeteilte Abteilung für die Expertenarbeit aus.</p><div class="device-options"><button class="device-card" data-device="mobile"><span class="device-icon">📱</span><strong>Handy</strong><span>Touch-Steuerkreuz, großer Spielausschnitt</span></button><button class="device-card" data-device="desktop"><span class="device-icon">💻</span><strong>PC / Tablet</strong><span>Maus, Tastatur oder Touch</span></button></div><p class="micro">Gastmodus ist möglich. Mit Schülerkonto können Sie auf anderen Geräten weiterspielen.</p>`,{locked:!device});document.querySelectorAll('[data-device]').forEach(b=>b.onclick=()=>setDevice(b.dataset.device))}
function chooseHomeRoom(){showDialog(`<span class="mission-badge">EXPERTENGRUPPE AUSWÄHLEN</span><h2>Welche Abteilung wurde Ihnen zugeteilt?</h2><p>Starten Sie in Ihrer Expertenabteilung. Sobald Sie deren Skript ausgefüllt haben, können Sie die weiteren Abteilungen erkunden. Sie sind jedoch nie technisch gesperrt.</p><div class="home-room-list">${ROOM_ORDER.map(id=>`<button class="home-room-btn" data-home="${id}"><strong>${esc(ROOMS[id].name)}</strong><small>${esc(ROOMS[id].short)}</small></button>`).join('')}</div>`,{locked:true});document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>{localStorage.setItem('cp-home',b.dataset.home);progress.homeRoom=b.dataset.home;dialogLock=false;closeDialog();switchRoom(b.dataset.home,true)})}
function setDevice(value){device=value;localStorage.setItem('cp-device',value);document.body.classList.toggle('mode-mobile',value==='mobile');document.body.classList.toggle('mode-desktop',value==='desktop');dialogLock=false;closeDialog();resize();renderUI();if(!localStorage.getItem('cp-home'))chooseHomeRoom()}
function showHelp(){showDialog(`<span class="mission-badge">SPIELANLEITUNG</span><h2>CampusPrint entdecken</h2><div class="facts"><div class="fact"><span class="fact-icon">🎮</span><span>Mit <b>WASD/Pfeiltasten</b>, Mausklick oder Touch-Steuerkreuz bewegen; <b>E</b> oder AKTION spricht die nächste Person an bzw. zeigt einen Fundort.</span></div><div class="fact"><span class="fact-icon">💬</span><span>Führen Sie <b>Interviews</b> zu Hauptaufgabe, Kernaufgaben, Berufen, Zielen und aktuellen Schwierigkeiten. Die letzte Frage liefert Hinweise für die spätere Aufgabe zu Zielkonflikten. Bereits gestellte Fragen sind violett markiert.</span></div><div class="fact"><span class="fact-icon">🔎</span><span>In jedem Raum gibt es <b>zwei untersuchbare Unterlagen</b> mit Zusatzinformationen – ohne Schlüssel- oder Passworträtsel.</span></div><div class="fact"><span class="fact-icon">★</span><span>Jede Abteilung hat <b>sechs Mini-Missionen</b>, die unabhängig von den Interviews bearbeitet werden können.</span></div><div class="fact"><span class="fact-icon">✎</span><span>Übertragen Sie die Erkenntnisse auf die passende Skriptfolie (<b>${active.slide}</b>). Exakte Formulierungen sind über die freiwillige Skripthilfe abrufbar.</span></div><div class="fact"><span class="fact-icon">↔</span><span>Sie können später alle Räume besuchen. Ihre zugeteilte Abteilung bleibt als Empfehlung markiert.</span></div></div><h3>Darstellung ändern</h3><div class="dialog-actions"><button class="secondary-btn" id="switchMobile">📱 Handy</button><button class="secondary-btn" id="switchDesktop">💻 PC / Tablet</button></div>`);$('switchMobile').onclick=()=>setDevice('mobile');$('switchDesktop').onclick=()=>setDevice('desktop')}
function switchRoom(id,force=false){if(!ROOMS[id])return;
 const incomplete=progress.homeRoom===roomId&&id!==roomId&&(!active.missions.every(m=>progress.completed.includes(m.id))||!active.categories.every(([k])=>progress.checked.includes(checkId(k))));
 if(incomplete&&!force&&!window.confirm('Sie haben Ihre Expertenabteilung noch nicht vollständig bearbeitet. Möchten Sie trotzdem den Raum wechseln?'))return;
 roomId=id;active=ROOMS[id];STATIONS=active.missions;PEOPLE=active.people;HOTSPOTS=[...active.people,...active.objects];CATEGORIES=active.categories;SCRIPT_HINTS=active.hints;INTERVIEWS=active.interviews;JOB_ROLES=active.jobRoles;JOB_TASKS=active.jobTasks;progress.room=id;progress.position={...active.start};room.src=active.image;localStorage.setItem('cp-room',id);walkTarget=null;queuedStation=null;closeDialog();$('sceneIntro').classList.add('dismissed');save();draw();toast('Abteilung: '+active.name);
}
const checkId=id=>roomId==='einkauf'?id:roomId+'-'+id;
function openObject(id){const obj=active.objects.find(o=>o.id===id);if(!obj)return;collect('object-'+obj.id);showDialog(`<span class="mission-badge">🔎 DOKUMENT ENTDECKT · ${esc(active.name)}</span><h2>${esc(obj.name)}</h2><div class="story-box dialogue-story"><p>${esc(obj.text)}</p></div><div class="hint-zone"><button id="objectHintBtn" class="secondary-btn" aria-expanded="false">💡 Wichtige Information anzeigen</button><div id="objectHintText" class="script-hint hidden"><p>${esc(obj.tip)}</p></div></div><p class="micro">Es gibt pro Raum genau zwei untersuchbare Gegenstände. Die Hauptinformationen finden Sie weiterhin in den Gesprächen.</p><button id="exitObject" class="secondary-btn">Zurück in den Raum</button>`);$('objectHintBtn').onclick=()=>{const n=$('objectHintText');n.classList.toggle('hidden');$('objectHintBtn').setAttribute('aria-expanded',String(!n.classList.contains('hidden')))};$('exitObject').onclick=closeDialog}
function toast(message){const n=document.createElement('div');n.className='confetti';n.style.left='50%';n.style.top='8%';n.style.fontSize='13px';n.style.padding='10px 14px';n.style.borderRadius='12px';n.style.background='#202c51';n.style.border='1px solid #ffdc8d';n.textContent=message;$('sceneWrap').appendChild(n);setTimeout(()=>n.remove(),2000)}
function getMission(id){return STATIONS.find(s=>s.id===id)}
function renderUI(){
 progress=cleanProgress(progress);
 const roomCompleted=STATIONS.filter(m=>progress.completed.includes(m.id)).length;
 const interviewsDone=PEOPLE.filter(p=>progress.clues.includes('talk-'+p.id)).length;
 $('roomTag').textContent=active.name.toUpperCase()+' · '+active.short.toUpperCase();
 $('xpLabel').textContent=progress.xp+' XP';$('coinLabel').textContent=progress.coins+' Coins';$('questLabel').textContent=`${roomCompleted} / ${STATIONS.length}`;
 $('progressBar').style.width=roomCompleted/STATIONS.length*100+'%';
 $('progressText').textContent=`${roomCompleted} von ${STATIONS.length} Mini-Missionen gelöst`;
 $('interviewCount').textContent=`${interviewsDone} / ${PEOPLE.length} Gespräche geführt · Folie ${active.slide}`;
 $('roomNav').innerHTML=ROOM_ORDER.map(id=>{const r=ROOMS[id],done=r.missions.filter(m=>progress.completed.includes(m.id)).length,home=progress.homeRoom===id;return `<button class="room-tab ${id===roomId?'selected':''} ${home?'home':''}" data-room="${id}" title="${esc(r.short)}"><span>${esc(r.name)}</span><small>${done}/6 ${home?'· IHRE ABTEILUNG':''}</small></button>`}).join('');
 $('roomNav').querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>switchRoom(b.dataset.room));
 $('roomNotice').textContent=roomId===progress.homeRoom?'Ihre Expertenabteilung: Erkunden Sie die Interviews und vervollständigen Sie die Skriptfolie '+active.slide+'.':'Frei erkundbarer Raum. Ihre Expertenabteilung ist '+ROOMS[progress.homeRoom].name+'.';
 $('interviewList').innerHTML=PEOPLE.map(p=>{const count=askedCount(p.id);const stateClass=count===QUESTIONS.length?'done':(count>0?'partial':'');return `<button class="quest-btn interview-link ${stateClass}" data-person="${p.id}"><span class="q-icon">💬</span><span class="q-label">${esc(p.name)}<small>${p.guest?'Besuch aus anderer Abteilung':esc(p.job)} · ${count} / ${QUESTIONS.length} Fragen</small></span><span class="q-state">${count===QUESTIONS.length?'✓':count>0?count:'›'}</span></button>`}).join('');
 $('interviewList').querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>startStation(b.dataset.person,false));
 $('questList').innerHTML=STATIONS.map((m,i)=>`<button class="quest-btn ${progress.completed.includes(m.id)?'done':''}" data-mission="${m.id}"><span class="q-icon">${m.icon}</span><span class="q-label"><small>MINI-MISSION ${i+1}</small>${esc(m.label)}</span><span class="q-state">${progress.completed.includes(m.id)?'✓':'›'}</span></button>`).join('');
 $('questList').querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>openMission(b.dataset.mission));
 $('objectList').innerHTML=active.objects.map(o=>`<button class="quest-btn ${progress.clues.includes('object-'+o.id)?'done':''}" data-object="${o.id}"><span class="q-icon">🔎</span><span class="q-label">${esc(o.name)}<small>Freiwilliger Zusatzfund</small></span><span class="q-state">${progress.clues.includes('object-'+o.id)?'✓':'›'}</span></button>`).join('');
 $('objectList').querySelectorAll('[data-object]').forEach(b=>b.onclick=()=>startStation(b.dataset.object,false));
 $('notebook').innerHTML=CATEGORIES.map(([id,label])=>`<label class="notebook-item"><input type="checkbox" data-check="${id}" ${progress.checked.includes(checkId(id))?'checked':''}/>${esc(label)}</label>`).join('');
 $('notebook').querySelectorAll('[data-check]').forEach(b=>b.onchange=()=>{const id=checkId(b.dataset.check);progress.checked=b.checked?[...progress.checked,id]:progress.checked.filter(c=>c!==id);save()});
 $('outfits').innerHTML=Object.entries(OUTFITS).map(([id,o])=>`<button class="outfit ${progress.outfit===id?'selected':''}" data-outfit="${id}" title="${esc(o.name)} · ${o.cost} Coins"><span class="avatar-icon" style="--outfit:${o.color}"></span><small>${o.cost===0?'frei':o.cost+' ◈'}</small></button>`).join('');
 $('outfits').querySelectorAll('[data-outfit]').forEach(b=>b.onclick=()=>{const id=b.dataset.outfit;if(progress.coins<OUTFITS[id].cost){toast('Benötigt: '+OUTFITS[id].cost+' Coins');return}progress.outfit=id;save();beep()});
 $('levelLabel').textContent=`Level ${Math.floor(progress.xp/160)+1} · ${roomCompleted===6?'Abteilungsprofi':roomCompleted>=3?'Spurensucher/in':'Detektiv/in'}`;
 const totalAsked=PEOPLE.reduce((sum,p)=>sum+askedCount(p.id),0), allDone=ALL_MISSION_IDS.every(id=>progress.completed.includes(id));
 const badges=[{name:'Erstes Interview',yes:progress.clues.some(c=>c.startsWith('talk-'))},{name:'Fünf Fragen gestellt',yes:totalAsked>=5},{name:'Raum erkundet',yes:interviewsDone===4},{name:'Zwei Fundstücke',yes:active.objects.every(o=>progress.clues.includes('object-'+o.id))},{name:'Drei Missionen',yes:roomCompleted>=3},{name:'Fünf Abteilungen gemeistert',yes:allDone}];
 $('achievements').innerHTML=badges.map(a=>`<span class="achievement ${a.yes?'unlocked':'locked'}">${a.yes?'✓':'◇'} ${esc(a.name)}</span>`).join('');
 $('syncStatus').textContent=role==='student'?`Angemeldet: ${user?.nick||'Spieler/in'} · ${user?.klasse||''}`:role==='teacher'?'Lehrkraft · Administration':'Gastmodus · nur auf diesem Gerät';
 $('syncButton').textContent=role==='teacher'?'Lehrerdashboard öffnen':role==='student'?'Mein Profil öffnen':'Anmelden / Fortschritt sichern';
}
let saving=false,needsSave=false;
function save(){progress=cleanProgress(progress);localStorage.setItem('cp-progress',JSON.stringify(progress));renderUI();needsSave=true;if(!saving)flushSave()}
async function flushSave(){if(role!=='student'){needsSave=false;return}saving=true;while(needsSave){needsSave=false;try{const data=await api('/api/progress','POST',progress);if(data.progress){if(data.reset){progress=cleanProgress(data.progress)}else{progress=cleanProgress({...progress,epoch:data.progress.epoch,completed:[...progress.completed,...data.progress.completed],clues:[...progress.clues,...(data.progress.clues||[])],checked:[...progress.checked,...data.progress.checked],choices:{...data.progress.choices,...progress.choices}})}localStorage.setItem('cp-progress',JSON.stringify(progress))}}catch{ $('syncStatus').textContent='Cloud-Speichern nicht erreichbar. Lokaler Spielstand bleibt erhalten.';break}}saving=false}
async function api(url,method='GET',data){let res;try{res=await fetch(url,{method,credentials:'same-origin',headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined})}catch{throw Error('Server nicht erreichbar. Sie können im Gastmodus weiterspielen.')}let response;try{response=await res.json()}catch{throw Error('Netlify Functions sind auf dieser Vorschau nicht verfügbar.')}if(!res.ok||!response.ok)throw Error(response.error||'Serverfehler');return response}
async function restoreSession(){try{const r=await api('/api/auth');if(r.role==='student'){role='student';user=r.user;progress=cleanProgress(r.progress);if(ROOMS[progress.room]){roomId=progress.room;active=ROOMS[roomId];STATIONS=active.missions;PEOPLE=active.people;HOTSPOTS=[...active.people,...active.objects];CATEGORIES=active.categories;SCRIPT_HINTS=active.hints;INTERVIEWS=active.interviews;JOB_ROLES=active.jobRoles;JOB_TASKS=active.jobTasks;room.src=active.image};localStorage.setItem('cp-progress',JSON.stringify(progress))}else if(r.role==='teacher'){role='teacher';user=null}}catch{}renderUI()}
function collect(clue){if(!clue||!knownClues.includes(clue)||progress.clues.includes(clue))return false;progress.clues.push(clue);save();beep();toast('Entdeckt: '+CLUE_NAMES[clue]);return true}
function markMission(id){if(!getMission(id)||progress.completed.includes(id))return;progress.completed.push(id);save();beep();for(let i=0;i<15;i++)particles.push({x:780,y:630,vx:(Math.random()-.5)*230,vy:-Math.random()*210,life:1});toast('Mini-Mission geschafft! +75 XP · +12 Coins')}
const scriptHintMarkup=(topic,personId='',question='')=>{let facts=SCRIPT_HINTS[topic]||[];
 if(personId){const a=INTERVIEWS[personId]?.answers?.[question];if(a?.hints)facts=a.hints.map(([key,i])=>SCRIPT_HINTS[key]?.[i]).filter(Boolean);
 else if(roomId==='einkauf'){const map={kaya:{main:[['haupt',0]],job:[['jobs',0]],tasks:[['aufgaben',1]],goals:[['oekonomisch',0],['nachhaltig',0]]},roth:{job:[['jobs',2]],tasks:[['aufgaben',0]],goals:[['oekonomisch',1]]},neumann:{job:[['jobs',1]],tasks:[['aufgaben',2]],goals:[['oekonomisch',0],['oekonomisch',1]]}};facts=(map[personId]?.[question]||[]).map(([key,i])=>SCRIPT_HINTS[key][i]);}else facts=[];}
 if(!facts.length)return '';
 return `<div class="hint-zone"><button class="hint-toggle secondary-btn" id="scriptHintBtn" aria-expanded="false">💡 Hinweis zum Skript – genaue Formulierung</button><div id="scriptHint" class="script-hint hidden">${facts.map(([a,b])=>`<div class="hint-fact"><strong>${esc(a)}</strong><span>${esc(b)}</span></div>`).join('')}<p class="micro">Folie ${active.slide} · Übertragen Sie die Informationen selbst in Ihr Arbeitsblatt.</p></div></div>`;
};
function wireHint(){const b=$('scriptHintBtn');if(!b)return;b.onclick=()=>{const n=$('scriptHint');n.classList.toggle('hidden');b.setAttribute('aria-expanded',String(!n.classList.contains('hidden')));b.textContent=n.classList.contains('hidden')?'💡 Hinweis zum Skript – genaue Formulierung':'💡 Hinweis wieder ausblenden'}}
function openScriptGuide(){showDialog(`<span class="mission-badge">✎ FREIWILLIGE LERNHILFE</span><h2>Hinweise für Folie ${active.slide}</h2><p>Versuchen Sie zuerst, die Antworten aus den Interviews abzuleiten. Bei Bedarf können Sie hier die Formulierungen für einzelne Felder anzeigen.</p><div class="hint-topic-buttons">${CATEGORIES.map(([key,title])=>`<button data-script-topic="${key}" class="story-choice"><span class="choice-arrow">›</span>${esc(title)}</button>`).join('')}</div>`);document.querySelectorAll('[data-script-topic]').forEach(b=>b.onclick=()=>showScriptTopic(b.dataset.scriptTopic))}
function showScriptTopic(topic){const title=CATEGORIES.find(c=>c[0]===topic)?.[1]||'Hinweis';showDialog(`<span class="mission-badge">✎ SKRIPT-HINWEIS</span><h2>${esc(title)}</h2><p>Die genaue Antwort erscheint erst, wenn Sie den Hinweis öffnen.</p>${scriptHintMarkup(topic)}<div class="dialog-actions"><button id="guideBack" class="secondary-btn">Andere Hinweise</button></div>`);wireHint();$('guideBack').onclick=openScriptGuide}
const ANSWER_TOPIC={main:'haupt',tasks:'aufgaben',job:'jobs',goals:'oekonomisch'};
function showInterview(personId,question=''){
 const p=INTERVIEWS[personId];if(!p)return;
 collect('talk-'+personId);
 const q=QUESTIONS.find(item=>item[0]===question);
 const answer=p.answers[question];
 if(q){
  const key=askKey(personId,question);
  if(progress.choices[key]!=='done'){progress.choices[key]='done';save()}
  for(const clue of (answer?.clues||[]))collect(clue);
 }
 const text=q?(answer?.text||p.missing?.[question]||'„Das können meine Kolleginnen und Kollegen besser beantworten. Schauen Sie sich bei ihnen um.“'):p.intro;
 const topic=q&&answer?ANSWER_TOPIC[question]:null;
 const count=askedCount(personId);
 const buttons=QUESTIONS.map(([key,label])=>{const asked=progress.choices[askKey(personId,key)]==='done';const current=question===key;
  return `<button type="button" class="story-choice ${asked?'asked':''} ${current?'current':''} " data-question="${key}" aria-label="${esc(label)}${asked?' – bereits gefragt':''}"><span class="choice-arrow">${asked?'✓':'❯'}</span><span>${esc(label)}</span><span class="asked-tag">${asked?'gefragt':'neu'}</span></button>`;
 }).join('');
 showDialog(`<span class="mission-badge">💬 INTERVIEW · ${PEOPLE.find(p=>p.id===personId)?.guest?'GAST AUS ANDERER ABTEILUNG':esc(active.name.toUpperCase())}</span><h2>${esc(p.name)}</h2><p class="micro">${count} von ${QUESTIONS.length} Fragen gestellt · <b>Violett = bereits gefragt</b>. Jede Person berichtet aus ihrem Aufgabenbereich.</p><div class="story-box dialogue-story"><p>${esc(text)}</p></div><h3>Ihre Fragen an ${esc(p.name)}</h3><p class="interview-scroll-note">Alle fünf Fragen sind auswählbar. Bei Bedarf im Gesprächsfenster nach unten scrollen.</p><div class="adventure-options interview-questions">${buttons}</div>${question==='problems'?'<p class="workplace-reflection">Merken Sie sich, welche Abteilungen unterschiedliche Interessen haben. Diese Beobachtung hilft bei der späteren Aufgabe zu Zielkonflikten.</p>':''}${topic?scriptHintMarkup(topic,personId,question):''}<div class="dialog-actions"><button class="secondary-btn" id="exitInterview">Gespräch beenden</button></div>`);
 document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>showInterview(personId,b.dataset.question));
 $('exitInterview').onclick=closeDialog;wireHint();
}
function feedback(message,success=false){const n=$('puzzleMessage')||$('answerFeedback');if(n)n.innerHTML=`<div class="feedback ${success?'good':''}">${esc(message)}</div>`;beep(success)}
let missionPicks=[],missionOrder=[],missionMatches=[];
function openMission(id){const m=getMission(id);if(!m)return;
 missionPicks=[];missionOrder=[2,0,1];missionMatches=[];
 showDialog(`<span class="mission-badge">★ EIGENSTÄNDIGE MINI-MISSION</span><h2>${esc(m.label)}</h2><p class="micro">${esc(m.topic)} · eigenständig lösbar. Die Interviews helfen Ihnen bei der Lösung.</p><p class="question-title">${esc(m.question)}</p>${missionMarkup(m)}<div id="answerFeedback" aria-live="polite"></div><div class="dialog-actions"><button class="primary-btn" id="checkAnswer">${progress.completed.includes(id)?'Erneut überprüfen':'Mini-Mission lösen · +75 XP'}</button><button class="secondary-btn" id="exitMission">Zurück in den Raum</button></div>`);
 $('exitMission').onclick=closeDialog;wireMission(m);$('checkAnswer').onclick=()=>checkMission(m);
}
function missionMarkup(m){
 if(m.type==='multi'||m.type==='single')return `<div class="answers">${m.options.map((x,i)=>`<button type="button" class="answer" data-pick="${i}"><span class="choice-symbol">${m.type==='multi'?'□':'○'}</span>${esc(x)}</button>`).join('')}</div>`;
 if(m.type==='order')return `<div class="puzzle-panel"><div id="orderContainer"></div></div>`;
 if(m.type==='match')return `<div class="matches">${JOB_TASKS.map((t,i)=>`<label class="match-row"><span>${esc(t)}</span><select data-match="${i}"><option value="">Job auswählen</option>${JOB_ROLES.map((j,k)=>`<option value="${k}">${esc(j)}</option>`).join('')}</select></label>`).join('')}</div>`;
 return '';
}
function wireMission(m){
 if(m.type==='multi'||m.type==='single')document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.pick);missionPicks=m.type==='single'?[n]:(missionPicks.includes(n)?missionPicks.filter(a=>a!==n):[...missionPicks,n]);document.querySelectorAll('[data-pick]').forEach(el=>{const selected=missionPicks.includes(Number(el.dataset.pick));el.classList.toggle('selected',selected);el.querySelector('.choice-symbol').textContent=selected?'✓':m.type==='multi'?'□':'○'})});
 if(m.type==='order'){
 const draw=()=>{$('orderContainer').innerHTML=missionOrder.map((idx,i)=>`<div class="order-line"><span class="n">${i+1}</span><span class="order-name">${esc(m.options[idx])}</span><button data-up="${i}" ${i===0?'disabled':''}>↑</button><button data-down="${i}" ${i===2?'disabled':''}>↓</button></div>`).join('');document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.up);[missionOrder[n-1],missionOrder[n]]=[missionOrder[n],missionOrder[n-1]];draw()});document.querySelectorAll('[data-down]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.down);[missionOrder[n+1],missionOrder[n]]=[missionOrder[n],missionOrder[n+1]];draw()})};draw();
 }
}
function checkMission(m){
 let ok=false;
 if(m.type==='single')ok=missionPicks.length===1&&missionPicks[0]===m.correct;
 if(m.type==='multi')ok=missionPicks.length===m.correct.length&&missionPicks.every(x=>m.correct.includes(x));
 if(m.type==='order')ok=missionOrder.every((x,i)=>x===i);
 if(m.type==='match'){missionMatches=[...document.querySelectorAll('[data-match]')].map(e=>e.value);ok=missionMatches.length===3&&missionMatches.every((x,i)=>x!==''&&Number(x)===i)}
 if(!ok){feedback('Noch nicht ganz richtig. Lesen Sie die Antworten genau und fragen Sie gegebenenfalls die Mitarbeitenden.');return}
 const wasDone=progress.completed.includes(m.id);markMission(m.id);
 showDialog(`<span class="mission-badge">★ MINI-MISSION GESCHAFFT</span><h2>${esc(m.label)}</h2><div class="story-box"><p>${esc(m.success)}</p><p>${wasDone?'Diese Mini-Mission war bereits erledigt.':'Sie erhalten 75 XP und 12 Coins.'}</p></div><div class="dialog-actions"><button class="primary-btn" id="missionContinue">Weitere Entdeckungen</button><button class="secondary-btn" id="missionRepeat">Aufgabe wiederholen</button></div>`);
 $('missionContinue').onclick=closeDialog;$('missionRepeat').onclick=()=>openMission(m.id);
}

// Isometrisch illustrierte Spielwelt mit begehbarer Mitte. Die Symbole sind klickbar.
// Freie Bodenfläche des neuen Bildes: Abstand zu Schreibtisch und Musterinsel.
const solids=[]; // Fotoraum: die Spielfigur bewegt sich in der zentralen Erkundungszone
function isWalkable(x,y){if(x<450||x>1200||y<410||y>850)return false;return !solids.some(r=>x>r.x-10&&x<r.x+r.w+10&&y>r.y-9&&y<r.y+r.h+9)}
function tryMove(dx,dy){const nx=progress.position.x+dx,ny=progress.position.y+dy;if(isWalkable(nx,ny)){progress.position.x=nx;progress.position.y=ny}else{if(isWalkable(nx,progress.position.y))progress.position.x=nx;if(isWalkable(progress.position.x,ny))progress.position.y=ny}}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
function screenToWorld(px,py){return{x:(px-view.offsetX)/view.scale,y:(py-view.offsetY)/view.scale}}
function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;ctx.clearRect(0,0,w,h);
 const overview=(device==='mobile'||w<560)&&!$('sceneIntro').classList.contains('dismissed');
 const scale=overview?Math.min(w/WIDTH,h/HEIGHT):(device==='mobile'||w<560)?Math.max(w/930,h/690):Math.min(w/WIDTH,h/HEIGHT);
 let ox=(w-WIDTH*scale)/2,oy=(h-HEIGHT*scale)/2;
 if(overview)oy=9; // Handy-Einstieg: alle Gesprächspersonen oberhalb der Startkarte sichtbar.
 if(scale*WIDTH>w+1)ox=Math.max(w-WIDTH*scale,Math.min(0,w/2-progress.position.x*scale));
 if(scale*HEIGHT>h+1)oy=Math.max(h-HEIGHT*scale,Math.min(0,h/2-progress.position.y*scale));
 view={scale,offsetX:ox,offsetY:oy};ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
 if(room.complete&&room.naturalWidth)ctx.drawImage(room,0,0,WIDTH,HEIGHT);else{ctx.fillStyle='#b9ac99';ctx.fillRect(0,0,WIDTH,HEIGHT)}
 for(const p of HOTSPOTS){
  const near=dist(progress.position,p.approach)<200, isObj=p.kind==='object';
  if(p.sprite&&!isObj)drawNPC(p.face.x,p.face.y,p.shade);
  const r=isObj?23:27,pulse=1+Math.sin(frame/23+p.x)*.035;
  ctx.save();ctx.strokeStyle=isObj?'#ccfcff':'#fff0fc';ctx.lineWidth=3.5;ctx.shadowColor='#432664';ctx.shadowBlur=5;
  ctx.beginPath();ctx.moveTo(p.x,p.y+r*.62);ctx.lineTo(isObj?p.x:(p.portrait?p.x:p.face.x),isObj?p.y+31:(p.portrait?p.y:p.face.y-16));ctx.stroke();ctx.shadowBlur=0;
  ctx.translate(p.x,p.y);ctx.shadowColor=isObj?'#56ddeb':'#a446db';ctx.shadowBlur=16;
  ctx.fillStyle=isObj?'#154e70f3':near?'#7b33b6f5':'#4a257bfa';ctx.strokeStyle=isObj?'#d8fbff':'#ffe2ff';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(0,0,r*pulse,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  const portrait=portraitImages.get(p.id);
  if(!isObj && portrait && portrait.complete && portrait.naturalWidth){
   ctx.save();ctx.beginPath();ctx.arc(0,0,r-4,0,Math.PI*2);ctx.clip();ctx.drawImage(portrait,-r+3,-r+3,(r-3)*2,(r-3)*2);ctx.restore();
   ctx.fillStyle='#ffe2ff';ctx.strokeStyle='#4a257b';ctx.lineWidth=3;
   ctx.beginPath();ctx.arc(r*.73,-r*.69,12,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.font='15px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#4a257b';ctx.fillText('✦',r*.73,-r*.69+1);
  }else{ctx.font='25px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(isObj?'🔎':'💬',0,1)}
  ctx.font='800 16px system-ui';const label=isObj?p.name:p.name;const lw=Math.min(275,ctx.measureText(label).width+29);
  ctx.fillStyle=isObj?'#134c69ec':'#45285cec';ctx.beginPath();ctx.roundRect(-lw/2,r+9,lw,29,9);ctx.fill();ctx.fillStyle='#fff9ff';ctx.fillText(label,0,r+25);
  ctx.restore();
 }
 if(walkTarget){ctx.strokeStyle='#fff5ab';ctx.lineWidth=3;ctx.beginPath();ctx.arc(walkTarget.x,walkTarget.y,15+Math.sin(frame/6)*3,0,Math.PI*2);ctx.stroke()}
 drawAvatar(progress.position.x,progress.position.y);
 for(const p of particles){ctx.save();ctx.globalAlpha=Math.max(0,p.life);ctx.font='bold 26px system-ui';ctx.fillStyle='#ffe081';ctx.textAlign='center';ctx.fillText('✦',p.x,p.y);ctx.restore()}ctx.restore();
}
function drawNPC(x,y,color='#688fba'){ctx.save();ctx.translate(x,y);ctx.shadowColor='#15233f88';ctx.shadowBlur=18;ctx.fillStyle='#2d3357';ctx.beginPath();ctx.ellipse(0,150,55,17,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#25334d';ctx.lineWidth=5;ctx.fillStyle='#263c58';ctx.fillRect(-28,80,23,63);ctx.fillRect(6,80,23,63);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-47,-11,94,105,24);ctx.fill();ctx.stroke();ctx.fillStyle='#e6af81';ctx.beginPath();ctx.arc(0,-50,42,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#402e39';ctx.beginPath();ctx.arc(0,-66,43,Math.PI,0);ctx.lineTo(42,-54);ctx.lineTo(-42,-54);ctx.closePath();ctx.fill();ctx.fillStyle='#2c324b';ctx.beginPath();ctx.arc(-14,-49,4,0,7);ctx.arc(15,-49,4,0,7);ctx.fill();ctx.strokeStyle='#9e5e55';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-39,14,0.2,2.9);ctx.stroke();ctx.fillStyle='#f0bd91';ctx.fillRect(-57,15,12,56);ctx.fillRect(45,15,12,56);ctx.restore()}
function drawAvatar(x,y){const color=OUTFITS[progress.outfit]?.color||OUTFITS.classic.color,bob=Math.sin(frame/8)*1.3;ctx.save();ctx.translate(x,y+bob);ctx.shadowColor='#111a2a9e';ctx.shadowBlur=14;ctx.fillStyle='#1d243b6b';ctx.beginPath();ctx.ellipse(0,29,25,11,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=3;ctx.strokeStyle='#253052';ctx.fillStyle='#3a4d75';ctx.fillRect(-16,11,12,19);ctx.fillRect(5,11,12,19);ctx.strokeRect(-16,11,12,19);ctx.strokeRect(5,11,12,19);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-22,-16,44,43,14);ctx.fill();ctx.stroke();ctx.fillStyle='#ffcb9c';ctx.beginPath();ctx.arc(0,-35,23,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#33334b';ctx.beginPath();ctx.arc(0,-40,24,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(-23,-42,46,7);ctx.fillStyle='#35334a';ctx.beginPath();ctx.arc(-8,-34,2.4,0,7);ctx.arc(8,-34,2.4,0,7);ctx.fill();ctx.strokeStyle='#bf775b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-28,7,0.2,2.8);ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 16px system-ui';ctx.textAlign='center';ctx.fillText('CP',0,10);ctx.restore()}
let last=performance.now(),lastPosSave=0,lastCloudPosSave=0,previousCloudPos={x:767,y:766};
function loop(now){const dt=Math.min((now-last)/1000,.045);last=now;frame++;
 if(!dialogOpen){let dx=(movementHeld.has('right')?1:0)-(movementHeld.has('left')?1:0),dy=(movementHeld.has('down')?1:0)-(movementHeld.has('up')?1:0);
  if(dx||dy){walkTarget=null;queuedStation=null;const d=Math.hypot(dx,dy);tryMove(dx/d*260*dt,dy/d*260*dt)}
  else if(walkTarget){const d=dist(progress.position,walkTarget);if(d<10){walkTarget=null;if(queuedStation){const id=queuedStation;queuedStation=null;openHotspot(id)}}else{const a=(walkTarget.x-progress.position.x)/d,b=(walkTarget.y-progress.position.y)/d,old={...progress.position};tryMove(a*Math.min(d,260*dt),b*Math.min(d,260*dt));if(dist(progress.position,old)<.15){walkTarget=null;if(queuedStation){const id=queuedStation;queuedStation=null;openHotspot(id)}}}}}
 for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=110*dt;p.life-=dt*.85}particles=particles.filter(p=>p.life>0);
 if(role==='guest'&&now-lastPosSave>3000){localStorage.setItem('cp-progress',JSON.stringify(cleanProgress(progress)));lastPosSave=now}
 if(role==='student'&&now-lastCloudPosSave>15000&&dist(progress.position,previousCloudPos)>30){previousCloudPos={...progress.position};lastCloudPosSave=now;save()}
 draw();requestAnimationFrame(loop)}requestAnimationFrame(loop);
function canvasPoint(ev){const r=canvas.getBoundingClientRect();return screenToWorld(ev.clientX-r.left,ev.clientY-r.top)}
canvas.addEventListener('pointerdown',ev=>{if(dialogOpen)return;
 const loc=canvasPoint(ev);
 const p=HOTSPOTS.find(x=>(x.hit&&loc.x>=x.hit.x&&loc.x<=x.hit.x+x.hit.w&&loc.y>=x.hit.y&&loc.y<=x.hit.y+x.hit.h)||dist(loc,x)<58);
 if(p){startStation(p.id,false);return}
 if(isWalkable(loc.x,loc.y))walkTarget=loc;
});
function openHotspot(id){if(INTERVIEWS[id])showInterview(id);else openObject(id)}
function startStation(id,walk=false){const p=HOTSPOTS.find(p=>p.id===id);if(!p)return;
 $('sceneIntro').classList.add('dismissed');
 if(walk){queuedStation=id;walkTarget={...p.approach};
  if(dist(progress.position,walkTarget)<24){queuedStation=null;walkTarget=null;openHotspot(id)}
 }else openHotspot(id);
}
function actionNear(){const p=[...HOTSPOTS].sort((a,b)=>dist(a.approach,progress.position)-dist(b.approach,progress.position))[0];if(p&&dist(p.approach,progress.position)<165)openHotspot(p.id);else toast('Gehen Sie zu einer Person oder wählen Sie sie in der Interviewliste aus.')}
function keyboardDir(ev){return {'arrowup':'up','w':'up','arrowdown':'down','s':'down','arrowleft':'left','a':'left','arrowright':'right','d':'right'}[ev.key.toLowerCase()]||null}
window.addEventListener('keydown',ev=>{if(dialogOpen){if(ev.key==='Escape'&&!dialogLock)closeDialog();return}const dir=keyboardDir(ev);if(dir){ev.preventDefault();movementHeld.add(dir)}if(ev.key.toLowerCase()==='e'){ev.preventDefault();actionNear()}});
window.addEventListener('keyup',ev=>{const d=keyboardDir(ev);if(d)movementHeld.delete(d)});window.addEventListener('blur',()=>movementHeld.clear());
document.querySelectorAll('[data-dir]').forEach(b=>{const dir=b.dataset.dir;const down=ev=>{ev.preventDefault();movementHeld.add(dir);b.setPointerCapture?.(ev.pointerId)};const up=ev=>{ev.preventDefault();movementHeld.delete(dir)};b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)});
$('interactBtn').onclick=actionNear;
$('resetPosBtn').onclick=()=>{progress.position={...active.start};walkTarget=null;save()};
$('introGo').onclick=()=>{$('sceneIntro').classList.add('dismissed');startStation(PEOPLE[0].id,false)};
$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'♫ Ton an':'♪ Ton aus';beep()};$('helpBtn').onclick=showHelp;
$('accountBtn').onclick=()=>{if(role==='teacher')return teacherDashboard();if(role==='student')return studentProfile();authDialog('login')};
$('scriptGuideBtn').onclick=openScriptGuide;
$('syncButton').onclick=()=>{if(role==='teacher')teacherDashboard();else if(role==='student')studentProfile();else authDialog('login')};
function authDialog(tab='login',err=''){showDialog(`<span class="mission-badge">SICHER SPEICHERN</span><h2>${tab==='register'?'Neues Schülerkonto':'Schüleranmeldung'}</h2><p>Mit Nickname, Klasse und Passwort können Sie auf verschiedenen Geräten weiterspielen. Ohne Anmeldung bleibt der Fortschritt im aktuellen Browser.</p><div class="auth-tabs"><button class="tab ${tab==='login'?'active':''}" data-tab="login">Anmelden</button><button class="tab ${tab==='register'?'active':''}" data-tab="register">Registrieren</button><button class="tab" data-tab="teacher">Lehrerzugang</button></div><form id="authForm" class="form-grid"><label class="field">Klasse<input name="klasse" maxlength="28" required autocomplete="organization" placeholder="z. B. BGy 11A" value="${esc(sessionStorage.getItem('cp-klasse')||'')}"/></label><label class="field">Nickname<input name="nick" maxlength="24" minlength="3" required autocomplete="username" placeholder="Ihr Nickname" /></label><label class="field">Passwort<input name="password" type="password" minlength="8" maxlength="128" autocomplete="${tab==='register'?'new-password':'current-password'}" required placeholder="Mindestens 8 Zeichen"/></label>${tab==='register'?'<p class="micro">Schülerkonten enthalten nur Nickname, Klasse und Lernfortschritt. Verwenden Sie keinen Klarnamen.</p>':''}<div id="authError" class="error-text">${esc(err)}</div><button class="primary-btn" type="submit">${tab==='register'?'Konto erstellen':'Anmelden und fortsetzen'}</button></form><div class="dialog-actions"><button class="secondary-btn" id="guestContinue">Ohne Anmeldung spielen</button></div>`);document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>b.dataset.tab==='teacher'?teacherLogin():authDialog(b.dataset.tab));$('guestContinue').onclick=closeDialog;$('authForm').onsubmit=async ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));sessionStorage.setItem('cp-klasse',d.klasse);const submit=$('authForm').querySelector('[type=submit]');submit.disabled=true;try{const result=await api('/api/auth','POST',{...d,action:tab});role='student';user=result.user;progress=tab==='register'?cleanProgress({...result.progress,homeRoom:progress.homeRoom,room:progress.room,position:progress.position,outfit:progress.outfit,choices:{...(result.progress?.choices||{}),...progress.choices},completed:[...(result.progress?.completed||[]),...progress.completed],checked:[...(result.progress?.checked||[]),...progress.checked],clues:[...(result.progress?.clues||[]),...progress.clues]}):cleanProgress(result.progress);closeDialog();save();toast('Fortschritt wird nun geräteübergreifend gespeichert.')}catch(e){$('authError').textContent=e.message}finally{submit.disabled=false}}}
function studentProfile(){showDialog(`<span class="mission-badge">MEIN SPIELERPROFIL</span><h2>${esc(user?.nick||'Spieler/in')}</h2><p><b>Klasse:</b> ${esc(user?.klasse||'–')} · <b>Fortschritt:</b> ${STATIONS.filter(m=>progress.completed.includes(m.id)).length}/6 Mini-Missionen in ${esc(active.name)} · <b>${progress.xp} XP</b></p><p>Ihr Fortschritt wird bei Verbindung mit Netlify Blobs synchronisiert. Um auf einem anderen Gerät fortzusetzen, melden Sie sich mit derselben Klasse, demselben Nicknamen und Passwort an.</p><h3>Passwort ändern</h3><form id="changeForm" class="form-grid"><label class="field">Bisheriges Passwort<input name="oldPassword" type="password" required autocomplete="current-password"/></label><label class="field">Neues Passwort<input name="newPassword" type="password" minlength="8" required autocomplete="new-password"/></label><div id="profileError" class="error-text"></div><button type="submit" class="secondary-btn">Passwort ändern</button></form><div class="dialog-actions"><button id="logoutBtn" class="danger-btn">Abmelden</button></div>`);$('changeForm').onsubmit=async e=>{e.preventDefault();try{await api('/api/auth','POST',{action:'change-password',...Object.fromEntries(new FormData(e.target))});role='guest';user=null;closeDialog();renderUI();toast('Passwort geändert. Bitte neu anmelden.')}catch(ex){$('profileError').textContent=ex.message}};$('logoutBtn').onclick=logout}
async function logout(){try{await api('/api/auth','POST',{action:'logout'})}catch{}role='guest';user=null;progress=defaultProgress();localStorage.removeItem('cp-progress');closeDialog();renderUI()}
function teacherLogin(){showDialog(`<span class="mission-badge">LEHRKRAFT · GESCHÜTZTER BEREICH</span><h2>Lehrerzugang</h2><p>Der Lehrercode wird ausschließlich in den Netlify-Umgebungsvariablen hinterlegt (<code>TEACHER_ACCESS_CODE</code>, mindestens 12 Zeichen).</p><form id="teacherForm" class="form-grid"><label class="field">Lehrercode<input name="code" type="password" required autocomplete="off"/></label><div id="teacherError" class="error-text"></div><button type="submit" class="primary-btn">Dashboard öffnen</button></form><div class="dialog-actions"><button class="secondary-btn" id="backStudent">Schüleranmeldung</button></div>`);$('backStudent').onclick=()=>authDialog('login');$('teacherForm').onsubmit=async e=>{e.preventDefault();try{await api('/api/admin','POST',{action:'login',...Object.fromEntries(new FormData(e.target))});role='teacher';user=null;renderUI();teacherDashboard()}catch(err){$('teacherError').textContent=err.message}}}
async function teacherDashboard(){showDialog('<h2>Lehrerdashboard</h2><p>Die Konten werden aus Netlify Blobs gelesen …</p>');let r;try{r=await api('/api/admin')}catch(e){showDialog(`<h2>Lehrerdashboard</h2><p class="error-text">${esc(e.message)}</p><button id="teacherAgain" class="primary-btn">Erneut anmelden</button>`);$('teacherAgain').onclick=teacherLogin;return}renderDashboard(r.users)}
let adminUsers=[];
function renderDashboard(users){adminUsers=users;const classes=[...new Set(users.map(u=>u.klasse))].sort((a,b)=>a.localeCompare(b,'de'));showDialog(`<span class="mission-badge">LEHRERBEREICH</span><h2>Fortschritt der Lernenden</h2><p>Sie sehen Nicknames, bis zu 30 Mini-Missionen aus fünf Abteilungen und Gesprächsspuren. Die Daten kommen aus Netlify Blobs.</p><div class="admin-tools"><span class="pill">${users.length} Nutzerkonten</span><select id="classFilter"><option value="">Alle Klassen</option>${classes.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('')}</select><button id="resetAllBtn" class="danger-btn">Alle Fortschritte löschen</button></div><div class="admin-scroll"><table class="teacher-table"><thead><tr><th>Klasse</th><th>Nickname</th><th>Fortschritt</th><th>Zuletzt gespeichert</th><th>Aktionen</th></tr></thead><tbody id="adminRows"></tbody></table></div><div id="adminFeedback" class="feedback" style="display:none"></div><div class="dialog-actions"><button class="secondary-btn" id="refreshAdmin">Aktualisieren</button><button class="secondary-btn" id="logoutAdmin">Abmelden</button></div><p class="micro">Passwort zurücksetzen erzeugt ein einmalig angezeigtes neues Passwort. Teilen Sie es dem betreffenden Schüler vertraulich mit; dieser kann es im Profil ändern. Das Zurücksetzen meldet bestehende Schülersitzungen ab.</p>`);
 const filter=()=>{const f=$('classFilter').value;const current=adminUsers.filter(u=>!f||u.klasse===f);$('adminRows').innerHTML=current.length?current.map(u=>`<tr><td>${esc(u.klasse)}</td><td>${esc(u.nick)}</td><td>${u.completed.length}/30 Missionen<br>${Object.entries(u.roomProgress||{}).map(([k,v])=>`${esc(ROOMS[k]?.name||k)} ${v}/6`).join(' · ')}<br>${u.askedCount||0} gestellte Fragen · ${u.xp} XP<br><b>WR UE 2 · Einkauf: ${u.ue2Einkauf||0}/5 Etappen</b></td><td>${u.updatedAt?new Date(u.updatedAt).toLocaleString('de-DE'):'–'}</td><td><div class="teacher-actions"><button data-a="reset-user" data-k="${esc(u.key)}">Zurücksetzen</button><button data-a="reset-password" data-k="${esc(u.key)}">Passwort</button><button class="danger" data-a="delete-user" data-k="${esc(u.key)}">Entfernen</button></div></td></tr>`).join(''):'<tr><td colspan="5">Keine Nutzer in dieser Klasse</td></tr>';
 $('adminRows').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>adminAction(b.dataset.a,adminUsers.find(u=>u.key===b.dataset.k)))};$('classFilter').onchange=filter;filter();$('refreshAdmin').onclick=teacherDashboard;$('logoutAdmin').onclick=logout;$('resetAllBtn').onclick=async()=>{const confirm=window.prompt('ALLE eingeben, um sämtliche Lernfortschritte aller Klassen zu löschen (Nutzerkonten bleiben bestehen):');if(confirm!=='ALLE')return;try{const data=await api('/api/admin','POST',{action:'reset-all',confirm});window.alert(data.message);teacherDashboard()}catch(e){window.alert(e.message)}}}
async function adminAction(action,u){if(!u)return;let payload={action,key:u.key};if(action==='delete-user'){const confirm=window.prompt(`Nickname „${u.nick}“ eingeben, um dieses Konto endgültig zu entfernen:`);if(confirm!==u.nick)return;payload.confirm=confirm}else if(action==='reset-user'){if(!window.confirm(`Fortschritt von ${u.nick} (${u.klasse}) wirklich zurücksetzen?`))return}else if(action==='reset-password'){if(!window.confirm(`Passwort für ${u.nick} (${u.klasse}) zurücksetzen?`))return}try{const result=await api('/api/admin','POST',payload);if(result.temporary)window.alert(`Einmalpasswort für ${u.nick}:\n\n${result.temporary}\n\nBitte jetzt vertraulich weitergeben. Es wird nicht nochmals angezeigt.`);else window.alert(result.message);teacherDashboard()}catch(err){window.alert(err.message)}}
window.addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{if(document.hidden){localStorage.setItem('cp-progress',JSON.stringify(cleanProgress(progress)));movementHeld.clear()}});
try{progress=cleanProgress(JSON.parse(localStorage.getItem('cp-progress')||'{}'))}catch{progress=defaultProgress()}
if(device){document.body.classList.add('mode-'+device)}renderUI();resize();restoreSession();onboarding();
