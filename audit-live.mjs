// Read-only, narrowly scoped check of the owner's published site. Never uploads.
const headers = ['content-security-policy','x-content-type-options','referrer-policy','x-frame-options','permissions-policy'];
const cases = [
  ['https://jan-fonseka.de/',200],
  ['https://www.jan-fonseka.de/',200],
  ['http://jan-fonseka.de/',301],
  ['http://www.jan-fonseka.de/',301],
  ...['index.html','impressum.html','datenschutz.html','styles.css','script.js','site.config.js','assets/inter-latin.woff2','assets/jan-fonseka.webp','404.html'].map(path=>[`https://jan-fonseka.de/${path}`,200]),
  ...['codex-final-check-not-found','.git/config','.env','README.md','AGENTS.md','build.mjs','release.config.mjs','assets/','backup/','backups/'].map(path=>[`https://jan-fonseka.de/${path}`,'blocked']),
];
let failures=0;
for(const [url, expected] of cases) {
  try {
    const response = await fetch(url,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(15000)});
    const statusOK = expected==='blocked' ? [403,404].includes(response.status) : response.status===expected;
    const isHTTPS = url.startsWith('https:');
    const missing = isHTTPS ? headers.filter(name=>!response.headers.get(name)) : [];
    const redirectOK = !url.startsWith('http:') || response.headers.get('location')?.startsWith('https:');
    const pass = statusOK && redirectOK && missing.length===0 && !response.headers.get('set-cookie');
    if(!pass) failures++;
    console.log(JSON.stringify({url,status:response.status,pass,missing,location:response.headers.get('location'),setCookie:!!response.headers.get('set-cookie'),hsts:response.headers.get('strict-transport-security')}));
  } catch(error) { failures++; console.log(JSON.stringify({url,pass:false,error:error.message})); }
}
console.log(`Read-only live check: ${cases.length-failures}/${cases.length} passed. HTTPS certificate validation was not bypassed.`);
process.exitCode=failures?1:0;
