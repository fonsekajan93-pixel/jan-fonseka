import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { siteConfig } from './site.config.js';

const root = dirname(fileURLToPath(import.meta.url));
const pages = ['index.html','impressum.html','datenschutz.html','404.html'];
const documents = Object.fromEntries(await Promise.all(pages.map(async name => [name, await readFile(join(root,name),'utf8')])));
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
for (const [name,html] of Object.entries(documents)) {
  assert.equal(ids(html).length,new Set(ids(html)).size,`${name}: duplicate IDs`);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`${name}: one h1 required`);
  assert.match(html,/<html lang="de">/);
  assert.match(html,/<footer\b[\s\S]*href="\/?impressum.html"[\s\S]*href="\/?datenschutz.html"/);
  assert.doesNotMatch(html,/wa\.me\/|api\.whatsapp|@gmail\.|<form\b|<iframe\b|<script[^>]+src="https?:/i);
  if (name === 'impressum.html') {
    assert.deepEqual([...html.matchAll(/href="(tel:[^"]+)"/g)].map(match => match[1]), ['tel:+491743279098']);
    assert.match(html, /href="tel:\+491743279098">0174 3279098<\/a>/);
    assert.doesNotMatch(html.replace('tel:+491743279098', ''), /tel:|\+49\s*\d/);
  } else assert.doesNotMatch(html, /tel:|\+49\s*\d|0174\s*3279098/);
  for (const link of html.matchAll(/<a\b[^>]*>/g)) {
    if (/target="_blank"/.test(link[0])) assert.match(link[0],/rel="noopener noreferrer"/);
  }
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (/^https:\/\//.test(href)) continue;
    if (/^mailto:/.test(href)) { assert(siteConfig.emailVerified); assert(href.startsWith(`mailto:${siteConfig.email}`)); continue; }
    if (href === 'tel:+491743279098' && name === 'impressum.html') continue;
    assert(!/^[a-z]+:/i.test(href),`${name}: unexpected URL scheme`);
    const [path,fragment] = href.replace(/^\//,'').split('#');
    const target = path || name;
    await access(join(root,target));
    if (fragment) assert(ids(documents[target] || await readFile(join(root,target),'utf8')).includes(fragment),`${name}: missing ${href}`);
  }
}
for (const date of ['2027-01-11','2027-02-12','2027-03-22','2027-07-27']) assert(documents['index.html'].includes(`datetime="${date}"`));
const applicationSubject = 'Anfrage Bewerbungsunterlagen Jan Fonseka';
assert.match(documents['impressum.html'], /Wirtschafts-Identifikationsnummer gemäß § 139c AO: DE463760275/);
assert.doesNotMatch(documents['impressum.html'], /Umsatzsteuer[^<]*DE463760275/);
assert.match(documents['datenschutz.html'], /Zielpostfach werden bei STRATO geführt/);
assert.match(documents['datenschutz.html'], /auf meinem Rechner archiviert/);
assert.match(documents['datenschutz.html'], /lokalen Archivkopien/);
assert.match(documents['datenschutz.html'], /Ich prüfe erledigte Anfragen regelmäßig/);
assert.match(documents['datenschutz.html'], /Dabei lösche ich auch die entsprechenden lokalen Archivkopien/);
assert.doesNotMatch(documents['datenschutz.html'], /Ich lade diese Protokolle nicht zur dauerhaften Speicherung herunter/);
assert.doesNotMatch(documents['datenschutz.html'], /Nachrichten lösche ich, sobald die Anfrage/);
const home = documents['index.html'];
assert.match(home, /href="mailto:kontakt@jan-fonseka.de\?subject=Anfrage%20Bewerbungsunterlagen%20Jan%20Fonseka"/);
assert.doesNotMatch(home, /data-email-disclosure|ohne JavaScript|Lebenslauf anfragen/);
if (siteConfig.resumeUrl) {
  const pdf = await readFile(join(root, siteConfig.resumeUrl));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', 'resume must be a real PDF');
  for (const tag of home.matchAll(/<a\b[^>]*data-resume\b[^>]*>/g)) {
    assert(tag[0].includes(`href="${siteConfig.resumeUrl}"`), 'resume is reachable without JavaScript');
    assert.match(tag[0], /aria-label="Lebenslauf ansehen \(PDF\)"/);
  }
  assert.match(home, /download="lebenslauf-jan-fonseka.pdf"/);
}
if (!siteConfig.emailVerified) {
  for (const html of Object.values(documents)) assert.doesNotMatch(html,/href="mailto:/);
  assert.match(documents['index.html'],/data-contact-status/);
} else {
  assert.doesNotMatch(documents['index.html'],/data-contact-status|E-Mail-Kontakt wird vorbereitet/);
  for (const legalPage of ['impressum.html','datenschutz.html']) {
    assert.match(documents[legalPage],new RegExp(`href="mailto:${siteConfig.email.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}"`));
    assert.doesNotMatch(documents[legalPage],/data-legal-blocker|Arbeitsfassung|Freigabeblocker/);
  }
}
const styles = await readFile(join(root,'styles.css'),'utf8');
assert.doesNotMatch(styles,/@import|url\(["']?https?:/);
assert.match(styles,/:focus-visible/);
assert.match(styles,/prefers-reduced-motion/);
const script = await readFile(join(root,'script.js'),'utf8');
assert.doesNotMatch(script,/innerHTML|outerHTML|document\.write|eval\(|localStorage|sessionStorage|document\.cookie|fetch\(/);
const headers = await readFile(join(root,'.htaccess'),'utf8');
assert.match(headers,/Options -Indexes/);
assert.match(headers,/frame-ancestors 'none'/);
assert.match(headers,/script-src 'self'/);
assert.doesNotMatch(headers,/^Header.*(?:unsafe-inline|unsafe-eval|Strict-Transport-Security)/m);
assert.match(headers,/ErrorDocument 404 \/404.html/);
console.log('PASS: static links, IDs, local assets, contact consistency, privacy and security invariants');

// Exercise both contact states without enabling an unverified real-world mailbox.
async function contactFixture({verified=true, clipboardFails=false, secure=true, email=siteConfig.email, resumeUrl=''}={}) {
  const events = {};
  const address = {textContent:''};
  const writeLink = {href:'impressum.html#kontakt'};
  const status = {textContent:''};
  const label = {textContent:'Lebenslauf'};
  const resume = {href:'#kontakt',querySelector:()=>label,setAttribute(){}};
  const note = {textContent:'pending'};
  const subjectLink = {href:'impressum.html#kontakt',dataset:{emailSubject:applicationSubject}};
  const copy = {hidden:true,textContent:'E-Mail kopieren',addEventListener:(event,fn)=>{events.copy=fn;}};
  let copied = '';
  const document = {
    querySelector: selector => ({'.copy-email':copy,'.copy-status':status}[selector] || null),
    querySelectorAll: selector => ({'[data-resume]':[resume],'[data-resume-note]':[note],'[data-email-address]':[address],'[data-email-write]':[writeLink],'[data-email-subject]':[subjectLink]}[selector] || []),
  };
  const source = script.replace(/^import[^\n]+\n/,'');
  runInNewContext(source,{siteConfig:{...siteConfig,email,emailVerified:verified,resumeUrl},document,window:{matchMedia:()=>({matches:false}),isSecureContext:secure},navigator:{clipboard:{writeText:async value=>{if(clipboardFails)throw new Error('denied'); copied=value;}}},Date});
  return {events,address,writeLink,status,resume,label,note,subjectLink,copy,getCopied:()=>copied};
}
const pending = await contactFixture({verified:false});
assert(pending.copy.hidden);
assert.equal(pending.address.textContent,'');
assert.equal(pending.resume.href,'#kontakt');
const ready = await contactFixture();
assert(!ready.copy.hidden);
assert.equal(ready.resume.href,`mailto:${siteConfig.email}?subject=${encodeURIComponent('Anfrage Lebenslauf Jan Fonseka')}`);
assert.equal(ready.address.textContent,siteConfig.email);
assert.equal(ready.writeLink.href,`mailto:${siteConfig.email}`);
assert.equal(new URL(ready.subjectLink.href).searchParams.get('subject'),applicationSubject);
await ready.events.copy();
assert.equal(ready.getCopied(),siteConfig.email);
assert.match(ready.status.textContent,/kopiert/);
const denied = await contactFixture({clipboardFails:true});
await denied.events.copy();
assert.match(denied.status.textContent,/markieren und kopieren/);
assert((await contactFixture({secure:false})).copy.hidden);
assert((await contactFixture({email:'bad\r\nBcc:injected@example.test'})).copy.hidden);
assert.equal((await contactFixture({resumeUrl:'javascript:alert(1)'})).resume.href,`mailto:${siteConfig.email}?subject=${encodeURIComponent('Anfrage Lebenslauf Jan Fonseka')}`);
assert.equal((await contactFixture({resumeUrl:'assets/lebenslauf-jan-fonseka.pdf'})).resume.href,'assets/lebenslauf-jan-fonseka.pdf');
console.log('PASS: direct email, encoded application subject, clipboard success/failure, insecure context, invalid values, resume states');

const color = name => styles.match(new RegExp(`--${name}: (#[a-f0-9]{6})`,'i'))[1];
const luminance = hex => hex.slice(1).match(/../g).map(part=>parseInt(part,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const contrasts = [];
for (const foreground of ['text','muted','accent']) for (const background of ['bg','surface','surface-deep']) {
  const values=[luminance(color(foreground)),luminance(color(background))].sort((a,b)=>b-a);
  const ratio=(values[0]+.05)/(values[1]+.05);
  assert(ratio>=4.5,`${foreground}/${background}: insufficient normal text contrast`);
  contrasts.push({foreground,background,ratio:Number(ratio.toFixed(2))});
}
console.log('PASS: base text colors meet 4.5:1 contrast',JSON.stringify(contrasts));

if (process.argv[2]) {
  const origin = new URL(process.argv[2]);
  assert(origin.protocol==='http:' && origin.hostname==='127.0.0.1','HTTP tests only target the local preview');
  const expectedHeaders=['content-security-policy','x-content-type-options','referrer-policy','x-frame-options','permissions-policy'];
  const files = [...pages,'styles.css','script.js','site.config.js','assets/favicon.svg','assets/inter-latin.woff2','assets/jan-fonseka.webp','assets/cisco-netzwerkplan.png',...(siteConfig.resumeUrl?[siteConfig.resumeUrl]:[])];
  for (const file of files) {
    const response=await fetch(new URL(file,origin));
    assert.equal(response.status,200,file);
    for(const header of expectedHeaders) assert(response.headers.get(header),`${file}: missing ${header}`);
    assert.equal(response.headers.get('set-cookie'),null,`${file}: unexpected cookie`);
    const body = new Uint8Array(await response.arrayBuffer());
    assert(body.byteLength>0,`${file}: empty`);
    if(file.endsWith('.pdf')) {
      assert.match(response.headers.get('content-type'),/^application\/pdf/);
      assert.equal(Buffer.from(body.subarray(0,5)).toString(),'%PDF-');
      assert.equal(response.headers.get('content-disposition'),'inline');
      assert.doesNotMatch(response.headers.get('content-security-policy'),/object-src 'none'|script-src 'none'/);
      assert.match(response.headers.get('content-security-policy'),/frame-ancestors 'none'/);
    } else assert.match(response.headers.get('content-security-policy'),/object-src 'none'/);
  }
  for (const file of ['missing/path','.git/config','.env','README.md','AGENTS.md','release.config.mjs','build.mjs','preview.mjs','test.mjs','.htaccess','assets/','assets/jan-fonseka.jpg',...(!siteConfig.resumeUrl?['assets/lebenslauf-jan-fonseka.pdf']:[])]) {
    const response=await fetch(new URL(file,origin));
    assert.equal(response.status,404,file);
    assert.match(await response.text(),/Seite nicht gefunden/);
  }
  assert.equal((await fetch(origin,{method:'POST'})).status,405);
  console.log('PASS: local HTTP resources, headers, no Set-Cookie, custom 404 and internal-file access restrictions');
}
