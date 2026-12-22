const hits=new Map();
export function rateLimit(key,limit=5,windowMs=10*60*1000){
  const now=Date.now();
  const arr=(hits.get(key)||[]).filter(t=>now-t<windowMs);
  if(arr.length>=limit){hits.set(key,arr);return false}
  arr.push(now);hits.set(key,arr);return true;
}
export function clientKey(req){
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||req.headers.get('x-real-ip')||'unknown';
}
