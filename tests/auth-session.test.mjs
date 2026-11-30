import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AUTH_URL,AUTH_ENABLED,DEV_ORIGIN,liveOn,createAuthSession} from '../src/auth-session.mjs';
const jwt='eyJhbGciOiJFZERTQSJ9.eyJzdWIiOiJ4In0.c2ln';
function fake(over={}){
 const calls=[];
 const ok=(data=null)=>async(...a)=>{calls.push(a);return {data,error:null};};
 return {calls,client:{
  signUp:{email:ok({user:{}})},forgetPassword:{emailOtp:ok({success:true})},signIn:{email:ok({user:{},session:{}})},signOut:ok(),
  emailOtp:{verifyEmail:ok({status:true}),sendVerificationOtp:ok({success:true}),resetPassword:ok({success:true})},getSession:async()=>({data:{session:{token:jwt},user:{emailVerified:true}},error:null}),...over}};
}
test('default off; disabled session never loads the SDK',async()=>{
 assert.equal(AUTH_ENABLED,false);
 let loaded=false;const s=createAuthSession({loadClient:async()=>{loaded=true;return fake().client;}});
 assert.deepEqual(await s.signIn('a@example.com','password123'),{ok:false,error:'disabled'});
 assert.equal(await s.getToken(),null);assert.equal(loaded,false);
});
test('auth goes through the same-origin Worker proxy; live only on the dev Worker origin, never on GitHub Pages',()=>{
 assert.equal(DEV_ORIGIN,'https://swfuji-api-dev.libertyyoshida.workers.dev');assert.equal(AUTH_URL,DEV_ORIGIN+'/neondb/auth');
 assert.equal(liveOn(DEV_ORIGIN),true);
 for(const o of ['https://libertyyoshida-sudo.github.io','http://localhost:8080',undefined,'null',DEV_ORIGIN+'.evil.example'])assert.equal(liveOn(o),false);
});
test('getToken returns only a compact JWT from session.token (set-auth-jwt), null otherwise',async()=>{
 assert.equal(await createAuthSession({enabled:true,loadClient:async()=>fake().client}).getToken(),jwt);
 for(const data of [null,{session:null},{session:{token:'opaque-session-id'}},{session:{token:''}}]){
  const s=createAuthSession({enabled:true,loadClient:async()=>fake({getSession:async()=>({data,error:null})}).client});
  assert.equal(await s.getToken(),null);
 }
 const boom=createAuthSession({enabled:true,loadClient:async()=>fake({getSession:async()=>{throw new Error('network secret');}}).client});
 assert.equal(await boom.getToken(),null);
});
test('inputs are validated before reaching the SDK',async()=>{
 const f=fake();const s=createAuthSession({enabled:true,loadClient:async()=>f.client});
 assert.deepEqual(await s.signIn('not-an-email','password123'),{ok:false,error:'invalid'});
 assert.deepEqual(await s.signIn('a@example.com','short'),{ok:false,error:'invalid'});
 assert.deepEqual(await s.signUp('a@example.com','password123',''),{ok:false,error:'invalid'});
 assert.deepEqual(await s.verifyEmail('a@example.com','12ab56'),{ok:false,error:'invalid'});
 assert.equal(f.calls.length,0);
});
test('happy paths call the official SDK methods with exact arguments',async()=>{
 const f=fake();const s=createAuthSession({enabled:true,loadClient:async()=>f.client});
 assert.deepEqual(await s.signUp(' A@Example.com ','password123','Traveler'),{ok:true});
 assert.deepEqual(await s.verifyEmail('a@example.com','123456'),{ok:true});
 assert.deepEqual(await s.signIn('a@example.com','password123'),{ok:true});
 assert.deepEqual(await s.signOut(),{ok:true});
 assert.deepEqual(f.calls,[[{email:'a@example.com',password:'password123',name:'Traveler'}],[{email:'a@example.com',otp:'123456'}],[{email:'a@example.com',password:'password123'}],[]]);
});
test('SDK errors map to fixed codes without leaking provider messages',async()=>{
 const err=(status,code)=>async()=>({data:null,error:{status,code,message:'provider detail user@x'}});
 const cases=[[401,'INVALID_EMAIL_OR_PASSWORD','invalid_credentials'],[403,'EMAIL_NOT_VERIFIED','unverified'],[429,'X','rate_limited'],[422,'USER_ALREADY_EXISTS','invalid'],[500,'X','unavailable']];
 for(const [status,code,want] of cases){
  const s=createAuthSession({enabled:true,loadClient:async()=>fake({signIn:{email:err(status,code)}}).client});
  assert.deepEqual(await s.signIn('a@example.com','password123'),{ok:false,error:want});
 }
 const t=createAuthSession({enabled:true,loadClient:async()=>fake({signIn:{email:async()=>{throw new Error('boom');}}}).client});
 assert.deepEqual(await t.signIn('a@example.com','password123'),{ok:false,error:'unavailable'});
 const l=createAuthSession({enabled:true,loadClient:async()=>{throw new Error('load');}});
 assert.deepEqual(await l.signIn('a@example.com','password123'),{ok:false,error:'unavailable'});
});
test('vendored SDK is pinned and the wrapper never persists tokens itself',()=>{
 const pkg=JSON.parse(readFileSync(new URL('../package.json',import.meta.url)));
 assert.equal(pkg.devDependencies['@neon/neon-js'],'0.10.2');
 const vendor=readFileSync(new URL('../src/vendor/neon-auth.mjs',import.meta.url),'utf8');
 assert.match(vendor,/export\s*\{[^}]*createAuthClient/);
 const src=readFileSync(new URL('../src/auth-session.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(src,/localStorage|sessionStorage|document\.cookie|console\./);
});
test('account page: auth UI only on the live origin, autocomplete hints, no raw error output',()=>{
 const html=readFileSync(new URL('../account.html',import.meta.url),'utf8');
 assert.match(html,/<div id="auth" hidden>/);assert.match(html,/const live=liveOn\(location\.origin\)/);
 assert.match(html,/getToken:auth\.getToken/);assert.match(html,/autocomplete="current-password"/);assert.match(html,/autocomplete="new-password"/);
 assert.match(html,/autocomplete="one-time-code"/);assert.match(html,/font-size:16px/);
 assert.doesNotMatch(html,/innerHTML=[^;]*(error|message)/);assert.match(html,/textContent=code\?authMessage/);
});
test('auth messages are fixed bilingual strings; unknown falls back safely',async()=>{
 const {authMessage}=await import('../src/auth-session.mjs');
 for(const c of ['invalid','invalid_credentials','unverified','rate_limited','unavailable','disabled','code_sent','verified','signed_out'])assert.match(authMessage(c),/ \/ /);
 assert.equal(authMessage('__proto__'),authMessage('unavailable'));assert.equal(authMessage('<x>'),authMessage('unavailable'));
});
test('sign-up verification: resend OTP uses the email-verification type',async()=>{
 const f=fake();const s=createAuthSession({enabled:true,loadClient:async()=>f.client});
 assert.deepEqual(await s.resendVerification(' A@example.com'),{ok:true});
 assert.deepEqual(f.calls,[[{email:'a@example.com',type:'email-verification'}]]);
 assert.deepEqual(await s.resendVerification('bad'),{ok:false,error:'invalid'});
 assert.deepEqual(await createAuthSession({loadClient:async()=>f.client}).resendVerification('a@example.com'),{ok:false,error:'disabled'});
});
test('password reset: request never reveals account existence; reset validates code and new password',async()=>{
 const f=fake();const s=createAuthSession({enabled:true,loadClient:async()=>f.client});
 assert.deepEqual(await s.requestPasswordReset(' A@example.com '),{ok:true});
 const missing=createAuthSession({enabled:true,loadClient:async()=>fake({forgetPassword:{emailOtp:async()=>({data:null,error:{status:400,code:'USER_NOT_FOUND'}})}}).client});
 assert.deepEqual(await missing.requestPasswordReset('b@example.com'),{ok:true});
 const limited=createAuthSession({enabled:true,loadClient:async()=>fake({forgetPassword:{emailOtp:async()=>({data:null,error:{status:429}})}}).client});
 assert.deepEqual(await limited.requestPasswordReset('b@example.com'),{ok:false,error:'rate_limited'});
 assert.deepEqual(await s.resetPassword('a@example.com','123456','newpassword1'),{ok:true});
 assert.deepEqual(await s.resetPassword('a@example.com','12345','newpassword1'),{ok:false,error:'invalid'});
 assert.deepEqual(await s.resetPassword('a@example.com','123456','short'),{ok:false,error:'invalid'});
 assert.deepEqual(f.calls,[[{email:'a@example.com'}],[{email:'a@example.com',otp:'123456',password:'newpassword1'}]]);
 assert.deepEqual(await createAuthSession({loadClient:async()=>f.client}).requestPasswordReset('a@example.com'),{ok:false,error:'disabled'});
 const html=readFileSync(new URL('../account.html',import.meta.url),'utf8');
 assert.match(html,/<form id="reset-request">/);assert.match(html,/<form id="reset" hidden>/);
 assert.match(html,/id="reset"[\s\S]*autocomplete="new-password"/);
 const {authMessage}=await import('../src/auth-session.mjs');assert.match(authMessage('reset_sent'),/登録/);assert.match(authMessage('reset_done'),/ \/ /);
});
