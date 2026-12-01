import { randomBytes } from 'node:crypto';
import { body, clearFailedLogin, currentSession, emptyProgress, equalSecret, fail, getActiveProgress, hashPassword, json, originOkay, progressStore, safeMessage, settingsStore, rateLimited, noteFailedLogin, sessionHash, sessionStore, startSession, userStore } from '../lib/shared.mjs';
export default async function handler(req){
 try{
  if(req.method==='GET'){
   const s=await currentSession(req);if(s?.role!=='teacher')return fail('Lehrerzugang erforderlich.',401);
   const users=userStore(); const results=[];
   for await(const page of users.list({paginate:true}))for(const entry of page.blobs){
    const u=await users.get(entry.key,{type:'json'});if(!u)continue;
    const p=await getActiveProgress(u);
    results.push({key:entry.key,id:u.id,nick:u.nick,klasse:u.klasse,createdAt:u.createdAt,roomProgress:{einkauf:['regal','plan','gespraech','terminal','budget','umwelt'].filter(x=>p.completed.includes(x)).length,vertrieb:p.completed.filter(x=>x.startsWith('v-')).length,personal:p.completed.filter(x=>x.startsWith('p-')).length,buchhaltung:p.completed.filter(x=>x.startsWith('b-')).length,produktion:p.completed.filter(x=>x.startsWith('q-')).length},completed:p.completed||[],clueCount:(p.clues||[]).length,askedCount:Object.keys(p.choices||{}).filter(k=>k.startsWith('ask-')&&p.choices[k]==='done').length,
      ue2Einkauf:[
       ['ue-two-quiz-a','ue-two-quiz-b','ue-two-quiz-c','ue-two-quiz-d','ue-two-quiz-e'],
       ['ue-two-intro-a','ue-two-intro-b','ue-two-intro-c','ue-two-intro-d'],
       ['ue-two-intro-bpmn'],
       ['ue-two-order-a','ue-two-order-b','ue-two-order-c','ue-two-order-d','ue-two-order-e','ue-two-order-f','ue-two-order-g','ue-two-order-h'],
       ['ue-two-paper']
      ].filter(section=>section.every(id=>p.choices?.[id]==='done')).length,
      xp:p.xp||0,updatedAt:p.updatedAt||null});
   }
   results.sort((a,b)=>a.klasse.localeCompare(b.klasse,'de')||a.nick.localeCompare(b.nick,'de'));
   return json({ok:true,users:results});
  }
  if(req.method!=='POST')return fail('Methode nicht erlaubt.',405);
  if(!originOkay(req))return fail('Nicht erlaubter Ursprung.',403);
  const data=await body(req);
  if(data.action==='login'){
   const code=process.env.TEACHER_ACCESS_CODE;
   if(!code||code.length<12)return fail('Lehrerzugang noch nicht eingerichtet: TEACHER_ACCESS_CODE benötigt mindestens 12 Zeichen.',503);
   const scope='teacher';if(await rateLimited(req,scope,6))return fail('Zu viele Versuche. Bitte später erneut anmelden.',429);
   if(typeof data.code!=='string'||!equalSecret(data.code,code)){await noteFailedLogin(req,scope);return fail('Lehrercode ungültig.',403)}
   await clearFailedLogin(req,scope);
   const sess=await startSession('teacher');
   return json({ok:true,role:'teacher'},200,{'Set-Cookie':sess.header});
  }
  const s=await currentSession(req);if(s?.role!=='teacher')return fail('Lehrerzugang erforderlich.',401);
  const users=userStore(),progress=progressStore();
  if(data.action==='reset-all'){
   if(data.confirm!=='ALLE')return fail('Zur Bestätigung ALLE eingeben.');
   await settingsStore().setJSON('reset-epoch',{epoch:randomBytes(16).toString('hex')});
   const {deletedBlobs}=await progress.deleteAll();return json({ok:true,message:`Fortschritte gelöscht (${deletedBlobs} Datensätze).`});
  }
  if(!['delete-user','reset-user','reset-password'].includes(data.action))return fail('Aktion unbekannt.');
  const key=String(data.key||''); if(!/^user-[a-f0-9]{64}$/.test(key))return fail('Ungültige Nutzerkennung.');
  const user=await users.get(key,{type:'json'});if(!user)return fail('Nutzer nicht gefunden.',404);
  if(data.action==='delete-user'){
   if(data.confirm!==user.nick)return fail('Nickname zur Bestätigung eingeben.');
   await users.delete(key); await progress.delete(user.id);
   return json({ok:true,message:'Nutzer und Fortschritt gelöscht.'});
  }
  if(data.action==='reset-user'){
   await users.setJSON(key,{...user,progressVersion:Number(user.progressVersion||0)+1});
   await progress.delete(user.id);return json({ok:true,message:'Fortschritt zurückgesetzt.'});
  }
  const temporary=randomBytes(10).toString('base64url');
  const next=await hashPassword(temporary);
  await users.setJSON(key,{...user,...next,version:(user.version||0)+1});
  return json({ok:true,message:'Neues Einmalpasswort erstellt. Es wird nur jetzt angezeigt.',temporary});
 }catch(err){return safeMessage(err)}
}
