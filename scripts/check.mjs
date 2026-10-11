import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');const report=JSON.parse(await readFile('dist/build-report.json','utf8'));
let count=0,promptPages=0,promptCount=0;const errors=[];const promptTexts=new Set();const basePath=report.basePath||'';
async function walk(dir){for(const item of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,item.name);if(item.isDirectory())await walk(p);else if(p.endsWith('.html')){
const html=await readFile(p,'utf8');count++;
if(path.relative(root,p).split(path.sep)[0]==='motion'){
 promptPages++;
 const cards=[...html.matchAll(/<article class="remix-card" data-ready-prompt>/g)];
 promptCount+=cards.length;
 if(cards.length!==3)errors.push(`${p}: expected 3 AI prompt cards`);
 if(!html.includes('</section>\n<section class="lesson remix"'))errors.push(`${p}: AI prompts must follow code section`);
 if(!html.includes('id="ai-code-context" hidden'))errors.push(`${p}: missing supporting source context`);
 for(const m of html.matchAll(/<p class="ready-prompt-text" id="([^"]+)">([\s\S]*?)<\/p>/g)){
  if(m[2].length<80||promptTexts.has(m[2]))errors.push(`${p}: empty or duplicated prompt`);
  promptTexts.add(m[2]);
  if(!html.includes(`data-copy="#${m[1]}"`)||!html.includes(`data-copy-with-code="#${m[1]}"`))errors.push(`${p}: missing copy control`);
 }
 for(const m of html.matchAll(/data-source="#([^"]+)"/g))if(!html.includes(`id="${m[1]}"`))errors.push(`${p}: invalid source selector`);
}
if(!html.includes('<h1>')&&!html.match(/<h1\s/))errors.push(`${p}: missing H1`);
if(!html.includes('<meta name="description"'))errors.push(`${p}: missing description`);
for(const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){
let urlPath=m[1];if(basePath){if(!urlPath.startsWith(basePath+'/')){errors.push(`${path.relative(root,p)} -> unprefixed ${urlPath}`);continue;}urlPath=urlPath.slice(basePath.length);}let dest=path.join(root,urlPath);try{const info=await stat(dest);if(info.isDirectory())await stat(path.join(dest,'index.html'));}catch{errors.push(`${path.relative(root,p)} -> ${m[1]}`);}}
}}}
await walk(root);
if(report.motions!==61)errors.push('Motion count is not 61');
if(promptPages!==61||promptCount!==183||promptTexts.size!==183)errors.push('Expected 183 unique prompts across 61 pages');
console.log(JSON.stringify({htmlFiles:count,motions:report.motions,promptPages,promptCount,uniquePrompts:promptTexts.size,errors:[...new Set(errors)]},null,2));
if(errors.length)process.exit(1);
