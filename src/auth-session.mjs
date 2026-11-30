// Thin wrapper over the vendored official Neon Auth SDK (@neon/neon-js 0.10.2, src/vendor/neon-auth.mjs).
// Default off; the SDK is loaded lazily only when enabled. The SDK keeps the session in its HTTP-only cookie.
export const AUTH_ENABLED=false;
export const AUTH_URL='https://ep-wandering-unit-bibjs78v.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth';
const email=/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const jwt=/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const loadSdk=async()=>(await import('./vendor/neon-auth.mjs')).createAuthClient(AUTH_URL);
const code=s=>s===401?'invalid_credentials':s===403?'unverified':s===429?'rate_limited':s===400||s===422?'invalid':'unavailable';
export function createAuthSession({enabled=AUTH_ENABLED,loadClient=loadSdk}={}){
 let client;
 const get=async()=>client??=await loadClient();
 const run=async fn=>{
  if(!enabled)return {ok:false,error:'disabled'};
  try{const r=await fn(await get());return r?.error?{ok:false,error:code(r.error.status)}:{ok:true};}
  catch{return {ok:false,error:'unavailable'};}
 };
 const norm=v=>String(v??'').trim().toLowerCase();
 const validPw=p=>typeof p==='string'&&p.length>=8&&p.length<=128;
 const invalid={ok:false,error:'invalid'};
 return {
  signUp:async(e,password,name)=>{
   const em=norm(e),n=String(name??'').trim();
   if(!email.test(em)||!validPw(password)||!n||n.length>80)return enabled?invalid:{ok:false,error:'disabled'};
   return run(c=>c.signUp.email({email:em,password,name:n}));
  },
  verifyEmail:async(e,otp)=>{
   const em=norm(e);
   if(!email.test(em)||!/^\d{6}$/.test(String(otp)))return enabled?invalid:{ok:false,error:'disabled'};
   return run(c=>c.emailOtp.verifyEmail({email:em,otp:String(otp)}));
  },
  signIn:async(e,password)=>{
   const em=norm(e);
   if(!enabled)return {ok:false,error:'disabled'};
   if(!email.test(em)||!validPw(password))return invalid;
   return run(c=>c.signIn.email({email:em,password}));
  },
  signOut:async()=>run(c=>c.signOut()),
  getToken:async()=>{
   if(!enabled)return null;
   try{const t=(await (await get()).getSession())?.data?.session?.token;return typeof t==='string'&&jwt.test(t)?t:null;}
   catch{return null;}
  }
 };
}
