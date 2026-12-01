import { body, cleanProgress, currentSession, emptyProgress, getActiveProgress, progressEpoch, fail, json, originOkay, progressStore, safeMessage } from '../lib/shared.mjs';
export default async function handler(req){
 try{
  const session=await currentSession(req);
  if(session?.role!=='student')return fail('Für geräteübergreifendes Speichern bitte anmelden.',401);
  const pstore=progressStore();
  if(req.method==='GET')return json({ok:true,progress:await getActiveProgress(session.user)});
  if(req.method!=='POST')return fail('Methode nicht erlaubt.',405);
  if(!originOkay(req))return fail('Nicht erlaubter Ursprung.',403);
  const incoming=cleanProgress(await body(req));
  const epoch=await progressEpoch(session.user);
  if(incoming.epoch!==epoch)return json({ok:true,reset:true,progress:{...emptyProgress(),epoch}});
  const old=await getActiveProgress(session.user);
  const merged=cleanProgress({...incoming,epoch,completed:[...old.completed,...incoming.completed],checked:[...old.checked,...incoming.checked],clues:[...(old.clues||[]),...(incoming.clues||[])],choices:{...(old.choices||{}),...(incoming.choices||{})}});
  await pstore.setJSON(session.user.id,{...merged,updatedAt:new Date().toISOString()});
  return json({ok:true,progress:merged});
 }catch(err){return safeMessage(err)}
}
