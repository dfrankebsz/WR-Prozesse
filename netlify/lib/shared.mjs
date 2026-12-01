import { randomBytes, scrypt as rawScrypt, createHash, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { getStore } from '@netlify/blobs';
const scrypt=promisify(rawScrypt);
import {ALL_MISSION_IDS,ALL_CHECK_IDS,ALL_CLUES,ROOM_ORDER} from '../../public/rooms-data.js';
export const MISSIONS=ALL_MISSION_IDS;
export const USER_STORE='campusprint-v1-users';
export const PROGRESS_STORE='campusprint-v1-progress';
export const SESSION_STORE='campusprint-v1-sessions';
export const SETTINGS_STORE='campusprint-v1-settings';
export const RATE_STORE='campusprint-v1-login-limits';
export const store=name=>getStore({name,consistency:'strong'});
export const userStore=()=>store(USER_STORE);
export const progressStore=()=>store(PROGRESS_STORE);
export const sessionStore=()=>store(SESSION_STORE);
export const settingsStore=()=>store(SETTINGS_STORE);
export const rateStore=()=>store(RATE_STORE);
export function rateKey(req,scope){const peer=req.headers.get('x-nf-client-connection-ip')||req.headers.get('cf-connecting-ip')||'unknown-client';return 'attempt-'+createHash('sha256').update(scope+'|'+peer).digest('hex');}
export async function rateLimited(req,scope,limit=8){const old=await rateStore().get(rateKey(req,scope),{type:'json'});return old?.until>Date.now()&&old.count>=limit;}
export async function noteFailedLogin(req,scope){const key=rateKey(req,scope),s=rateStore();const old=await s.get(key,{type:'json'});const active=old?.until>Date.now()?old:{count:0,until:Date.now()+15*60*1000};await s.setJSON(key,{count:active.count+1,until:active.until});}
export async function clearFailedLogin(req,scope){await rateStore().delete(rateKey(req,scope));}
export async function progressEpoch(user){const global=await settingsStore().get('reset-epoch',{type:'json'});return `${global?.epoch||'initial'}:${Number(user.progressVersion||0)}`;}
export async function getActiveProgress(user){const epoch=await progressEpoch(user);const saved=await progressStore().get(user.id,{type:'json'});return saved?.epoch===epoch?{...cleanProgress(saved),updatedAt:saved.updatedAt||null}:{...emptyProgress(),epoch};}
export const json=(obj,status=200,extra={})=>new Response(JSON.stringify(obj),{
  status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}
});
export const fail=(message,status=400)=>json({ok:false,error:message},status);
export function originOkay(req){
 const origin=req.headers.get('origin');
 if(!origin)return true;
 try{return new URL(origin).host===new URL(req.url).host;}catch{return false;}
}
export async function body(req){
 const text=await req.text(); if(text.length>15000)throw Error('Anfrage zu groß.');
 try{return JSON.parse(text||'{}')}catch{throw Error('Ungültige Anfrage.')} 
}
export const keyFor=(klasse,nick)=>'user-'+createHash('sha256').update(`${klasse.trim().toLocaleLowerCase('de-DE')}|${nick.trim().toLocaleLowerCase('de-DE')}`).digest('hex');
export function validateCredentials({klasse,nick,password}){
 if(typeof klasse!=='string'||!(/^[\p{L}\p{N} ._-]{2,28}$/u).test(klasse.trim()))return 'Klasse: 2–28 Zeichen (Buchstaben, Zahlen, Leerzeichen, Punkt, Bindestrich).';
 if(typeof nick!=='string'||!(/^[\p{L}\p{N} _-]{3,24}$/u).test(nick.trim()))return 'Nickname: 3–24 Zeichen, keine Sonderzeichen außer _ und -.';
 if(typeof password!=='string'||password.length<8||password.length>128)return 'Passwort: 8–128 Zeichen.';
 return null;
}
export async function hashPassword(password,salt=randomBytes(16).toString('hex')){
 const out=await scrypt(password,salt,64,{N:16384,r:8,p:1});
 return {salt,hash:Buffer.from(out).toString('hex')};
}
export async function verifyPassword(password,user){
 if(!user?.salt||!user?.hash)return false;
 const p=await hashPassword(password,user.salt);
 const a=Buffer.from(p.hash,'hex'),b=Buffer.from(user.hash,'hex');
 return a.length===b.length && timingSafeEqual(a,b);
}
export function equalSecret(a,b){
 const aa=createHash('sha256').update(String(a)).digest();
 const bb=createHash('sha256').update(String(b)).digest();
 return timingSafeEqual(aa,bb);
}
export const CLUES=[...new Set(['talk-kaya','talk-roth','talk-neumann','talk-jule','script-main','script-taskbedarf','script-taskanbieter','script-taskbestellung','script-job-kaya','script-job-roth','script-job-neumann','script-goal-cost','script-goal-supply','script-goal-fair','quality',...Object.keys(ALL_CLUES)])];
export function cleanProgress(raw={}){
 const completed=Array.isArray(raw.completed)?[...new Set(raw.completed.filter(x=>MISSIONS.includes(x)))]:[];
 const checked=Array.isArray(raw.checked)?[...new Set(raw.checked.filter(x=>ALL_CHECK_IDS.includes(x)))]:[];
 const clues=Array.isArray(raw.clues)?[...new Set(raw.clues.filter(x=>CLUES.includes(x)))]:[];
 const choices=Object.fromEntries(Object.entries(raw.choices&&typeof raw.choices==='object'&&!Array.isArray(raw.choices)?raw.choices:{}).filter(([k,v])=>/^[a-z-]{1,28}$/.test(k)&&typeof v==='string'&&/^[a-z-]{1,28}$/.test(v)).slice(0,135));
 const outfit=['classic','mint','sunset','violet'].includes(raw.outfit)?raw.outfit:'classic';
 const x=Number(raw.position?.x),y=Number(raw.position?.y);
 return {completed,checked,clues,choices,outfit,room:ROOM_ORDER.includes(raw.room)?raw.room:'einkauf',homeRoom:ROOM_ORDER.includes(raw.homeRoom)?raw.homeRoom:'einkauf',epoch:typeof raw.epoch==='string'?raw.epoch.slice(0,100):'',position:{x:Number.isFinite(x)?Math.max(450,Math.min(1200,x)):775,y:Number.isFinite(y)?Math.max(410,Math.min(845,y)):765},xp:completed.length*75+clues.length*9,coins:completed.length*12+clues.length*2};
}
export const emptyProgress=()=>cleanProgress({});
export const getCookie=(req,name)=>{const value=(req.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='));return value?decodeURIComponent(value.slice(name.length+1)):null};
export const sessionHash=token=>createHash('sha256').update(token).digest('hex');
export async function startSession(role,userKey=null,version=0){
 const token=randomBytes(32).toString('hex');
 const expires=Date.now()+(role==='teacher'?8*3600*1000:7*24*3600*1000);
 await sessionStore().setJSON(sessionHash(token),{role,userKey,version,expires});
 return {token,header:`cp_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${Math.floor((expires-Date.now())/1000)}`};
}
export async function currentSession(req){
 const token=getCookie(req,'cp_session');if(!token||!(/^[a-f0-9]{64}$/).test(token))return null;
 const sess=await sessionStore().get(sessionHash(token),{type:'json'});
 if(!sess||sess.expires<Date.now())return null;
 if(sess.role==='teacher')return {role:'teacher',token};
 const user=await userStore().get(sess.userKey,{type:'json'});
 if(!user||Number(user.version||0)!==Number(sess.version||0))return null;
 return {role:'student',token,key:sess.userKey,user};
}
export const publicUser=u=>({nick:u.nick,klasse:u.klasse});
export function safeMessage(err){console.error('CampusPrint server error:',err);return fail('Serveranfrage fehlgeschlagen. Versuchen Sie es später erneut.',500);}
