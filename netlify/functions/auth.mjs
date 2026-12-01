import { randomUUID } from 'node:crypto';
import { body, clearFailedLogin, currentSession, emptyProgress, getActiveProgress, progressEpoch, fail, noteFailedLogin, rateLimited, hashPassword, json, keyFor, originOkay, progressStore, publicUser, safeMessage, sessionHash, sessionStore, startSession, userStore, validateCredentials, verifyPassword } from '../lib/shared.mjs';
export default async function handler(req){
 try{
  if(req.method==='GET'){
   const session=await currentSession(req);
   if(!session)return json({ok:true,role:'guest'});
   if(session.role==='teacher')return json({ok:true,role:'teacher'});
   const progress=await getActiveProgress(session.user);
   return json({ok:true,role:'student',user:publicUser(session.user),progress});
  }
  if(req.method!=='POST')return fail('Methode nicht erlaubt.',405);
  if(!originOkay(req))return fail('Nicht erlaubter Ursprung.',403);
  const data=await body(req),action=data.action;
  if(action==='logout'){
   const current=await currentSession(req);
   if(current)await sessionStore().delete(sessionHash(current.token));
   return json({ok:true},200, {'Set-Cookie':'cp_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'});
  }
  if(action==='change-password'){
   const s=await currentSession(req);if(s?.role!=='student')return fail('Bitte anmelden.',401);
   if(!await verifyPassword(String(data.oldPassword||''),s.user))return fail('Altes Passwort stimmt nicht.',403);
   if(typeof data.newPassword!=='string'||data.newPassword.length<8||data.newPassword.length>128)return fail('Neues Passwort: 8–128 Zeichen.');
   const newPw=await hashPassword(data.newPassword);
   await userStore().setJSON(s.key,{...s.user,...newPw,version:(s.user.version||0)+1});
   await sessionStore().delete(sessionHash(s.token));
   return json({ok:true,message:'Passwort geändert. Bitte neu anmelden.'},200,{'Set-Cookie':'cp_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'});
  }
  const {klasse,nick,password}=data;const invalid=validateCredentials({klasse,nick,password});if(invalid)return fail(invalid);
  const key=keyFor(klasse,nick);const users=userStore();
  if(action==='register'){
   const pw=await hashPassword(password);
   const record={id:'u-'+randomUUID(),klasse:klasse.trim(),nick:nick.trim(),...pw,version:0,progressVersion:0,createdAt:new Date().toISOString()};
   const result=await users.setJSON(key,record,{onlyIfNew:true});
   if(!result.modified)return fail('Dieser Nickname existiert in dieser Klasse bereits.',409);
   await progressStore().setJSON(record.id,{...emptyProgress(),epoch:await progressEpoch(record)});
   const sess=await startSession('student',key,0);
   return json({ok:true,role:'student',user:publicUser(record),progress:{...emptyProgress(),epoch:await progressEpoch(record)}},201,{'Set-Cookie':sess.header});
  }
  if(action==='login'){
   const scope='student:'+key;
   if(await rateLimited(req,scope))return fail('Zu viele Anmeldeversuche. Versuchen Sie es in etwa 15 Minuten erneut.',429);
   const record=await users.get(key,{type:'json'});
   if(!record||!await verifyPassword(password,record)){await noteFailedLogin(req,scope);return fail('Klasse, Nickname oder Passwort stimmt nicht.',401)}
   await clearFailedLogin(req,scope);
   const sess=await startSession('student',key,record.version||0);
   const progress=await getActiveProgress(record);
   return json({ok:true,role:'student',user:publicUser(record),progress},200,{'Set-Cookie':sess.header});
  }
  return fail('Aktion unbekannt.');
 }catch(err){return safeMessage(err)}
}
