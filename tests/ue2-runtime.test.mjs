import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=readFileSync('public/ue2-app.js','utf8').replace(/^import \{ OUTFITS \} from '\.\/adventure-data\.js';/m,"const OUTFITS={classic:{color:'#ffbb77'}};");
class Element{
 constructor(id=''){this.id=id;this.html='';this.dataset={};this.style={};this.className='';this.disabled=false;this.clientWidth=1100;this.clientHeight=620;this.listeners={};this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
 set innerHTML(v){this.html=String(v);this.cache={}}
 get innerHTML(){return this.html}
 querySelector(){return new Element()}
 querySelectorAll(sel){const k=sel.match(/data-(answer|tile|slot|stage)/)?.[1];if(!k)return [];if(this.cache?.[sel])return this.cache[sel];const r=new RegExp(`<button\\b[^>]*data-${k}="([^"]+)"[^>]*>`,'g');let m;const result=[];while((m=r.exec(this.html))){const e=new Element();e.dataset[k]=m[1];result.push(e)}return (this.cache??={})[sel]=result}
 addEventListener(type,fn){this.listeners[type]=fn}
 setPointerCapture(){}
 setAttribute(){}
 getBoundingClientRect(){return{left:0,top:0}}
 focus(){}
}
function environment(){const el=new Map();const get=id=>{if(!el.has(id))el.set(id,new Element(id));return el.get(id)};const noop=()=>{};get('ue2Canvas').getContext=()=>new Proxy({measureText:s=>({width:String(s).length*12})},{get:(obj,k)=>k in obj?obj[k]:noop});const storage=new Map(),session=new Map();const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};const sessionStorage={getItem:k=>session.get(k)??null,setItem:(k,v)=>session.set(k,String(v)),removeItem:k=>session.delete(k)};
 const context=vm.createContext({document:{getElementById:get,querySelectorAll:()=>[],body:new Element(),addEventListener:noop},window:{addEventListener:noop,devicePixelRatio:1},localStorage,sessionStorage,Image:class{constructor(){this.complete=false;this.naturalWidth=0}},Math,JSON,Number,String,Object,Array,Set,Map,Promise,Error,RegExp,Date,console,performance:{now:()=>1000},requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop,fetch:async()=>{throw Error('offline')}});vm.runInContext(src,context);
 const realGet=context.document.getElementById,dynamic=new Map();
 context.document.getElementById=id=>{
  if(['ue2Answers','ue2MapTileTray','ue2HelpTileTray'].includes(id)){
   const html=realGet('ue2DialogBody').innerHTML;
   if(!dynamic.has(id)||dynamic.get(id).originalHTML!==html){const e=new Element(id);e.innerHTML=html;e.originalHTML=html;dynamic.set(id,e)}
   return dynamic.get(id);
  }
  return realGet(id);
 };
 return{context,get,localStorage};}
function choose(env,index,buttonId){const buttons=env.context.document.getElementById('ue2Answers').querySelectorAll('[data-answer]');const b=buttons.find(b=>+b.dataset.answer===index);assert.ok(b);b.onclick();const check=env.get(buttonId);assert.ok(check.onclick);check.onclick();}
test('full gameplay: quiz -> introduction -> BPMN puzzle -> E2 -> gated help -> paper',()=>{const e=environment(),c=e.context;const quiz=vm.runInContext('QUIZ.map(x=>x.correct)',c);for(const x of quiz){vm.runInContext('openQuiz()',c);choose(e,x,'checkQuiz');}assert.equal(vm.runInContext('currentStage()',c),'e1');
 const e1=vm.runInContext('E1.map(x=>x.correct)',c);for(const x of e1){vm.runInContext('openE1()',c);choose(e,x,'checkStep')}assert.equal(vm.runInContext('currentStage()',c),'map');
 vm.runInContext('openMap()',c);for(let n=0;n<5;n++){
  const tray=c.document.getElementById('ue2MapTileTray').querySelectorAll('[data-tile]');
  const tile=tray.find(t=>+t.dataset.tile===n);assert.ok(tile?.onclick,'tile can be selected');tile.onclick();
  const slots=e.get('ue2DialogBody').querySelectorAll('#ue2MapBoard [data-slot]');
  const slot=slots.find(t=>+t.dataset.slot===n);assert.ok(slot?.onclick,'slot can receive tile');slot.onclick();
 }
 e.get('mapCheck').onclick();assert.equal(vm.runInContext('currentStage()',c),'e2');
 const e2=vm.runInContext('E2.map(x=>x.correct)',c);for(const x of e2){vm.runInContext('openE2()',c);choose(e,x,'checkStep')}assert.equal(vm.runInContext('currentStage()',c),'paper');
 vm.runInContext('openPaper()',c);assert.match(e.get('ue2DialogBody').innerHTML,/Zeichnen Sie/);e.get('paperHelp').onclick();assert.match(e.get('ue2DialogBody').innerHTML,/Sind Sie wirklich sicher/);e.get('helpMore').onclick();assert.match(e.get('ue2DialogBody').innerHTML,/Letzte Entscheidung/);e.get('helpUnlock').onclick();assert.match(e.get('ue2DialogBody').innerHTML,/BPMN-Vorlage/);
 assert.equal(vm.runInContext("progress.choices['ue-two-order-help']",c),'opened');assert.equal(vm.runInContext("Object.keys(progress.choices).filter(k=>progress.choices[k]==='done').length",c),18);vm.runInContext('openPaper()',c);e.get('paperDone').onclick();assert.equal(vm.runInContext('STAGES.filter(s=>stageDone(s.id)).length',c),5);assert.equal(JSON.parse(e.localStorage.getItem('cp-progress')).choices['ue-two-paper'],'done');
});
