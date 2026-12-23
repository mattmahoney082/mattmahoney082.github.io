const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFExporter-lRl7qjKy.js","./auth-FF412iYp.js","./preload-helper-CTOn69jp.js","./SyncBar-CxYkgWYo.js","./USDZExporter-FJ45dS60.js"])))=>i.map(i=>d[i]);
var Gh=Object.defineProperty;var jh=(i,e,t)=>e in i?Gh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Be=(i,e,t)=>jh(i,typeof e!="symbol"?e+"":e,t);import{f as Nc,r as Pe,j as C,i as Xh,o as $h,c as qh}from"./auth-FF412iYp.js";import{c as si,_ as sl}from"./preload-helper-CTOn69jp.js";import{d as Yh,S as Zh}from"./SyncBar-CxYkgWYo.js";function go(i){if(!i.startsWith("/"))throw new Error(`A plan path starts with "/": ${i}`);return i.slice(1).split("/").map(e=>{const t=/^([^[\]]*)\[([^=\]]+)=([^\]]*)\]$/.exec(e);return t?{key:t[1],match:{field:t[2],value:t[3]}}:{key:e}})}function Kh(i,e,t){if(i===null||typeof i!="object")throw new Error(`${t}: nothing at "${e.key}"`);let n=e.key===""?i:i[e.key];if(e.match){if(!Array.isArray(n))throw new Error(`${t}: "${e.key}" is not a list`);const{field:s,value:r}=e.match;if(n=n.find(a=>a&&typeof a=="object"&&String(a[s])===r),n===void 0)throw new Error(`${t}: no ${e.key} with ${s} ${r}`)}return n}function Ic(i,e){const t=structuredClone(i);for(const n of e){const s=go(n.path),r=s[s.length-1];let a=t;for(const c of s.slice(0,-1))a=Kh(a,c,n.path);if(a===null||typeof a!="object")throw new Error(`${n.path}: nothing to change`);const o=a;if(r.match){const c=o[r.key];if(!Array.isArray(c))throw new Error(`${n.path}: "${r.key}" is not a list`);const h=c.findIndex(d=>d&&typeof d=="object"&&String(d[r.match.field])===r.match.value);if(n.op==="add"){if(h>=0)throw new Error(`${n.path}: already there`);c.push(n.value)}else{if(h<0)throw new Error(`${n.path}: not in the plan`);n.op==="remove"?c.splice(h,1):c[h]=n.value}continue}if(Array.isArray(o)){if(n.op==="add"&&r.key==="-"){o.push(n.value);continue}const c=Number(r.key);if(!Number.isInteger(c)||c<0||c>=o.length)throw new Error(`${n.path}: no such position`);n.op==="remove"?o.splice(c,1):n.op==="add"?o.splice(c,0,n.value):o[c]=n.value;continue}const l=o;if(n.op==="replace"&&!(r.key in l))throw new Error(`${n.path}: not in the plan`);if(n.op==="remove"){if(!(r.key in l))throw new Error(`${n.path}: not in the plan`);delete l[r.key]}else l[r.key]=n.value}return t}function Jh(i){const e=JSON.parse(i);if(!Array.isArray(e))throw new Error("A plan diff is a list of operations.");return e.map((t,n)=>{if(!t||typeof t!="object"||!["add","replace","remove"].includes(t.op)||typeof t.path!="string")throw new Error(`Operation ${n+1} needs an op (add, replace or remove) and a path.`);if(t.op!=="remove"&&!("value"in t))throw new Error(`Operation ${n+1} needs a value.`);return go(t.path),t})}const Or=i=>{if(Array.isArray(i)&&i.every(e=>typeof e=="number"))return i.map(e=>+Number(e).toFixed(2)).join(" × ");if(i&&typeof i=="object"){const e=i;return String(e.title??e.name??e.id??e.type??"item")}return String(i)};function Qh(i){const e=go(i.path),t=e.map(n=>n.match?`${n.key.replace(/s$/,"")} ${n.match.value}`:n.key).filter(n=>n&&n!=="-").join(" › ");return i.op==="remove"?`Remove ${t}`:i.op==="add"&&e[e.length-1].key==="-"?`Add to ${t}: ${Or(i.value)}`:i.op==="add"?`Add ${t}: ${Or(i.value)}`:`Set ${t} to ${Or(i.value)}`}const Uc=/^-?(0|[1-9]\d*)(\.\d+)?$/;function eu(i){const e=i.trim();if(e===""||e==="~"||e==="null")return null;if(e==="true")return!0;if(e==="false")return!1;if(e.startsWith("[")||e.startsWith('"')){try{return JSON.parse(e)}catch{}if(e.startsWith("["))return e.slice(1,-1).split(",").map(t=>t.trim().replace(/^['"]|['"]$/g,"")).filter(Boolean)}return e.startsWith("'")&&e.endsWith("'")?e.slice(1,-1).replace(/''/g,"'"):Uc.test(e)?Number(e):e}function tu(i){const e=i.replace(/^\uFEFF/,"").replace(/\r\n/g,`
`);if(!e.startsWith(`---
`))return{meta:{},body:e};const t=e.indexOf(`
---`,4);if(t<0)return{meta:{},body:e};const n={};for(const r of e.slice(4,t).split(`
`)){const a=/^([A-Za-z0-9_-]+):\s?(.*)$/.exec(r);a&&(n[a[1]]=eu(a[2]))}const s=e.slice(t+4).replace(/^[^\n]*\n/,"");return{meta:n,body:s}}function nu(i){return/[:#[\]{},&*!|>'"%@`]/.test(i)||i!==i.trim()||i===""||Uc.test(i)||["true","false","null"].includes(i)}function vr(i,e){const t=["---"];for(const[n,s]of Object.entries(i))s!=null&&(Array.isArray(s)?t.push(`${n}: [${s.map(r=>JSON.stringify(r)).join(", ")}]`):typeof s=="boolean"||typeof s=="number"?t.push(`${n}: ${s}`):/^\d{4}-\d{2}-\d{2}$/.test(s)||/^\d+$/.test(s)&&s.startsWith("0")?t.push(`${n}: ${s}`):t.push(`${n}: ${nu(s)?JSON.stringify(s):s}`));return t.push("---"),t.join(`
`)+`
`+(e.startsWith(`
`)?e:`
`+e)}const ft=i=>i==null?"":Array.isArray(i)?i.join(", "):String(i),rl=i=>Array.isArray(i)?i.map(String):i==null||i===""?[]:[String(i)];function vo(i){const e=new Map;let t="",n=[],s=!1;for(const r of i.split(`
`)){r.startsWith("```")&&(s=!s);const a=!s&&/^## (.+)$/.exec(r);a?(e.set(t,n.join(`
`).trim()),t=a[1].trim(),n=[]):n.push(r)}return e.set(t,n.join(`
`).trim()),e}function Oc(i,e,t){const n=i.split(`
`);let s=-1,r=n.length,a=!1;for(let l=0;l<n.length;l++)if(n[l].startsWith("```")&&(a=!a),!a){if(s<0&&n[l].trim()===`## ${e}`){s=l;continue}if(s>=0&&/^## /.test(n[l])){r=l;break}}const o=[`## ${e}`,"",t.trim(),""];return s<0?i.replace(/\s*$/,`

`)+o.join(`
`):[...n.slice(0,s),...o,...n.slice(r)].join(`
`).replace(/\n{3,}/g,`

`)}function iu(i,e="json"){const t=new RegExp("```"+e+"\\s*\\n([\\s\\S]*?)\\n```").exec(i);return t?t[1]:null}const kc=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Bs(i){let e=kc(i);return e=e.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(t,n,s)=>`<img class="lab-md-img" alt="${n}" data-path="${s}">`),e=e.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[^*])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),e=e.replace(/`([^`]+)`/g,"<code>$1</code>"),e}function su(i){const e=[];let t=[],n=[],s=null;const r=()=>{t.length&&(e.push(`<p>${Bs(t.join(" "))}</p>`),t=[]),n.length&&(e.push(`<ul>${n.map(a=>`<li>${Bs(a)}</li>`).join("")}</ul>`),n=[])};for(const a of i.split(`
`)){if(s){a.startsWith("```")?(e.push(`<pre><code>${kc(s.join(`
`))}</code></pre>`),s=null):s.push(a);continue}if(a.startsWith("```")){r(),s=[];continue}const o=/^(#{1,4}) (.+)$/.exec(a);if(o){r();const c=Math.min(4,o[1].length+1);e.push(`<h${c}>${Bs(o[2])}</h${c}>`);continue}const l=/^\s*[-*] (.+)$/.exec(a);if(l){t.length&&(e.push(`<p>${Bs(t.join(" "))}</p>`),t=[]),n.push(l[1]);continue}if(!a.trim()){r();continue}n.length&&r(),t.push(a.trim())}return r(),e.join(`
`)}function _r(){const i=new Date,e=i.toLocaleDateString("en-CA",{timeZone:"America/Chicago"});return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:i.toISOString().slice(0,10)}const ru=/\.(png|jpe?g|webp|gif|heic|heif)$/i;function au(i){const e=vo(i.body);let t=[],n;const s=iu(e.get("Plan diff")??"");try{t=s?Jh(s):[]}catch(o){n=o.message}const r=i.meta,a=["approved","declined","withdrawn"].includes(ft(r.status))?ft(r.status):"proposed";return{note:i,id:ft(r.id)||i.path,title:ft(r.title)||i.path,status:a,created:ft(r.created),decided:ft(r.decided),rooms:rl(r.rooms),source:ft(r.source),images:rl(r.images),summary:e.get("Summary")??"",rationale:e.get("Rationale")??"",sourceText:e.get("Source")??"",decision:e.get("Decision")??"",ops:t,diffError:n}}function ou(i,e){const t=i.split(`
`),n=t.findIndex(s=>/^- \*\*\d{4}-\d{2}-\d{2}/.test(s));return n<0?i.replace(/\s*$/,`

`)+e+`
`:(t.splice(n,0,e),t.join(`
`))}const lu=i=>{const e=i.replace(/\s+/g," ").trim(),t=/^(.+?[.!?])(\s|$)/.exec(e);return t?t[1]:e};function cu(i,e,t,n,s,r=_r()){if(t==="approved"&&e.diffError)throw new Error(`This proposal's plan diff can't be read: ${e.diffError}`);const a=t==="approved"?Ic(i,e.ops):i,o={...e.note.meta,status:t,decided:r},l=t==="approved"?"Approved":"Declined",c=`${l} ${r}.${n.trim()?" "+n.trim():""}`,h=Oc(e.note.body,"Decision",c),d=t==="approved"&&e.ops.length?` The plan changed (${e.ops.length} change${e.ops.length===1?"":"s"}).`:"",f=`- **${r}:** ${l} ${e.id}, ${e.title}: ${lu(e.summary)}${d}${n.trim()?` ${n.trim()}`:""}`;return{house:a,proposalText:vr(o,h),logText:ou(s,f)}}const hu="labyrinthos";function uu(){return new Promise((i,e)=>{const t=indexedDB.open(hu,1);t.onupgradeneeded=()=>{t.result.createObjectStore("files"),t.result.createObjectStore("blobs")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}async function Fc(i,e,t){const n=await uu();return new Promise((s,r)=>{const a=n.transaction(i,e),o=t(a.objectStore(i));o.onsuccess=()=>s(o.result),o.onerror=()=>r(o.error)})}const kr=(i,e)=>Fc(i,"readonly",t=>t.get(e)).catch(()=>{}),al=(i,e,t)=>Fc(i,"readwrite",n=>n.put(t,e)).catch(()=>{});class du{constructor(e){Be(this,"project",null);Be(this,"listeners",new Set);Be(this,"blobURLs",new Map);this.backend=e}get(){return this.project}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(){this.listeners.forEach(e=>e())}async loadCached(){const e=await kr("files","snapshot");return e?(this.project=this.assemble(e.entries,new Map(Object.entries(e.texts))),this.emit(),!0):!1}async sync(e){e==null||e("Listing the Labyrinthos folder…");const t=await this.backend.list(),n=await kr("files","snapshot"),s=new Map(((n==null?void 0:n.entries)??[]).map(h=>[h.path,h.version])),r=new Map,a=t.filter(h=>/\.(md|json)$/i.test(h.path));let o=0;const l=[...a],c=async()=>{for(;l.length;){const h=l.shift(),d=n==null?void 0:n.texts[h.path];r.set(h.path,d!==void 0&&s.get(h.path)===h.version?d:await this.backend.read(h)),o++,o%10===0&&(e==null||e(`Reading notes… ${o} of ${a.length}`))}};await Promise.all(Array.from({length:8},c)),this.project=this.assemble(t,r),await al("files","snapshot",{entries:t,texts:Object.fromEntries(r)}),this.emit()}assemble(e,t){var p;const n=new Map(e.map(u=>[u.path,u])),s=u=>{var S;const v=t.get(u)??"",{meta:m,body:g}=tu(v);return{path:u,meta:m,body:g,text:v,version:((S=n.get(u))==null?void 0:S.version)??""}},r=t.get("house.json");if(!r)throw new Error("The Labyrinthos folder has no house.json.");const a=JSON.parse(r),o=u=>e.filter(v=>v.path.startsWith(u+"/")&&v.path.endsWith(".md")).map(v=>s(v.path)),l=new Map(o("Rooms").map(u=>[ft(u.meta.id),u])),c=new Map(o("Features").map(u=>[ft(u.meta.number),u])),h=o("Proposals").map(au).sort((u,v)=>u.id.localeCompare(v.id,void 0,{numeric:!0})),d=n.has("Design Log.md")?s("Design Log.md"):null,f=e.filter(u=>u.path.startsWith("Images/")&&ru.test(u.path)).sort((u,v)=>u.path.localeCompare(v.path,void 0,{numeric:!0}));return{house:a,houseVersion:((p=n.get("house.json"))==null?void 0:p.version)??"",rooms:l,features:c,proposals:h,log:d,images:f,files:n}}imageURL(e){const t=this.project,n=e.replace(/^\.?\//,""),s=t==null?void 0:t.files.get(n);if(!s)return null;const r=`${s.path}@${s.version}`;return this.blobURLs.has(r)||(this.blobURLs.set(r,(async()=>{let a=await kr("blobs",r);return a||(a=await this.backend.readBlob(s),al("blobs",r,a)),URL.createObjectURL(a)})()),this.blobURLs.get(r).catch(()=>this.blobURLs.delete(r))),this.blobURLs.get(r)}async decide(e,t,n){var o,l;const s=this.project,r=((o=s.log)==null?void 0:o.text)??`# Design Log

`,a=cu(s.house,e,t,n,r);t==="approved"&&e.ops.length&&await this.backend.write("house.json",JSON.stringify(a.house,null,1),s.houseVersion),await this.backend.write(e.note.path,a.proposalText,e.note.version),await this.backend.write("Design Log.md",a.logText,(l=s.log)==null?void 0:l.version),await this.sync()}async saveNote(e,t,n,s){await this.backend.write(e,vr(t,n),s),await this.sync()}async addDetail(e,t,n,s){const r=this.project,a=_r(),o=r.house.features.map(g=>Number(g.number)).filter(g=>!Number.isNaN(g)),l=String(Math.max(82,...o)+1);let c;s&&(c=await this.uploadImage(s,e));const h=e.replace(/[\\/:*?"<>|]/g,"-").trim()||"Untitled",d={number:l,room:n,title:e,kind:"idea",image:c??null,source:"Labyrinthos app",created:a};await this.backend.write(`Features/${l} ${h}.md`,vr(d,`
${t.trim()}
${c?`
![](${c})
`:""}`));const f=r.house.rooms.find(g=>g.id===n),p=f?f.poly.map(g=>g[0]):[0],u=f?f.poly.map(g=>g[1]):[0],v=[(Math.min(...p)+Math.max(...p))/2+(Math.random()-.5),(Math.min(...u)+Math.max(...u))/2+(Math.random()-.5)],m={...r.house,features:[...r.house.features,{number:l,room:n,title:e,pos:v,level:(f==null?void 0:f.level)??"L0",kind:"idea"}]};await this.backend.write("house.json",JSON.stringify(m,null,1),r.houseVersion),await this.sync()}async proposeFromDetail(e){const t=this.project,n=t.house.features.find(h=>h.number===e),s=t.features.get(e);if(!n)return;const r=t.proposals.filter(h=>/^P-\d/.test(h.id)).length+1,a=`P-${String(r).padStart(2,"0")}`,o={id:a,title:n.title,status:"proposed",created:_r(),rooms:[n.room],source:`Detail ${e}`,images:s&&ft(s.meta.image)?[ft(s.meta.image)]:[]},c=`
## Summary

${((s==null?void 0:s.body)??"").split(`
`).find(h=>h.trim()&&!h.startsWith("!")&&!h.startsWith("*"))??n.title}

## Rationale



## Source

Detail ${e}, ${n.title}.

## Plan diff

\`\`\`json
[]
\`\`\`

## Decision

`;await this.backend.write(`Proposals/${a} ${n.title.replace(/[\\/:*?"<>|]/g,"-")}.md`,vr(o,c)),await this.sync()}async uploadImage(e,t){var l;const n=_r(),s=(((l=e.name.match(/\.[a-z0-9]+$/i))==null?void 0:l[0])??".jpg").toLowerCase(),r=(t||e.name.replace(/\.[^.]+$/,"")).replace(/[\\/:*?"<>|()]/g," ").replace(/\s+/g," ").trim(),o=`Images/Uploads/${`${n.slice(0,7)}.${n.slice(8)} (${r})${s}`}`;return await this.backend.upload(o,e),o}}class zc extends Error{constructor(e){super(`${e} was changed somewhere else since it was opened. Sync, then try again.`),this.path=e}}const _s="https://www.googleapis.com/drive/v3",ol="https://www.googleapis.com/upload/drive/v3",os="application/vnd.google-apps.folder",xs="id,name,mimeType,parents,md5Checksum,size,modifiedTime,trashed",ll="(9) Labyrinthos: House Design and Vision",cl="Labyrinthos",Fr=i=>i.replace(/\\/g,"\\\\").replace(/'/g,"\\'");async function Hs(i){const e=[];let t="";do{const n=new URLSearchParams({q:i,fields:`nextPageToken,files(${xs})`,pageSize:"1000",spaces:"drive"});t&&n.set("pageToken",t);const s=await(await si(`${_s}/files?${n}`)).json();e.push(...s.files),t=s.nextPageToken??""}while(t);return e}const fu=i=>i.endsWith(".json")?"application/json":i.endsWith(".md")?"text/markdown":"text/plain";class pu{constructor(){Be(this,"label","Google Drive");Be(this,"root",null);Be(this,"folders",new Map);Be(this,"files",new Map)}rootID(){return this.root||(this.root=(async()=>{const e=await Hs(`name = '${Fr(ll)}' and mimeType = '${os}' and trashed = false`);for(const t of e){const n=await Hs(`'${t.id}' in parents and name = '${Fr(cl)}' and mimeType = '${os}' and trashed = false`);if(n[0])return n[0].id}throw new Error(`Google Drive has no "${cl}" folder inside "${ll}". Check this is the right Google account.`)})(),this.root.catch(()=>{this.root=null})),this.root}async list(){var n;const e=await this.rootID();this.folders=new Map([["",e]]),this.files.clear();const t=[["",e]];for(;t.length;){const s=t.splice(0,6),r=await Promise.all(s.map(async([a,o])=>({path:a,kids:await Hs(`'${o}' in parents and trashed = false`)})));for(const{path:a,kids:o}of r)for(const l of o){const c=a?`${a}/${l.name.normalize("NFC")}`:l.name.normalize("NFC");if(l.mimeType===os){this.folders.set(c,l.id),t.push([c,l.id]);continue}(n=l.mimeType)!=null&&n.startsWith("application/vnd.google-apps")||this.files.set(c,{path:c,id:l.id,version:l.md5Checksum??l.modifiedTime??"",mime:l.mimeType,size:l.size?Number(l.size):void 0,modified:l.modifiedTime})}}return[...this.files.values()]}async read(e){return new TextDecoder("utf-8").decode(await(await si(`${_s}/files/${e.id}?alt=media`)).arrayBuffer())}async readBlob(e){return(await si(`${_s}/files/${e.id}?alt=media`)).blob()}folderFor(e){return this.ensureFolder(e.includes("/")?e.slice(0,e.lastIndexOf("/")):"")}async ensureFolder(e){var a;if(e==="")return this.rootID();if(this.folders.has(e))return this.folders.get(e);const t=await this.ensureFolder(e.includes("/")?e.slice(0,e.lastIndexOf("/")):""),n=e.slice(e.lastIndexOf("/")+1);let r=(a=(await Hs(`'${t}' in parents and name = '${Fr(n)}' and mimeType = '${os}' and trashed = false`))[0])==null?void 0:a.id;return r||(r=(await(await si(`${_s}/files?fields=${xs}`,{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8"},body:JSON.stringify({name:n,mimeType:os,parents:[t]})})).json()).id),this.folders.set(e,r),r}toEntry(e,t){const n={path:e,id:t.id,version:t.md5Checksum??t.modifiedTime??"",mime:t.mimeType,size:t.size?Number(t.size):void 0,modified:t.modifiedTime};return this.files.set(e,n),n}async write(e,t,n,s=fu(e)){const r=this.files.get(e);if(r){if(n!==void 0){const o=await(await si(`${_s}/files/${r.id}?fields=${xs}`)).json();if(o.trashed||(o.md5Checksum??o.modifiedTime)!==n)throw new zc(e)}const a=await si(`${ol}/files/${r.id}?uploadType=media&fields=${xs}`,{method:"PATCH",headers:{"Content-Type":`${s}; charset=UTF-8`},body:t});return this.toEntry(e,await a.json())}return this.create(e,new Blob([t],{type:s}),s)}async create(e,t,n){const s=await this.folderFor(e),r=e.slice(e.lastIndexOf("/")+1),a="labyrinthos-"+Math.random().toString(36).slice(2),o=JSON.stringify({name:r,parents:[s]}),l=new Blob([`--${a}\r
Content-Type: application/json; charset=UTF-8\r
\r
${o}\r
--${a}\r
Content-Type: ${n}\r
\r
`,t,`\r
--${a}--\r
`]),c=await si(`${ol}/files?uploadType=multipart&fields=${xs}`,{method:"POST",headers:{"Content-Type":`multipart/related; boundary=${a}`},body:l});return this.toEntry(e,await c.json())}async upload(e,t){if(this.files.has(e))throw new Error(`${e} is already there.`);return this.create(e,t,t.type||"application/octet-stream")}}class mu{constructor(){Be(this,"label","Test copy")}async list(){return(await fetch("/__labyrinthos/list")).json()}async read(e){return(await fetch(`/__labyrinthos/file?path=${encodeURIComponent(e.path)}`)).text()}async readBlob(e){return(await fetch(`/__labyrinthos/file?path=${encodeURIComponent(e.path)}`)).blob()}async write(e,t,n){const s=await fetch(`/__labyrinthos/file?path=${encodeURIComponent(e)}${n?`&expect=${encodeURIComponent(n)}`:""}`,{method:"PUT",body:t});if(s.status===409)throw new zc(e);return s.json()}async upload(e,t){return(await fetch(`/__labyrinthos/file?path=${encodeURIComponent(e)}`,{method:"PUT",body:t})).json()}}const gu=()=>Nc()?new mu:new pu,Bc=Pe.createContext(null),vi=()=>Pe.useContext(Bc);function Ln(){const i=vi(),[e,t]=Pe.useState(i.get());return Pe.useEffect(()=>(t(i.get()),i.subscribe(()=>t(i.get()))),[i]),e}function Gn({path:i,alt:e="",className:t,onClick:n}){const s=vi(),[r,a]=Pe.useState(null),[o,l]=Pe.useState(!1),c=Pe.useRef(null);return Pe.useEffect(()=>{let h=!0;a(null),l(!1);const d=c.current,f=()=>{const u=s.imageURL(i);if(!u){l(!0);return}u.then(v=>h&&a(v)).catch(()=>h&&l(!0))};if(!d||!("IntersectionObserver"in window))return f(),()=>{h=!1};const p=new IntersectionObserver(u=>{u.some(v=>v.isIntersecting)&&(p.disconnect(),f())},{rootMargin:"400px"});return p.observe(d),()=>{h=!1,p.disconnect()}},[i,s]),C.jsx("div",{ref:c,className:`lab-img ${t??""} ${r?"loaded":""}`,onClick:n,children:r?C.jsx("img",{src:r,alt:e}):C.jsx("span",{className:"lab-img-ph",children:o?"Image not found":""})})}function Cn({body:i}){const e=vi(),t=Pe.useRef(null);return Pe.useEffect(()=>{const n=t.current;n&&n.querySelectorAll("img[data-path]").forEach(s=>{const r=e.imageURL(decodeURI(s.dataset.path));r==null||r.then(a=>{s.src=a}).catch(()=>s.remove()),r||s.remove()})},[i,e]),C.jsx("div",{ref:t,className:"lab-md",dangerouslySetInnerHTML:{__html:su(i)}})}function Hc({title:i,eyebrow:e,onClose:t,children:n,wide:s}){return Pe.useEffect(()=>{const r=a=>{a.key==="Escape"&&t()};return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[t]),C.jsxs("aside",{className:`lab-sheet ${s?"wide":""}`,role:"dialog","aria-label":i,children:[C.jsxs("header",{children:[C.jsxs("div",{children:[e&&C.jsx("div",{className:"lab-eyebrow",children:e}),C.jsx("h2",{children:i})]}),C.jsx("button",{className:"lab-icon-btn",onClick:t,"aria-label":"Close",children:"×"})]}),C.jsx("div",{className:"lab-sheet-body",children:n})]})}function hl({size:i=28}){return C.jsxs("svg",{width:i,height:i,viewBox:"0 0 64 64","aria-hidden":"true",children:[C.jsx("circle",{cx:"32",cy:"32",r:"31",fill:"var(--teal)"}),C.jsxs("g",{fill:"none",stroke:"var(--mustard)",strokeWidth:"2.6",strokeLinecap:"round",children:[C.jsx("path",{d:"M32 58 V44 M24 56 a24 24 0 1 1 16 0 M27 50 a18 18 0 1 1 10 0 M29.5 44.5 a12.5 12.5 0 1 1 5 0"}),C.jsx("circle",{cx:"32",cy:"32",r:"5"})]})]})}const vu={proposed:"Waiting for you",approved:"Approved",declined:"Declined",withdrawn:"Withdrawn"};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _o="170",Wi={ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_u=0,ul=1,xu=2,Vc=1,Wc=2,Tn=3,qn=0,Nt=1,Mt=2,Ct=0,Gi=1,dl=2,fl=3,pl=4,Gc=5,sn=100,yu=101,bu=102,Su=103,wu=104,ys=200,Mu=201,Eu=202,Tu=203,wa=204,Ma=205,Ea=206,Au=207,Ta=208,Cu=209,Ru=210,Pu=211,Du=212,Lu=213,Nu=214,Aa=0,Ca=1,Ra=2,$i=3,Pa=4,Da=5,La=6,Na=7,jc=0,Iu=1,Uu=2,jn=0,Xc=1,$c=2,qc=3,xo=4,Ou=5,Yc=6,Zc=7,Kc=300,qi=301,Yi=302,Ia=303,Ua=304,Rr=306,gn=1e3,oi=1001,Oa=1002,Ot=1003,ku=1004,Vs=1005,dn=1006,zr=1007,li=1008,vn=1009,Jc=1010,Qc=1011,Cs=1012,yo=1013,di=1014,fn=1015,Dn=1016,bo=1017,So=1018,fi=1020,eh=35902,th=1021,nh=1022,Zt=1023,ih=1024,sh=1025,ji=1026,pi=1027,wo=1028,Mo=1029,rh=1030,Eo=1031,To=1033,xr=33776,yr=33777,br=33778,Sr=33779,ka=35840,Fa=35841,za=35842,Ba=35843,Ha=36196,Va=37492,Wa=37496,Ga=37808,ja=37809,Xa=37810,$a=37811,qa=37812,Ya=37813,Za=37814,Ka=37815,Ja=37816,Qa=37817,eo=37818,to=37819,no=37820,io=37821,wr=36492,so=36494,ro=36495,ah=36283,ao=36284,oo=36285,lo=36286,Zv=2300,Kv=2301,Fu=3200,zu=3201,Ao=0,Bu=1,Wn="",wt="srgb",Qi="srgb-linear",Pr="linear",at="srgb",Si=7680,ml=519,Hu=512,Vu=513,Wu=514,oh=515,Gu=516,ju=517,Xu=518,$u=519,gl=35044,vl="300 es",Rn=2e3,Ar=2001;class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const ws=Math.PI/180,Rs=180/Math.PI;function xi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Co(i,e){return(i%e+e)%e}function qu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Yu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ms(i,e,t){return(1-t)*i+t*e}function Zu(i,e,t,n){return Ms(i,e,1-Math.exp(-t*n))}function Ku(i,e=1){return e-Math.abs(Co(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ed(i,e){return i+Math.floor(Math.random()*(e-i+1))}function td(i,e){return i+Math.random()*(e-i)}function nd(i){return i*(.5-Math.random())}function id(i){i!==void 0&&(_l=i);let e=_l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sd(i){return i*ws}function rd(i){return i*Rs}function ad(i){return(i&i-1)===0&&i!==0}function od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),u=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*u,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*u,o*c);break;case"ZYZ":i.set(l*u,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const mi={DEG2RAD:ws,RAD2DEG:Rs,generateUUID:xi,clamp:_t,euclideanModulo:Co,mapLinear:qu,inverseLerp:Yu,lerp:Ms,damp:Zu,pingpong:Ku,smoothstep:Ju,smootherstep:Qu,randInt:ed,randFloat:td,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:ad,ceilPowerOfTwo:od,floorPowerOfTwo:ld,setQuaternionFromProperEuler:cd,normalize:It,denormalize:Fi};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,n,s,r,a,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],v=s[0],m=s[3],g=s[6],S=s[1],x=s[4],_=s[7],D=s[2],E=s[5],T=s[8];return r[0]=a*v+o*S+l*D,r[3]=a*m+o*x+l*E,r[6]=a*g+o*_+l*T,r[1]=c*v+h*S+d*D,r[4]=c*m+h*x+d*E,r[7]=c*g+h*_+d*T,r[2]=f*v+p*S+u*D,r[5]=f*m+p*x+u*E,r[8]=f*g+p*_+u*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,u=t*d+n*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/u;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Br.makeScale(e,t)),this}rotate(e){return this.premultiply(Br.makeRotation(-e)),this}translate(e,t){return this.premultiply(Br.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new qe;function lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){const i=Ps("canvas");return i.style.display="block",i}const xl={};function bs(i){i in xl||(xl[i]=!0,console.warn(i))}function ud(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function dd(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qe={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],bl=[.2126,.7152,.0722],Sl=[.3127,.329],wl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Qi]:{primaries:yl,whitePoint:Sl,transfer:Pr,toXYZ:wl,fromXYZ:Ml,luminanceCoefficients:bl,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:yl,whitePoint:Sl,transfer:at,toXYZ:wl,fromXYZ:Ml,luminanceCoefficients:bl,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}});let wi;class pd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=Ps("canvas")),wi.width=e.width,wi.height=e.height;const n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ps("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let md=0;class ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hr(s[a].image)):r.push(Hr(s[a]))}else r=Hr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gd=0;class Et extends _i{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=oi,s=oi,r=dn,a=li,o=Zt,l=vn,c=Et.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=xi(),this.name="",this.source=new ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Kc;Et.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,s=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],u=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(u+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(p+1)/2,D=(g+1)/2,E=(h+f)/4,T=(d+v)/4,w=(u+m)/4;return x>_&&x>D?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=T/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=T/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-u)*(m-u)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-u)/S,this.y=(d-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vd extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Et(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ch(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hh extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],p=r[a+1],u=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=u,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==u){let m=1-o;const g=l*f+c*p+h*u+d*v,S=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const D=Math.sqrt(x),E=Math.atan2(D,g*S);m=Math.sin(m*E)/D,o=Math.sin(o*E)/D}const _=o*S;if(l=l*m+f*_,c=c*m+p*_,h=h*m+u*_,d=d*m+v*_,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],u=r[a+3];return e[t]=o*u+h*d+l*p-c*f,e[t+1]=l*u+h*f+c*d-o*p,e[t+2]=c*u+h*p+o*f-l*d,e[t+3]=h*u-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"YZX":this._x=f*h*d+c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d-f*p*u;break;case"XZY":this._x=f*h*d-c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d+f*p*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(El.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(El.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vr.copy(this).projectOnVector(e),this.sub(Vr)}reflect(e){return this.sub(Vr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new k,El=new Yn;class yi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Gs.subVectors(this.max,ls),Mi.subVectors(e.a,ls),Ei.subVectors(e.b,ls),Ti.subVectors(e.c,ls),Un.subVectors(Ei,Mi),On.subVectors(Ti,Ei),Kn.subVectors(Mi,Ti);let t=[0,-Un.z,Un.y,0,-On.z,On.y,0,-Kn.z,Kn.y,Un.z,0,-Un.x,On.z,0,-On.x,Kn.z,0,-Kn.x,-Un.y,Un.x,0,-On.y,On.x,0,-Kn.y,Kn.x,0];return!Wr(t,Mi,Ei,Ti,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Wr(t,Mi,Ei,Ti,Gs))?!1:(js.crossVectors(Un,On),t=[js.x,js.y,js.z],Wr(t,Mi,Ei,Ti,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bn=[new k,new k,new k,new k,new k,new k,new k,new k],en=new k,Ws=new yi,Mi=new k,Ei=new k,Ti=new k,Un=new k,On=new k,Kn=new k,ls=new k,Gs=new k,js=new k,Jn=new k;function Wr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Jn.fromArray(i,r);const o=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xd=new yi,cs=new k,Gr=new k;class Os{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Gr)),this.expandByPoint(cs.copy(e.center).sub(Gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new k,jr=new k,Xs=new k,kn=new k,Xr=new k,$s=new k,$r=new k;class uh{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jr.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(jr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=kn.dot(this.direction),l=-kn.dot(Xs),c=kn.lengthSq(),h=Math.abs(1-a*a);let d,f,p,u;if(h>0)if(d=a*l-o,f=a*o-l,u=r*h,d>=0)if(f>=-u)if(f<=u){const v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jr).addScaledVector(Xs,f),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){Xr.subVectors(t,e),$s.subVectors(n,e),$r.crossVectors(Xr,$s);let a=this.direction.dot($r),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);const l=o*this.direction.dot($s.crossVectors(kn,$s));if(l<0)return null;const c=o*this.direction.dot(Xr.cross(kn));if(c<0||l+c>a)return null;const h=-o*kn.dot($r);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,u,v,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,u,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,u,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=p,g[7]=u,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ai.setFromMatrixColumn(e,0).length(),r=1/Ai.setFromMatrixColumn(e,1).length(),a=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,p=a*d,u=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+u*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=u+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,p=l*d,u=c*h,v=c*d;t[0]=f+v*o,t[4]=u*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-u,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,p=l*d,u=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=u+p*o,t[1]=p+u*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,p=a*d,u=o*h,v=o*d;t[0]=l*h,t[4]=u*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-u,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,u=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=u*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+u,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,p=a*c,u=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-u,t[2]=u*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,bd)}lookAt(e,t,n){const s=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Fn.crossVectors(n,Bt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Fn.crossVectors(n,Bt)),Fn.normalize(),qs.crossVectors(Bt,Fn),s[0]=Fn.x,s[4]=qs.x,s[8]=Bt.x,s[1]=Fn.y,s[5]=qs.y,s[9]=Bt.y,s[2]=Fn.z,s[6]=qs.z,s[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],v=n[6],m=n[10],g=n[14],S=n[3],x=n[7],_=n[11],D=n[15],E=s[0],T=s[4],w=s[8],b=s[12],y=s[1],R=s[5],O=s[9],M=s[13],U=s[2],V=s[6],N=s[10],B=s[14],z=s[3],$=s[7],F=s[11],ee=s[15];return r[0]=a*E+o*y+l*U+c*z,r[4]=a*T+o*R+l*V+c*$,r[8]=a*w+o*O+l*N+c*F,r[12]=a*b+o*M+l*B+c*ee,r[1]=h*E+d*y+f*U+p*z,r[5]=h*T+d*R+f*V+p*$,r[9]=h*w+d*O+f*N+p*F,r[13]=h*b+d*M+f*B+p*ee,r[2]=u*E+v*y+m*U+g*z,r[6]=u*T+v*R+m*V+g*$,r[10]=u*w+v*O+m*N+g*F,r[14]=u*b+v*M+m*B+g*ee,r[3]=S*E+x*y+_*U+D*z,r[7]=S*T+x*R+_*V+D*$,r[11]=S*w+x*O+_*N+D*F,r[15]=S*b+x*M+_*B+D*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],u=e[3],v=e[7],m=e[11],g=e[15];return u*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+g*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],u=e[12],v=e[13],m=e[14],g=e[15],S=d*m*c-v*f*c+v*l*p-o*m*p-d*l*g+o*f*g,x=u*f*c-h*m*c-u*l*p+a*m*p+h*l*g-a*f*g,_=h*v*c-u*d*c+u*o*p-a*v*p-h*o*g+a*d*g,D=u*d*l-h*v*l-u*o*f+a*v*f+h*o*m-a*d*m,E=t*S+n*x+s*_+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=S*T,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*g-n*f*g)*T,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*g+n*l*g)*T,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*T,e[4]=x*T,e[5]=(h*m*r-u*f*r+u*s*p-t*m*p-h*s*g+t*f*g)*T,e[6]=(u*l*r-a*m*r-u*s*c+t*m*c+a*s*g-t*l*g)*T,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*T,e[8]=_*T,e[9]=(u*d*r-h*v*r-u*n*p+t*v*p+h*n*g-t*d*g)*T,e[10]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*g+t*o*g)*T,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*T,e[12]=D*T,e[13]=(h*v*s-u*d*s+u*n*f-t*v*f-h*n*m+t*d*m)*T,e[14]=(u*o*s-a*v*s-u*n*l+t*v*l+a*n*m-t*o*m)*T,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,u=r*d,v=a*h,m=a*d,g=o*d,S=l*c,x=l*h,_=l*d,D=n.x,E=n.y,T=n.z;return s[0]=(1-(v+g))*D,s[1]=(p+_)*D,s[2]=(u-x)*D,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(f+g))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(u+x)*T,s[9]=(m-S)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ai.set(s[0],s[1],s[2]).length();const a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],tn.copy(this);const c=1/r,h=1/a,d=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,t.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Rn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,u;if(o===Rn)p=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(o===Ar)p=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Rn){const l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h;let u,v;if(o===Rn)u=(a+r)*d,v=-2*d;else if(o===Ar)u=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new k,tn=new nt,yd=new k(0,0,0),bd=new k(1,1,1),Fn=new k,qs=new k,Bt=new k,Tl=new nt,Al=new Yn;class Kt{constructor(e=0,t=0,n=0,s=Kt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kt.DEFAULT_ORDER="XYZ";class dh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sd=0;const Cl=new k,Ci=new Yn,wn=new nt,Ys=new k,hs=new k,wd=new k,Md=new Yn,Rl=new k(1,0,0),Pl=new k(0,1,0),Dl=new k(0,0,1),Ll={type:"added"},Ed={type:"removed"},Ri={type:"childadded",child:null},qr={type:"childremoved",child:null};class Tt extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new k,t=new Kt,n=new Yn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new qe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Cl.copy(e).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(hs,Ys,this.up):wn.lookAt(Ys,hs,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(wn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),qr.child=e,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),u=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new k(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new k,Mn=new k,Yr=new k,En=new k,Pi=new k,Di=new k,Nl=new k,Zr=new k,Kr=new k,Jr=new k,Qr=new ct,ea=new ct,ta=new ct;class rn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),nn.subVectors(e,t),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){nn.subVectors(s,t),Mn.subVectors(n,t),Yr.subVectors(e,t);const a=nn.dot(nn),o=nn.dot(Mn),l=nn.dot(Yr),c=Mn.dot(Mn),h=Mn.dot(Yr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,u=(a*h-o*l)*f;return r.set(1-p-u,u,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qr.setScalar(0),ea.setScalar(0),ta.setScalar(0),Qr.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qr,r.x),a.addScaledVector(ea,r.y),a.addScaledVector(ta,r.z),a}static isFrontFacing(e,t,n,s){return nn.subVectors(n,t),Mn.subVectors(e,t),nn.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),nn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Pi.subVectors(s,n),Di.subVectors(r,n),Zr.subVectors(e,n);const l=Pi.dot(Zr),c=Di.dot(Zr);if(l<=0&&c<=0)return t.copy(n);Kr.subVectors(e,s);const h=Pi.dot(Kr),d=Di.dot(Kr);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Pi,a);Jr.subVectors(e,r);const p=Pi.dot(Jr),u=Di.dot(Jr);if(u>=0&&p<=u)return t.copy(r);const v=p*c-l*u;if(v<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Di,o);const m=h*u-p*d;if(m<=0&&d-h>=0&&p-u>=0)return Nl.subVectors(r,s),o=(d-h)/(d-h+(p-u)),t.copy(s).addScaledVector(Nl,o);const g=1/(m+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(Pi,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function na(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Co(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=na(a,r,e+1/3),this.g=na(a,r,e),this.b=na(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Qe.fromWorkingColorSpace(Lt.copy(this),e),Math.round(_t(Lt.r*255,0,255))*65536+Math.round(_t(Lt.g*255,0,255))*256+Math.round(_t(Lt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=wt){Qe.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,s=Lt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Zs);const n=Ms(zn.h,Zs.h,t),s=Ms(zn.s,Zs.s,t),r=Ms(zn.l,Zs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new je;je.NAMES=fh;let Td=0;class es extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=xi(),this.name="",this.blending=Gi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ma,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==sn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ts extends es{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new k,Ks=new ce;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}}class ph extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mh extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ad=0;const Xt=new nt,ia=new Tt,Li=new k,Ht=new yi,us=new yi,St=new k;class At extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?mh:ph)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return ia.lookAt(e),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Ht.min,us.min),Ht.expandByPoint(St),St.addVectors(Ht.max,us.max),Ht.expandByPoint(St)):(Ht.expandByPoint(us.min),Ht.expandByPoint(us.max))}Ht.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),St.add(Li)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new k,l[w]=new k;const c=new k,h=new k,d=new k,f=new ce,p=new ce,u=new ce,v=new k,m=new k;function g(w,b,y){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),u.fromBufferAttribute(r,y),h.sub(c),d.sub(c),p.sub(f),u.sub(f);const R=1/(p.x*u.y-u.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(u.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-u.x).multiplyScalar(R),o[w].add(v),o[b].add(v),o[y].add(v),l[w].add(m),l[b].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,b=S.length;w<b;++w){const y=S[w],R=y.start,O=y.count;for(let M=R,U=R+O;M<U;M+=3)g(e.getX(M+0),e.getX(M+1),e.getX(M+2))}const x=new k,_=new k,D=new k,E=new k;function T(w){D.fromBufferAttribute(s,w),E.copy(D);const b=o[w];x.copy(b),x.sub(D.multiplyScalar(D.dot(b))).normalize(),_.crossVectors(E,b);const R=_.dot(l[w])<0?-1:1;a.setXYZW(w,x.x,x.y,x.z,R)}for(let w=0,b=S.length;w<b;++w){const y=S[w],R=y.start,O=y.count;for(let M=R,U=R+O;M<U;M+=3)T(e.getX(M+0)),T(e.getX(M+1)),T(e.getX(M+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){const u=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,u=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)f[u++]=c[p++]}return new an(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new nt,Qn=new uh,Js=new Os,Ul=new k,Qs=new k,er=new k,tr=new k,sa=new k,nr=new k,Ol=new k,ir=new k;class Fe extends Tt{constructor(e=new At,t=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(sa.fromBufferAttribute(d,e),a?nr.addScaledVector(sa,h):nr.addScaledVector(sa.sub(t),h))}t.add(nr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(Js.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Js,Ul)===null||Qn.origin.distanceToSquared(Ul)>(e.far-e.near)**2))&&(Il.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Il),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){const m=f[u],g=a[m.materialIndex],S=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,D=x;_<D;_+=3){const E=o.getX(_),T=o.getX(_+1),w=o.getX(_+2);s=sr(this,g,e,n,c,h,d,E,T,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=u,g=v;m<g;m+=3){const S=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=sr(this,a,e,n,c,h,d,S,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){const m=f[u],g=a[m.materialIndex],S=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,D=x;_<D;_+=3){const E=_,T=_+1,w=_+2;s=sr(this,g,e,n,c,h,d,E,T,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=u,g=v;m<g;m+=3){const S=m,x=m+1,_=m+2;s=sr(this,a,e,n,c,h,d,S,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Cd(i,e,t,n,s,r,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:i}}function sr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qs),i.getVertexPosition(l,er),i.getVertexPosition(c,tr);const h=Cd(i,e,t,n,Qs,er,tr,Ol);if(h){const d=new k;rn.getBarycoord(Ol,Qs,er,tr,d),s&&(h.uv=rn.getInterpolatedAttribute(s,o,l,c,d,new ce)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,d,new ce)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};rn.getNormal(Qs,er,tr,f.normal),h.face=f,h.barycoord=d}return h}class Gt extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;u("z","y","x",-1,-1,n,t,e,a,r,0),u("z","y","x",1,-1,n,t,-e,a,r,1),u("x","z","y",1,1,e,n,t,s,a,2),u("x","z","y",1,-1,e,n,-t,s,a,3),u("x","y","z",1,-1,e,t,n,s,r,4),u("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function u(v,m,g,S,x,_,D,E,T,w,b){const y=_/T,R=D/w,O=_/2,M=D/2,U=E/2,V=T+1,N=w+1;let B=0,z=0;const $=new k;for(let F=0;F<N;F++){const ee=F*R-M;for(let H=0;H<V;H++){const K=H*y-O;$[v]=K*S,$[m]=ee*x,$[g]=U,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),d.push(H/T),d.push(1-F/w),B+=1}}for(let F=0;F<w;F++)for(let ee=0;ee<T;ee++){const H=f+ee+V*F,K=f+ee+V*(F+1),G=f+(ee+1)+V*(F+1),Z=f+(ee+1)+V*F;l.push(H,K,Z),l.push(K,G,Z),z+=6}o.addGroup(p,z,b),p+=z,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const s in n)e[s]=n[s]}return e}function Rd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const An={clone:Zi,merge:Ut};var Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rt extends es{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vh extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new k,kl=new ce,Fl=new ce;class Vt extends vh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Fl),t.subVectors(Fl,kl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Ii=1;class Ld extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vt(Ni,Ii,e,t);s.layers=this.layers,this.add(s);const r=new Vt(Ni,Ii,e,t);r.layers=this.layers,this.add(r);const a=new Vt(Ni,Ii,e,t);a.layers=this.layers,this.add(a);const o=new Vt(Ni,Ii,e,t);o.layers=this.layers,this.add(o);const l=new Vt(Ni,Ii,e,t);l.layers=this.layers,this.add(l);const c=new Vt(Ni,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class _h extends Et{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:qi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nd extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _h(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gt(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Ct});r.uniforms.tEquirect.value=t;const a=new Fe(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=dn),new Ld(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const ra=new k,Id=new k,Ud=new qe;class Vn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ra.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(ra).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Os,rr=new k;class Ro{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],u=s[9],v=s[10],m=s[11],g=s[12],S=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-p,_-g).normalize(),n[1].setComponents(l+r,f+c,m+p,_+g).normalize(),n[2].setComponents(l+a,f+h,m+u,_+S).normalize(),n[3].setComponents(l-a,f-h,m-u,_-S).normalize(),n[4].setComponents(l-o,f-d,m-v,_-x).normalize(),t===Rn)n[5].setComponents(l+o,f+d,m+v,_+x).normalize();else if(t===Ar)n[5].setComponents(o,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Od(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,u)=>p.start-u.start);let f=0;for(let p=1;p<d.length;p++){const u=d[f],v=d[p];v.start<=u.start+u.count+1?u.count=Math.max(u.count,v.start+v.count-u.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,u=d.length;p<u;p++){const v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ns extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],u=[],v=[],m=[];for(let g=0;g<h;g++){const S=g*f-a;for(let x=0;x<c;x++){const _=x*d-r;u.push(_,-S,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){const x=S+c*g,_=S+c*(g+1),D=S+1+c*(g+1),E=S+1+c*g;p.push(x,_,E),p.push(_,D,E)}this.setIndex(p),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,of=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Of=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$f=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,L0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,X0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ep=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,np=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ip=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ap=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:kd,alphahash_pars_fragment:Fd,alphamap_fragment:zd,alphamap_pars_fragment:Bd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Wd,aomap_pars_fragment:Gd,batching_pars_vertex:jd,batching_vertex:Xd,begin_vertex:$d,beginnormal_vertex:qd,bsdfs:Yd,iridescence_fragment:Zd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:af,common:of,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:_f,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Pf,envmap_vertex:yf,fog_vertex:bf,fog_pars_vertex:Sf,fog_fragment:wf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:Df,lights_toon_pars_fragment:Lf,lights_phong_fragment:Nf,lights_phong_pars_fragment:If,lights_physical_fragment:Uf,lights_physical_pars_fragment:Of,lights_fragment_begin:kf,lights_fragment_maps:Ff,lights_fragment_end:zf,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Wf,map_fragment:Gf,map_pars_fragment:jf,map_particle_fragment:Xf,map_particle_pars_fragment:$f,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:Zf,morphcolor_vertex:Kf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:y0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:M0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:C0,tonemapping_fragment:R0,tonemapping_pars_fragment:P0,transmission_fragment:D0,transmission_pars_fragment:L0,uv_pars_fragment:N0,uv_pars_vertex:I0,uv_vertex:U0,worldpos_vertex:O0,background_vert:k0,background_frag:F0,backgroundCube_vert:z0,backgroundCube_frag:B0,cube_vert:H0,cube_frag:V0,depth_vert:W0,depth_frag:G0,distanceRGBA_vert:j0,distanceRGBA_frag:X0,equirect_vert:$0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:K0,meshbasic_frag:J0,meshlambert_vert:Q0,meshlambert_frag:ep,meshmatcap_vert:tp,meshmatcap_frag:np,meshnormal_vert:ip,meshnormal_frag:sp,meshphong_vert:rp,meshphong_frag:ap,meshphysical_vert:op,meshphysical_frag:lp,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:up,points_frag:dp,shadow_vert:fp,shadow_frag:pp,sprite_vert:mp,sprite_frag:gp},Ee={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},un={basic:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ut([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ut([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ut([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ut([Ee.points,Ee.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ut([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ut([Ee.common,Ee.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ut([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ut([Ee.sprite,Ee.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ut([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ut([Ee.lights,Ee.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};un.physical={uniforms:Ut([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ar={r:0,b:0,g:0},ti=new Kt,vp=new nt;function _p(i,e,t,n,s,r,a){const o=new je(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function u(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function v(S){let x=!1;const _=u(S);_===null?g(o,l):_&&_.isColor&&(g(_,1),x=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){const _=u(x);_&&(_.isCubeTexture||_.mapping===Rr)?(h===void 0&&(h=new Fe(new Gt(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Zi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ti.copy(x.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(ti)),h.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,(d!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Fe(new ns(2,2),new Rt({name:"BackgroundMaterial",uniforms:Zi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,x){S.getRGB(ar,gh(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(o,l)},render:v,addToRenderList:m}}function xp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,R,O,M,U){let V=!1;const N=d(M,O,R);r!==N&&(r=N,c(r.object)),V=p(y,M,O,U),V&&u(y,M,O,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,R,O,M),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,R,O){const M=O.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let V=U[R.id];V===void 0&&(V={},U[R.id]=V);let N=V[M];return N===void 0&&(N=f(l()),V[M]=N),N}function f(y){const R=[],O=[],M=[];for(let U=0;U<t;U++)R[U]=0,O[U]=0,M[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:M,object:y,attributes:{},index:null}}function p(y,R,O,M){const U=r.attributes,V=R.attributes;let N=0;const B=O.getAttributes();for(const z in B)if(B[z].location>=0){const F=U[z];let ee=V[z];if(ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;N++}return r.attributesNum!==N||r.index!==M}function u(y,R,O,M){const U={},V=R.attributes;let N=0;const B=O.getAttributes();for(const z in B)if(B[z].location>=0){let F=V[z];F===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(F=y.instanceColor));const ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),U[z]=ee,N++}r.attributes=U,r.attributesNum=N,r.index=M}function v(){const y=r.newAttributes;for(let R=0,O=y.length;R<O;R++)y[R]=0}function m(y){g(y,0)}function g(y,R){const O=r.newAttributes,M=r.enabledAttributes,U=r.attributeDivisors;O[y]=1,M[y]===0&&(i.enableVertexAttribArray(y),M[y]=1),U[y]!==R&&(i.vertexAttribDivisor(y,R),U[y]=R)}function S(){const y=r.newAttributes,R=r.enabledAttributes;for(let O=0,M=R.length;O<M;O++)R[O]!==y[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function x(y,R,O,M,U,V,N){N===!0?i.vertexAttribIPointer(y,R,O,U,V):i.vertexAttribPointer(y,R,O,M,U,V)}function _(y,R,O,M){v();const U=M.attributes,V=O.getAttributes(),N=R.defaultAttributeValues;for(const B in V){const z=V[B];if(z.location>=0){let $=U[B];if($===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){const F=$.normalized,ee=$.itemSize,H=e.get($);if(H===void 0)continue;const K=H.buffer,G=H.type,Z=H.bytesPerElement,he=G===i.INT||G===i.UNSIGNED_INT||$.gpuType===yo;if($.isInterleavedBufferAttribute){const te=$.data,ge=te.stride,Se=$.offset;if(te.isInstancedInterleavedBuffer){for(let be=0;be<z.locationSize;be++)g(z.location+be,te.meshPerAttribute);y.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<z.locationSize;be++)m(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,K);for(let be=0;be<z.locationSize;be++)x(z.location+be,ee/z.locationSize,G,F,ge*Z,(Se+ee/z.locationSize*be)*Z,he)}else{if($.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)g(z.location+te,$.meshPerAttribute);y.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<z.locationSize;te++)m(z.location+te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let te=0;te<z.locationSize;te++)x(z.location+te,ee/z.locationSize,G,F,ee*Z,ee/z.locationSize*te*Z,he)}}else if(N!==void 0){const F=N[B];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(z.location,F);break;case 3:i.vertexAttrib3fv(z.location,F);break;case 4:i.vertexAttrib4fv(z.location,F);break;default:i.vertexAttrib1fv(z.location,F)}}}}S()}function D(){w();for(const y in n){const R=n[y];for(const O in R){const M=R[O];for(const U in M)h(M[U].object),delete M[U];delete R[O]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const O in R){const M=R[O];for(const U in M)h(M[U].object),delete M[U];delete R[O]}delete n[y.id]}function T(y){for(const R in n){const O=n[R];if(O[y.id]===void 0)continue;const M=O[y.id];for(const U in M)h(M[U].object),delete M[U];delete O[y.id]}}function w(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function yp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let u=0;u<d;u++)p+=h[u];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<c.length;u++)a(c[u],h[u],f[u]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let u=0;for(let v=0;v<d;v++)u+=h[v]*f[v];t.update(u,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Zt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const w=T===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fn&&!w)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=u>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:D,maxSamples:E}}function Sp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Vn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const u=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,x=S*4;let _=g.clippingState||null;l.value=_,_=h(u,f,x,p);for(let D=0;D!==x;++D)_[D]=t[D];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,u){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,u!==!0||m===null){const g=p+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=p;x!==v;++x,_+=4)a.copy(d[x]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function wp(i){let e=new WeakMap;function t(a,o){return o===Ia?a.mapping=qi:o===Ua&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ia||o===Ua)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Nd(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Po extends vh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hi=4,zl=[.125,.215,.35,.446,.526,.582],ai=20,aa=new Po,Bl=new je;let oa=null,la=0,ca=0,ha=!1;const ri=(1+Math.sqrt(5))/2,Ui=1/ri,Hl=[new k(-ri,Ui,0),new k(ri,Ui,0),new k(-Ui,0,ri),new k(Ui,0,ri),new k(0,ri,-Ui),new k(0,ri,Ui),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class co{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oa,la,ca),this._renderer.xr.enabled=ha,e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Dn,format:Zt,colorSpace:Qi,depthBuffer:!1},s=Vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(r)),this._blurMaterial=Ep(r,e,t)}return s}_compileMaterial(e){const t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,n,s){const o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Bl),h.toneMapping=jn,h.autoClear=!1;const p=new ts({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),u=new Fe(new Gt,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Bl),v=!0);for(let g=0;g<6;g++){const S=g%3;S===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):S===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const x=this._cubeSize;or(s,S*x,g>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(u,o),h.render(e,o)}u.geometry.dispose(),u.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qi||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,aa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hl[(s-r-1)%Hl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Fe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ai-1),v=r/u,m=isFinite(r)?1+Math.floor(h*v):ai;m>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);const g=[];let S=0;for(let T=0;T<ai;++T){const w=T/v,b=Math.exp(-w*w/2);g.push(b),T===0?S+=b:T<m&&(S+=2*b)}for(let T=0;T<g.length;T++)g[T]=g[T]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=u,f.mipInt.value=x-n;const _=this._sizeLods[s],D=3*_*(s>x-Hi?s-x+Hi:0),E=4*(this._cubeSize-_);or(t,D,E,3*_,2*_),l.setRenderTarget(t),l.render(d,aa)}}function Mp(i){const e=[],t=[],n=[];let s=i;const r=i-Hi+1+zl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Hi?l=zl[a-i+Hi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,u=6,v=3,m=2,g=1,S=new Float32Array(v*u*p),x=new Float32Array(m*u*p),_=new Float32Array(g*u*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,w=E>2?0:-1,b=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];S.set(b,v*u*E),x.set(f,m*u*E);const y=[E,E,E,E,E,E];_.set(y,g*u*E)}const D=new At;D.setAttribute("position",new an(S,v)),D.setAttribute("uv",new an(x,m)),D.setAttribute("faceIndex",new an(_,g)),e.push(D),s>Hi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vl(i,e,t){const n=new on(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ep(i,e,t){const n=new Float32Array(ai),s=new k(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function Wl(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function Gl(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function Do(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ia||l===Ua,h=l===qi||l===Yi;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new co(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new co(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ap(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cp(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const u in f.attributes)e.remove(f.attributes[u]);for(const u in f.morphAttributes){const v=f.morphAttributes[u];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)e.update(f[u],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const u in p){const v=p[u];for(let m=0,g=v.length;m<g;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,u=d.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let x=0,_=S.length;x<_;x+=3){const D=S[x+0],E=S[x+1],T=S[x+2];f.push(D,E,E,T,T,D)}}else if(u!==void 0){const S=u.array;v=u.version;for(let x=0,_=S.length/3-1;x<_;x+=3){const D=x+0,E=x+1,T=x+2;f.push(D,E,E,T,T,D)}}else return;const m=new(lh(f)?mh:ph)(f,1);m.version=v;const g=r.get(d);g&&e.remove(g),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Rp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,f*a,u),t.update(p,n,u))}function h(f,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let m=0;for(let g=0;g<u;g++)m+=p[g];t.update(m,n,1)}function d(f,p,u,v){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/a,p[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,u);let g=0;for(let S=0;S<u;S++)g+=p[S]*v[S];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Pp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dp(i,e,t){const n=new WeakMap,s=new ct;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),u===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const E=new Float32Array(_*D*4*d),T=new hh(E,_,D,d);T.type=fn,T.needsUpdate=!0;const w=x*4;for(let y=0;y<d;y++){const R=m[y],O=g[y],M=S[y],U=_*D*4*y;for(let V=0;V<R.count;V++){const N=V*w;p===!0&&(s.fromBufferAttribute(R,V),E[U+N+0]=s.x,E[U+N+1]=s.y,E[U+N+2]=s.z,E[U+N+3]=0),u===!0&&(s.fromBufferAttribute(O,V),E[U+N+4]=s.x,E[U+N+5]=s.y,E[U+N+6]=s.z,E[U+N+7]=0),v===!0&&(s.fromBufferAttribute(M,V),E[U+N+8]=s.x,E[U+N+9]=s.y,E[U+N+10]=s.z,E[U+N+11]=M.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new ce(_,D)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const u=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Lo extends Et{constructor(e,t,n,s,r,a,o,l,c,h=ji){if(h!==ji&&h!==pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=di),n===void 0&&h===pi&&(n=fi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const yh=new Et,jl=new Lo(1,1),bh=new hh,Sh=new _d,wh=new _h,Xl=[],$l=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Xl[s];if(r===void 0&&(r=new Float32Array(s),Xl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dr(i,e){let t=$l[e];t===void 0&&(t=new Int32Array(e),$l[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Np(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function kp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),bt(t,n)}}function Fp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),bt(t,n)}}function zp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),bt(t,n)}}function Bp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Gp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function qp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jl.compareFunction=oh,r=jl):r=yh,t.setTexture2D(e||r,s)}function Yp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sh,s)}function Zp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wh,s)}function Kp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function Jp(i){switch(i){case 5126:return Np;case 35664:return Ip;case 35665:return Up;case 35666:return Op;case 35674:return kp;case 35675:return Fp;case 35676:return zp;case 5124:case 35670:return Bp;case 35667:case 35671:return Hp;case 35668:case 35672:return Vp;case 35669:case 35673:return Wp;case 5125:return Gp;case 36294:return jp;case 36295:return Xp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return Kp}}function Qp(i,e){i.uniform1fv(this.addr,e)}function em(i,e){const t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function tm(i,e){const t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function nm(i,e){const t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function im(i,e){const t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sm(i,e){const t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rm(i,e){const t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function am(i,e){i.uniform1iv(this.addr,e)}function om(i,e){i.uniform2iv(this.addr,e)}function lm(i,e){i.uniform3iv(this.addr,e)}function cm(i,e){i.uniform4iv(this.addr,e)}function hm(i,e){i.uniform1uiv(this.addr,e)}function um(i,e){i.uniform2uiv(this.addr,e)}function dm(i,e){i.uniform3uiv(this.addr,e)}function fm(i,e){i.uniform4uiv(this.addr,e)}function pm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yh,r[a])}function mm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sh,r[a])}function gm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wh,r[a])}function vm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bh,r[a])}function _m(i){switch(i){case 5126:return Qp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return vm}}class xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jp(t.type)}}class ym{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_m(t.type)}}class bm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function Kl(i,e){i.seq.push(e),i.map[e.id]=e}function Sm(i,e,t){const n=i.name,s=n.length;for(ua.lastIndex=0;;){const r=ua.exec(n),a=ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kl(t,c===void 0?new xm(o,i,e):new ym(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new bm(o),Kl(t,d)),t=d}}}class Mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const wm=37297;let Mm=0;function Em(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ql=new qe;function Tm(i){Qe._getMatrix(Ql,Qe.workingColorSpace,i);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Em(i.getShaderSource(e),a)}else return s}function Am(i,e){const t=Tm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cm(i,e){let t;switch(e){case Xc:t="Linear";break;case $c:t="Reinhard";break;case qc:t="Cineon";break;case xo:t="ACESFilmic";break;case Yc:t="AgX";break;case Zc:t="Neutral";break;case Ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lr=new k;function Rm(){Qe.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),e=lr.y.toFixed(4),t=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Dm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ss(i){return i!==""}function tc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(i){return i.replace(Nm,Um)}const Im=new Map;function Um(i,e){let t=Ye[e];if(t===void 0){const n=Im.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ho(t)}const Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(i){return i.replace(Om,km)}function km(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function zm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Hm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Iu:e="ENVMAP_BLENDING_MIX";break;case Uu:e="ENVMAP_BLENDING_ADD";break}return e}function Vm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Wm(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Fm(t),c=zm(t),h=Bm(t),d=Hm(t),f=Vm(t),p=Pm(t),u=Dm(r),v=s.createProgram();let m,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ss).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ss).join(`
`),g.length>0&&(g+=`
`)):(m=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),g=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==jn?Cm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Am("linearToOutputTexel",t.outputColorSpace),Rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),a=ho(a),a=tc(a,t),a=nc(a,t),o=ho(o),o=tc(o,t),o=nc(o,t),a=ic(a),o=ic(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=S+m+a,_=S+g+o,D=Jl(s,s.VERTEX_SHADER,x),E=Jl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),M=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(E).trim();let V=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,E);else{const B=ec(s,D,"vertex"),z=ec(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+B+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(M===""||U==="")&&(N=!1);N&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:M,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(D),s.deleteShader(E),w=new Mr(s,v),b=Lm(s,v)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=E,this}let Gm=0;class jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Xm(e),t.set(e,n)),n}}class Xm{constructor(e){this.id=Gm++,this.code=e,this.usedTimes=0}}function $m(i,e,t,n,s,r,a){const o=new dh,l=new jm,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,O,M){const U=O.fog,V=M.geometry,N=b.isMeshStandardMaterial?O.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),z=B&&B.mapping===Rr?B.image.height:null,$=u[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const F=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=F!==void 0?F.length:0;let H=0;V.morphAttributes.position!==void 0&&(H=1),V.morphAttributes.normal!==void 0&&(H=2),V.morphAttributes.color!==void 0&&(H=3);let K,G,Z,he;if($){const rt=un[$];K=rt.vertexShader,G=rt.fragmentShader}else K=b.vertexShader,G=b.fragmentShader,l.update(b),Z=l.getVertexShaderID(b),he=l.getFragmentShaderID(b);const te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Se=M.isInstancedMesh===!0,be=M.isBatchedMesh===!0,ke=!!b.map,se=!!b.matcap,pe=!!B,A=!!b.aoMap,oe=!!b.lightMap,ae=!!b.bumpMap,me=!!b.normalMap,de=!!b.displacementMap,ve=!!b.emissiveMap,xe=!!b.metalnessMap,I=!!b.roughnessMap,P=b.anisotropy>0,q=b.clearcoat>0,re=b.dispersion>0,le=b.iridescence>0,ie=b.sheen>0,De=b.transmission>0,ye=P&&!!b.anisotropyMap,Me=q&&!!b.clearcoatMap,Ve=q&&!!b.clearcoatNormalMap,fe=q&&!!b.clearcoatRoughnessMap,Re=le&&!!b.iridescenceMap,ze=le&&!!b.iridescenceThicknessMap,He=ie&&!!b.sheenColorMap,Le=ie&&!!b.sheenRoughnessMap,Je=!!b.specularMap,We=!!b.specularColorMap,et=!!b.specularIntensityMap,W=De&&!!b.transmissionMap,we=De&&!!b.thicknessMap,ne=!!b.gradientMap,ue=!!b.alphaMap,Ce=b.alphaTest>0,Te=!!b.alphaHash,Xe=!!b.extensions;let mt=jn;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=i.toneMapping);const Pt={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:G,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:be,batchingColor:be&&M._colorsTexture!==null,instancing:Se,instancingColor:Se&&M.instanceColor!==null,instancingMorph:Se&&M.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qi,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:se,envMap:pe,envMapMode:pe&&B.mapping,envMapCubeUVHeight:z,aoMap:A,lightMap:oe,bumpMap:ae,normalMap:me,displacementMap:f&&de,emissiveMap:ve,normalMapObjectSpace:me&&b.normalMapType===Bu,normalMapTangentSpace:me&&b.normalMapType===Ao,metalnessMap:xe,roughnessMap:I,anisotropy:P,anisotropyMap:ye,clearcoat:q,clearcoatMap:Me,clearcoatNormalMap:Ve,clearcoatRoughnessMap:fe,dispersion:re,iridescence:le,iridescenceMap:Re,iridescenceThicknessMap:ze,sheen:ie,sheenColorMap:He,sheenRoughnessMap:Le,specularMap:Je,specularColorMap:We,specularIntensityMap:et,transmission:De,transmissionMap:W,thicknessMap:we,gradientMap:ne,opaque:b.transparent===!1&&b.blending===Gi&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ce,alphaHash:Te,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:oe&&v(b.lightMap.channel),bumpMapUv:ae&&v(b.bumpMap.channel),normalMapUv:me&&v(b.normalMap.channel),displacementMapUv:de&&v(b.displacementMap.channel),emissiveMapUv:ve&&v(b.emissiveMap.channel),metalnessMapUv:xe&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:ye&&v(b.anisotropyMap.channel),clearcoatMapUv:Me&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(b.sheenRoughnessMap.channel),specularMapUv:Je&&v(b.specularMap.channel),specularColorMapUv:We&&v(b.specularColorMap.channel),specularIntensityMapUv:et&&v(b.specularIntensityMap.channel),transmissionMapUv:W&&v(b.transmissionMap.channel),thicknessMapUv:we&&v(b.thicknessMap.channel),alphaMapUv:ue&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!V.attributes.uv&&(ke||ue),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ge,skinning:M.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:H,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mt,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function g(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(y,b),x(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function x(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const y=u[b.type];let R;if(y){const O=un[y];R=An.clone(O.uniforms)}else R=b.uniforms;return R}function D(b,y){let R;for(let O=0,M=h.length;O<M;O++){const U=h[O];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Wm(i,y,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:D,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:w}}function qm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,u,v,m){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:f,material:p,groupOrder:u,renderOrder:d.renderOrder,z:v,group:m},i[e]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=p,g.groupOrder=u,g.renderOrder=d.renderOrder,g.z=v,g.group=m),e++,g}function o(d,f,p,u,v,m){const g=a(d,f,p,u,v,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):t.push(g)}function l(d,f,p,u,v,m){const g=a(d,f,p,u,v,m);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function c(d,f){t.length>1&&t.sort(d||Ym),n.length>1&&n.sort(f||rc),s.length>1&&s.sort(f||rc)}function h(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Zm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ac,i.set(n,[a])):s>=r.length?(a=new ac,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Km(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Jm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qm=0;function eg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tg(i){const e=new Km,t=Jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new nt,a=new nt;function o(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,u=0,v=0,m=0,g=0,S=0,x=0,_=0,D=0,E=0,T=0;c.sort(eg);for(let b=0,y=c.length;b<y;b++){const R=c[b],O=R.color,M=R.intensity,U=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*M,d+=O.g*M,f+=O.b*M;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],M);T++}else if(R.isDirectionalLight){const N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,z=t.get(R);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=R.shadow.matrix,S++}n.directional[p]=N,p++}else if(R.isSpotLight){const N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(O).multiplyScalar(M),N.distance=U,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[v]=N;const B=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,B.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=B.matrix,R.castShadow){const z=t.get(R);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=V,_++}v++}else if(R.isRectAreaLight){const N=e.get(R);N.color.copy(O).multiplyScalar(M),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=N,m++}else if(R.isPointLight){const N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const B=R.shadow,z=t.get(R);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[u]=z,n.pointShadowMap[u]=V,n.pointShadowMatrix[u]=R.shadow.matrix,x++}n.point[u]=N,u++}else if(R.isHemisphereLight){const N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(M),N.groundColor.copy(R.groundColor).multiplyScalar(M),n.hemi[g]=N,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==p||w.pointLength!==u||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==g||w.numDirectionalShadows!==S||w.numPointShadows!==x||w.numSpotShadows!==_||w.numSpotMaps!==D||w.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=u,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+D-E,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,w.directionalLength=p,w.pointLength=u,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=g,w.numDirectionalShadows=S,w.numPointShadows=x,w.numSpotShadows=_,w.numSpotMaps=D,w.numLightProbes=T,n.version=Qm++)}function l(c,h){let d=0,f=0,p=0,u=0,v=0;const m=h.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){const x=c[g];if(x.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=n.rectArea[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),u++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function oc(i){const e=new tg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ng(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new oc(i),e.set(s,[o])):r>=a.length?(o=new oc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class ig extends es{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sg extends es{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function og(i,e,t){let n=new Ro;const s=new ce,r=new ce,a=new ct,o=new ig({depthPacking:zu}),l=new sg,c={},h=t.maxTextureSize,d={[qn]:Nt,[Nt]:qn,[Mt]:Mt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const u=new At;u.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Fe(u,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let g=this.type;this.render=function(E,T,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ct),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const M=g!==Tn&&this.type===Tn,U=g===Tn&&this.type!==Tn;for(let V=0,N=E.length;V<N;V++){const B=E[V],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||M===!0||U===!0){const ee=this.type!==Tn?{minFilter:Ot,magFilter:Ot}:{};z.map!==null&&z.map.dispose(),z.map=new on(s.x,s.y,ee),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const F=z.getViewportCount();for(let ee=0;ee<F;ee++){const H=z.getViewport(ee);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),O.viewport(a),z.updateMatrices(B,ee),n=z.getFrustum(),_(T,w,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Tn&&S(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,R)};function S(E,T){const w=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,w,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,w,p,v,null)}function x(E,T,w,b){let y=null;const R=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=w.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=y.uuid,M=T.uuid;let U=c[O];U===void 0&&(U={},c[O]=U);let V=U[M];V===void 0&&(V=y.clone(),U[M]=V,T.addEventListener("dispose",D)),y=V}if(y.visible=T.visible,y.wireframe=T.wireframe,b===Tn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=w}return y}function _(E,T,w,b,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const M=e.update(E),U=E.material;if(Array.isArray(U)){const V=M.groups;for(let N=0,B=V.length;N<B;N++){const z=V[N],$=U[z.materialIndex];if($&&$.visible){const F=x(E,$,b,y);E.onBeforeShadow(i,E,T,w,M,F,z),i.renderBufferDirect(w,null,M,F,E,z),E.onAfterShadow(i,E,T,w,M,F,z)}}}else if(U.visible){const V=x(E,U,b,y);E.onBeforeShadow(i,E,T,w,M,V,null),i.renderBufferDirect(w,null,M,V,E,null),E.onAfterShadow(i,E,T,w,M,V,null)}}const O=E.children;for(let M=0,U=O.length;M<U;M++)_(O[M],T,w,b,y)}function D(E){E.target.removeEventListener("dispose",D);for(const w in c){const b=c[w],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const lg={[Aa]:Ca,[Ra]:La,[Pa]:Na,[$i]:Da,[Ca]:Aa,[La]:Ra,[Na]:Pa,[Da]:$i};function cg(i,e){function t(){let W=!1;const we=new ct;let ne=null;const ue=new ct(0,0,0,0);return{setMask:function(Ce){ne!==Ce&&!W&&(i.colorMask(Ce,Ce,Ce,Ce),ne=Ce)},setLocked:function(Ce){W=Ce},setClear:function(Ce,Te,Xe,mt,Pt){Pt===!0&&(Ce*=mt,Te*=mt,Xe*=mt),we.set(Ce,Te,Xe,mt),ue.equals(we)===!1&&(i.clearColor(Ce,Te,Xe,mt),ue.copy(we))},reset:function(){W=!1,ne=null,ue.set(-1,0,0,0)}}}function n(){let W=!1,we=!1,ne=null,ue=null,Ce=null;return{setReversed:function(Te){if(we!==Te){const Xe=e.get("EXT_clip_control");we?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const mt=Ce;Ce=null,this.setClear(mt)}we=Te},getReversed:function(){return we},setTest:function(Te){Te?te(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Te){ne!==Te&&!W&&(i.depthMask(Te),ne=Te)},setFunc:function(Te){if(we&&(Te=lg[Te]),ue!==Te){switch(Te){case Aa:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Te}},setLocked:function(Te){W=Te},setClear:function(Te){Ce!==Te&&(we&&(Te=1-Te),i.clearDepth(Te),Ce=Te)},reset:function(){W=!1,ne=null,ue=null,Ce=null,we=!1}}}function s(){let W=!1,we=null,ne=null,ue=null,Ce=null,Te=null,Xe=null,mt=null,Pt=null;return{setTest:function(rt){W||(rt?te(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(rt){we!==rt&&!W&&(i.stencilMask(rt),we=rt)},setFunc:function(rt,Jt,xn){(ne!==rt||ue!==Jt||Ce!==xn)&&(i.stencilFunc(rt,Jt,xn),ne=rt,ue=Jt,Ce=xn)},setOp:function(rt,Jt,xn){(Te!==rt||Xe!==Jt||mt!==xn)&&(i.stencilOp(rt,Jt,xn),Te=rt,Xe=Jt,mt=xn)},setLocked:function(rt){W=rt},setClear:function(rt){Pt!==rt&&(i.clearStencil(rt),Pt=rt)},reset:function(){W=!1,we=null,ne=null,ue=null,Ce=null,Te=null,Xe=null,mt=null,Pt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],u=null,v=!1,m=null,g=null,S=null,x=null,_=null,D=null,E=null,T=new je(0,0,0),w=0,b=!1,y=null,R=null,O=null,M=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,B=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=B>=2);let $=null,F={};const ee=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),K=new ct().fromArray(ee),G=new ct().fromArray(H);function Z(W,we,ne,ue){const Ce=new Uint8Array(4),Te=i.createTexture();i.bindTexture(W,Te),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ne;Xe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(we+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Te}const he={};he[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc($i),ae(!1),me(ul),te(i.CULL_FACE),A(Ct);function te(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function ge(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Se(W,we){return d[W]!==we?(i.bindFramebuffer(W,we),d[W]=we,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we),!0):!1}function be(W,we){let ne=p,ue=!1;if(W){ne=f.get(we),ne===void 0&&(ne=[],f.set(we,ne));const Ce=W.textures;if(ne.length!==Ce.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Xe=Ce.length;Te<Xe;Te++)ne[Te]=i.COLOR_ATTACHMENT0+Te;ne.length=Ce.length,ue=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ne)}function ke(W){return u!==W?(i.useProgram(W),u=W,!0):!1}const se={[sn]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};se[Su]=i.MIN,se[wu]=i.MAX;const pe={[ys]:i.ZERO,[Mu]:i.ONE,[Eu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Ta]:i.DST_COLOR,[Ea]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(W,we,ne,ue,Ce,Te,Xe,mt,Pt,rt){if(W===Ct){v===!0&&(ge(i.BLEND),v=!1);return}if(v===!1&&(te(i.BLEND),v=!0),W!==Gc){if(W!==m||rt!==b){if((g!==sn||_!==sn)&&(i.blendEquation(i.FUNC_ADD),g=sn,_=sn),rt)switch(W){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,x=null,D=null,E=null,T.set(0,0,0),w=0,m=W,b=rt}return}Ce=Ce||we,Te=Te||ne,Xe=Xe||ue,(we!==g||Ce!==_)&&(i.blendEquationSeparate(se[we],se[Ce]),g=we,_=Ce),(ne!==S||ue!==x||Te!==D||Xe!==E)&&(i.blendFuncSeparate(pe[ne],pe[ue],pe[Te],pe[Xe]),S=ne,x=ue,D=Te,E=Xe),(mt.equals(T)===!1||Pt!==w)&&(i.blendColor(mt.r,mt.g,mt.b,Pt),T.copy(mt),w=Pt),m=W,b=!1}function oe(W,we){W.side===Mt?ge(i.CULL_FACE):te(i.CULL_FACE);let ne=W.side===Nt;we&&(ne=!ne),ae(ne),W.blending===Gi&&W.transparent===!1?A(Ct):A(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);const ue=W.stencilWrite;o.setTest(ue),ue&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ve(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function me(W){W!==_u?(te(i.CULL_FACE),W!==R&&(W===ul?i.cullFace(i.BACK):W===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),R=W}function de(W){W!==O&&(N&&i.lineWidth(W),O=W)}function ve(W,we,ne){W?(te(i.POLYGON_OFFSET_FILL),(M!==we||U!==ne)&&(i.polygonOffset(we,ne),M=we,U=ne)):ge(i.POLYGON_OFFSET_FILL)}function xe(W){W?te(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+V-1),$!==W&&(i.activeTexture(W),$=W)}function P(W,we,ne){ne===void 0&&($===null?ne=i.TEXTURE0+V-1:ne=$);let ue=F[ne];ue===void 0&&(ue={type:void 0,texture:void 0},F[ne]=ue),(ue.type!==W||ue.texture!==we)&&($!==ne&&(i.activeTexture(ne),$=ne),i.bindTexture(W,we||he[W]),ue.type=W,ue.texture=we)}function q(){const W=F[$];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(W){K.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),K.copy(W))}function Le(W){G.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),G.copy(W))}function Je(W,we){let ne=c.get(we);ne===void 0&&(ne=new WeakMap,c.set(we,ne));let ue=ne.get(W);ue===void 0&&(ue=i.getUniformBlockIndex(we,W.name),ne.set(W,ue))}function We(W,we){const ue=c.get(we).get(W);l.get(we)!==ue&&(i.uniformBlockBinding(we,ue,W.__bindingPointIndex),l.set(we,ue))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,F={},d={},f=new WeakMap,p=[],u=null,v=!1,m=null,g=null,S=null,x=null,_=null,D=null,E=null,T=new je(0,0,0),w=0,b=!1,y=null,R=null,O=null,M=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ge,bindFramebuffer:Se,drawBuffers:be,useProgram:ke,setBlending:A,setMaterial:oe,setFlipSided:ae,setCullFace:me,setLineWidth:de,setPolygonOffset:ve,setScissorTest:xe,activeTexture:I,bindTexture:P,unbindTexture:q,compressedTexImage2D:re,compressedTexImage3D:le,texImage2D:Re,texImage3D:ze,updateUBOMapping:Je,uniformBlockBinding:We,texStorage2D:Ve,texStorage3D:fe,texSubImage2D:ie,texSubImage3D:De,compressedTexSubImage2D:ye,compressedTexSubImage3D:Me,scissor:He,viewport:Le,reset:et}}function lc(i,e,t,n){const s=hg(n);switch(t){case th:return i*e;case ih:return i*e;case sh:return i*e*2;case wo:return i*e/s.components*s.byteLength;case Mo:return i*e/s.components*s.byteLength;case rh:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case ka:case za:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wr:case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ah:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case vn:case Jc:return{byteLength:1,components:1};case Cs:case Qc:case Dn:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case di:case yo:case fn:return{byteLength:4,components:1};case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ug(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,P){return p?new OffscreenCanvas(I,P):Ps("canvas")}function v(I,P,q){let re=1;const le=xe(I);if((le.width>q||le.height>q)&&(re=q/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ie=Math.floor(re*le.width),De=Math.floor(re*le.height);d===void 0&&(d=u(ie,De));const ye=P?u(ie,De):d;return ye.width=ie,ye.height=De,ye.getContext("2d").drawImage(I,0,0,ie,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+De+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,P,q,re,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie=P;if(P===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),P===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8)),P===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),P===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),P===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),P===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),P===i.RGBA){const De=le?Pr:Qe.getTransfer(re);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=De===at?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(I,P){let q;return I?P===null||P===di||P===fi?q=i.DEPTH24_STENCIL8:P===fn?q=i.DEPTH32F_STENCIL8:P===Cs&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===di||P===fi?q=i.DEPTH_COMPONENT24:P===fn?q=i.DEPTH_COMPONENT32F:P===Cs&&(q=i.DEPTH_COMPONENT16),q}function D(I,P){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ot&&I.minFilter!==dn?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function E(I){const P=I.target;P.removeEventListener("dispose",E),w(P),P.isVideoTexture&&h.delete(P)}function T(I){const P=I.target;P.removeEventListener("dispose",T),y(P)}function w(I){const P=n.get(I);if(P.__webglInit===void 0)return;const q=I.source,re=f.get(q);if(re){const le=re[P.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(I),Object.keys(re).length===0&&f.delete(q)}n.remove(I)}function b(I){const P=n.get(I);i.deleteTexture(P.__webglTexture);const q=I.source,re=f.get(q);delete re[P.__cacheKey],a.memory.textures--}function y(I){const P=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(P.__webglFramebuffer[re]))for(let le=0;le<P.__webglFramebuffer[re].length;le++)i.deleteFramebuffer(P.__webglFramebuffer[re][le]);else i.deleteFramebuffer(P.__webglFramebuffer[re]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[re])}else{if(Array.isArray(P.__webglFramebuffer))for(let re=0;re<P.__webglFramebuffer.length;re++)i.deleteFramebuffer(P.__webglFramebuffer[re]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let re=0;re<P.__webglColorRenderbuffer.length;re++)P.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[re]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const q=I.textures;for(let re=0,le=q.length;re<le;re++){const ie=n.get(q[re]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(q[re])}n.remove(I)}let R=0;function O(){R=0}function M(){const I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function U(I){const P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function V(I,P){const q=n.get(I);if(I.isVideoTexture&&de(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){const re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,I,P);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function N(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){G(q,I,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function B(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){G(q,I,P);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function z(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){Z(q,I,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}const $={[gn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},F={[Ot]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ee={[Hu]:i.NEVER,[$u]:i.ALWAYS,[Vu]:i.LESS,[oh]:i.LEQUAL,[Wu]:i.EQUAL,[Xu]:i.GEQUAL,[Gu]:i.GREATER,[ju]:i.NOTEQUAL};function H(I,P){if(P.type===fn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===dn||P.magFilter===zr||P.magFilter===Vs||P.magFilter===li||P.minFilter===dn||P.minFilter===zr||P.minFilter===Vs||P.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[P.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[P.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[P.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,F[P.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,F[P.minFilter]),P.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ee[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ot||P.minFilter!==Vs&&P.minFilter!==li||P.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function K(I,P){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",E));const re=P.source;let le=f.get(re);le===void 0&&(le={},f.set(re,le));const ie=U(P);if(ie!==I.__cacheKey){le[ie]===void 0&&(le[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),le[ie].usedTimes++;const De=le[I.__cacheKey];De!==void 0&&(le[I.__cacheKey].usedTimes--,De.usedTimes===0&&b(P)),I.__cacheKey=ie,I.__webglTexture=le[ie].texture}return q}function G(I,P,q){let re=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(re=i.TEXTURE_3D);const le=K(I,P),ie=P.source;t.bindTexture(re,I.__webglTexture,i.TEXTURE0+q);const De=n.get(ie);if(ie.version!==De.__version||le===!0){t.activeTexture(i.TEXTURE0+q);const ye=Qe.getPrimaries(Qe.workingColorSpace),Me=P.colorSpace===Wn?null:Qe.getPrimaries(P.colorSpace),Ve=P.colorSpace===Wn||ye===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let fe=v(P.image,!1,s.maxTextureSize);fe=ve(P,fe);const Re=r.convert(P.format,P.colorSpace),ze=r.convert(P.type);let He=x(P.internalFormat,Re,ze,P.colorSpace,P.isVideoTexture);H(re,P);let Le;const Je=P.mipmaps,We=P.isVideoTexture!==!0,et=De.__version===void 0||le===!0,W=ie.dataReady,we=D(P,fe);if(P.isDepthTexture)He=_(P.format===pi,P.type),et&&(We?t.texStorage2D(i.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Re,ze,null));else if(P.isDataTexture)if(Je.length>0){We&&et&&t.texStorage2D(i.TEXTURE_2D,we,He,Je[0].width,Je[0].height);for(let ne=0,ue=Je.length;ne<ue;ne++)Le=Je[ne],We?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Le.width,Le.height,Re,ze,Le.data):t.texImage2D(i.TEXTURE_2D,ne,He,Le.width,Le.height,0,Re,ze,Le.data);P.generateMipmaps=!1}else We?(et&&t.texStorage2D(i.TEXTURE_2D,we,He,fe.width,fe.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Re,ze,fe.data)):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Re,ze,fe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){We&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,He,Je[0].width,Je[0].height,fe.depth);for(let ne=0,ue=Je.length;ne<ue;ne++)if(Le=Je[ne],P.format!==Zt)if(Re!==null)if(We){if(W)if(P.layerUpdates.size>0){const Ce=lc(Le.width,Le.height,P.format,P.type);for(const Te of P.layerUpdates){const Xe=Le.data.subarray(Te*Ce/Le.data.BYTES_PER_ELEMENT,(Te+1)*Ce/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Te,Le.width,Le.height,1,Re,Xe)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Le.width,Le.height,fe.depth,Re,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,He,Le.width,Le.height,fe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Le.width,Le.height,fe.depth,Re,ze,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,He,Le.width,Le.height,fe.depth,0,Re,ze,Le.data)}else{We&&et&&t.texStorage2D(i.TEXTURE_2D,we,He,Je[0].width,Je[0].height);for(let ne=0,ue=Je.length;ne<ue;ne++)Le=Je[ne],P.format!==Zt?Re!==null?We?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,He,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Le.width,Le.height,Re,ze,Le.data):t.texImage2D(i.TEXTURE_2D,ne,He,Le.width,Le.height,0,Re,ze,Le.data)}else if(P.isDataArrayTexture)if(We){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,He,fe.width,fe.height,fe.depth),W)if(P.layerUpdates.size>0){const ne=lc(fe.width,fe.height,P.format,P.type);for(const ue of P.layerUpdates){const Ce=fe.data.subarray(ue*ne/fe.data.BYTES_PER_ELEMENT,(ue+1)*ne/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,fe.width,fe.height,1,Re,ze,Ce)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,ze,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,Re,ze,fe.data);else if(P.isData3DTexture)We?(et&&t.texStorage3D(i.TEXTURE_3D,we,He,fe.width,fe.height,fe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,ze,fe.data)):t.texImage3D(i.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,Re,ze,fe.data);else if(P.isFramebufferTexture){if(et)if(We)t.texStorage2D(i.TEXTURE_2D,we,He,fe.width,fe.height);else{let ne=fe.width,ue=fe.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,He,ne,ue,0,Re,ze,null),ne>>=1,ue>>=1}}else if(Je.length>0){if(We&&et){const ne=xe(Je[0]);t.texStorage2D(i.TEXTURE_2D,we,He,ne.width,ne.height)}for(let ne=0,ue=Je.length;ne<ue;ne++)Le=Je[ne],We?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Re,ze,Le):t.texImage2D(i.TEXTURE_2D,ne,He,Re,ze,Le);P.generateMipmaps=!1}else if(We){if(et){const ne=xe(fe);t.texStorage2D(i.TEXTURE_2D,we,He,ne.width,ne.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ze,fe)}else t.texImage2D(i.TEXTURE_2D,0,He,Re,ze,fe);m(P)&&g(re),De.__version=ie.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function Z(I,P,q){if(P.image.length!==6)return;const re=K(I,P),le=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const ie=n.get(le);if(le.version!==ie.__version||re===!0){t.activeTexture(i.TEXTURE0+q);const De=Qe.getPrimaries(Qe.workingColorSpace),ye=P.colorSpace===Wn?null:Qe.getPrimaries(P.colorSpace),Me=P.colorSpace===Wn||De===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ve=P.isCompressedTexture||P.image[0].isCompressedTexture,fe=P.image[0]&&P.image[0].isDataTexture,Re=[];for(let ue=0;ue<6;ue++)!Ve&&!fe?Re[ue]=v(P.image[ue],!0,s.maxCubemapSize):Re[ue]=fe?P.image[ue].image:P.image[ue],Re[ue]=ve(P,Re[ue]);const ze=Re[0],He=r.convert(P.format,P.colorSpace),Le=r.convert(P.type),Je=x(P.internalFormat,He,Le,P.colorSpace),We=P.isVideoTexture!==!0,et=ie.__version===void 0||re===!0,W=le.dataReady;let we=D(P,ze);H(i.TEXTURE_CUBE_MAP,P);let ne;if(Ve){We&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Je,ze.width,ze.height);for(let ue=0;ue<6;ue++){ne=Re[ue].mipmaps;for(let Ce=0;Ce<ne.length;Ce++){const Te=ne[Ce];P.format!==Zt?He!==null?We?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,Te.width,Te.height,He,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,Je,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,Te.width,Te.height,He,Le,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,Je,Te.width,Te.height,0,He,Le,Te.data)}}}else{if(ne=P.mipmaps,We&&et){ne.length>0&&we++;const ue=xe(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Je,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(fe){We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Re[ue].width,Re[ue].height,He,Le,Re[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,Re[ue].width,Re[ue].height,0,He,Le,Re[ue].data);for(let Ce=0;Ce<ne.length;Ce++){const Xe=ne[Ce].image[ue].image;We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,Xe.width,Xe.height,He,Le,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,Je,Xe.width,Xe.height,0,He,Le,Xe.data)}}else{We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,He,Le,Re[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,He,Le,Re[ue]);for(let Ce=0;Ce<ne.length;Ce++){const Te=ne[Ce];We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,He,Le,Te.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,Je,He,Le,Te.image[ue])}}}m(P)&&g(i.TEXTURE_CUBE_MAP),ie.__version=le.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function he(I,P,q,re,le,ie){const De=r.convert(q.format,q.colorSpace),ye=r.convert(q.type),Me=x(q.internalFormat,De,ye,q.colorSpace),Ve=n.get(P),fe=n.get(q);if(fe.__renderTarget=P,!Ve.__hasExternalTextures){const Re=Math.max(1,P.width>>ie),ze=Math.max(1,P.height>>ie);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ie,Me,Re,ze,P.depth,0,De,ye,null):t.texImage2D(le,ie,Me,Re,ze,0,De,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),me(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,le,fe.__webglTexture,0,ae(P)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,le,fe.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),P.depthBuffer){const re=P.depthTexture,le=re&&re.isDepthTexture?re.type:null,ie=_(P.stencilBuffer,le),De=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ae(P);me(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ie,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ie,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,I)}else{const re=P.textures;for(let le=0;le<re.length;le++){const ie=re[le],De=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Me=x(ie.internalFormat,De,ye,ie.colorSpace),Ve=ae(P);q&&me(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Me,P.width,P.height):me(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Me,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Me,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(P.depthTexture);re.__renderTarget=P,(!re.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),V(P.depthTexture,0);const le=re.__webglTexture,ie=ae(P);if(P.depthTexture.format===ji)me(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(P.depthTexture.format===pi)me(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Se(I){const P=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==I.depthTexture){const re=I.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),re){const le=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),P.__depthDisposeCallback=le}P.__boundDepthTexture=re}if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ge(P.__webglFramebuffer,I)}else if(q){P.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[re]),P.__webglDepthbuffer[re]===void 0)P.__webglDepthbuffer[re]=i.createRenderbuffer(),te(P.__webglDepthbuffer[re],I,!1);else{const le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=P.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),te(P.__webglDepthbuffer,I,!1);else{const re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(I,P,q){const re=n.get(I);P!==void 0&&he(re.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Se(I)}function ke(I){const P=I.texture,q=n.get(I),re=n.get(P);I.addEventListener("dispose",T);const le=I.textures,ie=I.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=P.version,a.memory.textures++),ie){q.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[ye]=[];for(let Me=0;Me<P.mipmaps.length;Me++)q.__webglFramebuffer[ye][Me]=i.createFramebuffer()}else q.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let ye=0;ye<P.mipmaps.length;ye++)q.__webglFramebuffer[ye]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(De)for(let ye=0,Me=le.length;ye<Me;ye++){const Ve=n.get(le[ye]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&me(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){const Me=le[ye];q.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ye]);const Ve=r.convert(Me.format,Me.colorSpace),fe=r.convert(Me.type),Re=x(Me.internalFormat,Ve,fe,Me.colorSpace,I.isXRRenderTarget===!0),ze=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,q.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),te(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),H(i.TEXTURE_CUBE_MAP,P);for(let ye=0;ye<6;ye++)if(P.mipmaps&&P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)he(q.__webglFramebuffer[ye][Me],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me);else he(q.__webglFramebuffer[ye],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(P)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ye=0,Me=le.length;ye<Me;ye++){const Ve=le[ye],fe=n.get(Ve);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),H(i.TEXTURE_2D,Ve),he(q.__webglFramebuffer,I,Ve,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(Ve)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,re.__webglTexture),H(ye,P),P.mipmaps&&P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)he(q.__webglFramebuffer[Me],I,P,i.COLOR_ATTACHMENT0,ye,Me);else he(q.__webglFramebuffer,I,P,i.COLOR_ATTACHMENT0,ye,0);m(P)&&g(ye),t.unbindTexture()}I.depthBuffer&&Se(I)}function se(I){const P=I.textures;for(let q=0,re=P.length;q<re;q++){const le=P[q];if(m(le)){const ie=S(I),De=n.get(le).__webglTexture;t.bindTexture(ie,De),g(ie),t.unbindTexture()}}}const pe=[],A=[];function oe(I){if(I.samples>0){if(me(I)===!1){const P=I.textures,q=I.width,re=I.height;let le=i.COLOR_BUFFER_BIT;const ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(I),ye=P.length>1;if(ye)for(let Me=0;Me<P.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Me=0;Me<P.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Me]);const Ve=n.get(P[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,q,re,0,0,q,re,le,i.NEAREST),l===!0&&(pe.length=0,A.length=0,pe.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pe.push(ie),A.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Me=0;Me<P.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,De.__webglColorRenderbuffer[Me]);const Ve=n.get(P[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const P=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ae(I){return Math.min(s.maxSamples,I.samples)}function me(I){const P=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function de(I){const P=a.render.frame;h.get(I)!==P&&(h.set(I,P),I.update())}function ve(I,P){const q=I.colorSpace,re=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Qi&&q!==Wn&&(Qe.getTransfer(q)===at?(re!==Zt||le!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}function xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=be,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=he,this.useMultisampledRTT=me}function dg(i,e){function t(n,s=Wn){let r;const a=Qe.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Zt)return i.RGBA;if(n===ih)return i.LUMINANCE;if(n===sh)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===rh)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===xr||n===yr||n===br||n===Sr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Fa||n===za||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===ja||n===Xa||n===$a||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===Qa||n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===so||n===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===ao||n===oo||n===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class fg extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pg={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,u=.005;c.inputState.pinching&&f>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Et,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rt({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _g extends _i{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,u=null;const v=new vg,m=t.getContextAttributes();let g=null,S=null;const x=[],_=[],D=new ce;let E=null;const T=new Vt;T.viewport=new ct;const w=new Vt;w.viewport=new ct;const b=[T,w],y=new fg;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=x[G];return Z===void 0&&(Z=new da,x[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=x[G];return Z===void 0&&(Z=new da,x[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=x[G];return Z===void 0&&(Z=new da,x[G]=Z),Z.getHandSpace()};function M(G){const Z=_.indexOf(G.inputSource);if(Z===-1)return;const he=x[Z];he!==void 0&&(he.update(G.inputSource,G.frame,c||a),he.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let G=0;G<x.length;G++){const Z=_[G];Z!==null&&(_[G]=null,x[G].disconnect(Z))}R=null,O=null,v.reset(),e.setRenderTarget(g),p=null,f=null,d=null,s=null,S=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new on(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,he=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?pi:ji,he=m.stencil?fi:di);const ge={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new on(f.textureWidth,f.textureHeight,{format:Zt,type:vn,depthTexture:new Lo(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(G){for(let Z=0;Z<G.removed.length;Z++){const he=G.removed[Z],te=_.indexOf(he);te>=0&&(_[te]=null,x[te].disconnect(he))}for(let Z=0;Z<G.added.length;Z++){const he=G.added[Z];let te=_.indexOf(he);if(te===-1){for(let Se=0;Se<x.length;Se++)if(Se>=_.length){_.push(he),te=Se;break}else if(_[Se]===null){_[Se]=he,te=Se;break}if(te===-1)break}const ge=x[te];ge&&ge.connect(he)}}const N=new k,B=new k;function z(G,Z,he){N.setFromMatrixPosition(Z.matrixWorld),B.setFromMatrixPosition(he.matrixWorld);const te=N.distanceTo(B),ge=Z.projectionMatrix.elements,Se=he.projectionMatrix.elements,be=ge[14]/(ge[10]-1),ke=ge[14]/(ge[10]+1),se=(ge[9]+1)/ge[5],pe=(ge[9]-1)/ge[5],A=(ge[8]-1)/ge[0],oe=(Se[8]+1)/Se[0],ae=be*A,me=be*oe,de=te/(-A+oe),ve=de*-A;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ve),G.translateZ(de),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ge[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const xe=be+de,I=ke+de,P=ae-ve,q=me+(te-ve),re=se*ke/I*xe,le=pe*ke/I*xe;G.projectionMatrix.makePerspective(P,q,re,le,xe,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function $(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,he=G.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(he=v.depthFar)),y.near=w.near=T.near=Z,y.far=w.far=T.far=he,(R!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,O=y.far),T.layers.mask=G.layers.mask|2,w.layers.mask=G.layers.mask|4,y.layers.mask=T.layers.mask|w.layers.mask;const te=G.parent,ge=y.cameras;$(y,te);for(let Se=0;Se<ge.length;Se++)$(ge[Se],te);ge.length===2?z(y,T,w):y.projectionMatrix.copy(T.projectionMatrix),F(G,y,te)};function F(G,Z,he){he===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(he.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Rs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ee=null;function H(G,Z){if(h=Z.getViewerPose(c||a),u=Z,h!==null){const he=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let te=!1;he.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let Se=0;Se<he.length;Se++){const be=he[Se];let ke=null;if(p!==null)ke=p.getViewport(be);else{const pe=d.getViewSubImage(f,be);ke=pe.viewport,Se===0&&(e.setRenderTargetTextures(S,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(S))}let se=b[Se];se===void 0&&(se=new Vt,se.layers.enable(Se),se.viewport=new ct,b[Se]=se),se.matrix.fromArray(be.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(be.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ke.x,ke.y,ke.width,ke.height),Se===0&&(y.matrix.copy(se.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(se)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){const Se=d.getDepthInformation(he[0]);Se&&Se.isValid&&Se.texture&&v.init(e,Se,s.renderState)}}for(let he=0;he<x.length;he++){const te=_[he],ge=x[he];te!==null&&ge!==void 0&&ge.update(te,Z,c||a)}ee&&ee(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),u=null}const K=new xh;K.setAnimationLoop(H),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}}const ni=new Kt,xg=new nt;function yg(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,gh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,x,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const S=e.get(g),x=S.envMap,_=S.envMapRotation;x&&(m.envMap.value=x,ni.copy(_),ni.x*=-1,ni.y*=-1,ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(ni)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const _=x.program;n.uniformBlockBinding(S,_)}function c(S,x){let _=s[S.id];_===void 0&&(u(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));const D=x.program;n.updateUBOMapping(S,D);const E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){const x=d();S.__bindingPointIndex=x;const _=i.createBuffer(),D=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const x=s[S.id],_=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,T=_.length;E<T;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,y=w.length;b<y;b++){const R=w[b];if(p(R,E,b,D)===!0){const O=R.__offset,M=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let V=0;V<M.length;V++){const N=M[V],B=v(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+U,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,x,_,D){const E=S.value,T=x+"_"+_;if(D[T]===void 0)return typeof E=="number"||typeof E=="boolean"?D[T]=E:D[T]=E.clone(),!0;{const w=D[T];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return D[T]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function u(S){const x=S.uniforms;let _=0;const D=16;for(let T=0,w=x.length;T<w;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,R=b.length;y<R;y++){const O=b[y],M=Array.isArray(O.value)?O.value:[O.value];for(let U=0,V=M.length;U<V;U++){const N=M[U],B=v(N),z=_%D,$=z%B.boundary,F=z+$;_+=$,F!==0&&D-F<B.storage&&(_+=D-F),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=B.storage}}}const E=_%D;return E>0&&(_+=D-E),S.__size=_,S.__cache={},this}function v(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}class Sg{constructor(e={}){const{canvas:t=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const u=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=jn,this.toneMappingExposure=1;const _=this;let D=!1,E=0,T=0,w=null,b=-1,y=null;const R=new ct,O=new ct;let M=null;const U=new je(0);let V=0,N=t.width,B=t.height,z=1,$=null,F=null;const ee=new ct(0,0,N,B),H=new ct(0,0,N,B);let K=!1;const G=new Ro;let Z=!1,he=!1;const te=new nt,ge=new nt,Se=new k,be=new ct,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function pe(){return w===null?z:1}let A=n;function oe(L,j){return t.getContext(L,j)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_o}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Te,!1),A===null){const j="webgl2";if(A=oe(j,L),A===null)throw oe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ae,me,de,ve,xe,I,P,q,re,le,ie,De,ye,Me,Ve,fe,Re,ze,He,Le,Je,We,et,W;function we(){ae=new Ap(A),ae.init(),We=new dg(A,ae),me=new bp(A,ae,e,We),de=new cg(A,ae),me.reverseDepthBuffer&&f&&de.buffers.depth.setReversed(!0),ve=new Pp(A),xe=new qm,I=new ug(A,ae,de,xe,me,We,ve),P=new wp(_),q=new Tp(_),re=new Od(A),et=new xp(A,re),le=new Cp(A,re,ve,et),ie=new Lp(A,le,re,ve),He=new Dp(A,me,I),fe=new Sp(xe),De=new $m(_,P,q,ae,me,et,fe),ye=new yg(_,xe),Me=new Zm,Ve=new ng(ae),ze=new _p(_,P,q,de,ie,p,l),Re=new og(_,ie,me),W=new bg(A,ve,me,de),Le=new yp(A,ae,ve),Je=new Rp(A,ae,ve),ve.programs=De.programs,_.capabilities=me,_.extensions=ae,_.properties=xe,_.renderLists=Me,_.shadowMap=Re,_.state=de,_.info=ve}we();const ne=new _g(_,A);this.xr=ne,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const L=ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(N,B,!1))},this.getSize=function(L){return L.set(N,B)},this.setSize=function(L,j,J=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,B=j,t.width=Math.floor(L*z),t.height=Math.floor(j*z),J===!0&&(t.style.width=L+"px",t.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(N*z,B*z).floor()},this.setDrawingBufferSize=function(L,j,J){N=L,B=j,z=J,t.width=Math.floor(L*J),t.height=Math.floor(j*J),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(ee)},this.setViewport=function(L,j,J,Q){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,j,J,Q),de.viewport(R.copy(ee).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(H)},this.setScissor=function(L,j,J,Q){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,j,J,Q),de.scissor(O.copy(H).multiplyScalar(z).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(L){de.setScissorTest(K=L)},this.setOpaqueSort=function(L){$=L},this.setTransparentSort=function(L){F=L},this.getClearColor=function(L){return L.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(L=!0,j=!0,J=!0){let Q=0;if(L){let X=!1;if(w!==null){const _e=w.texture.format;X=_e===To||_e===Eo||_e===Mo}if(X){const _e=w.texture.type,Ae=_e===vn||_e===di||_e===Cs||_e===fi||_e===bo||_e===So,Ne=ze.getClearColor(),Ie=ze.getClearAlpha(),Ge=Ne.r,$e=Ne.g,Ue=Ne.b;Ae?(u[0]=Ge,u[1]=$e,u[2]=Ue,u[3]=Ie,A.clearBufferuiv(A.COLOR,0,u)):(v[0]=Ge,v[1]=$e,v[2]=Ue,v[3]=Ie,A.clearBufferiv(A.COLOR,0,v))}else Q|=A.COLOR_BUFFER_BIT}j&&(Q|=A.DEPTH_BUFFER_BIT),J&&(Q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Me.dispose(),Ve.dispose(),xe.dispose(),P.dispose(),q.dispose(),ie.dispose(),et.dispose(),W.dispose(),De.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Zo),ne.removeEventListener("sessionend",Ko),Zn.stop()};function ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const L=ve.autoReset,j=Re.enabled,J=Re.autoUpdate,Q=Re.needsUpdate,X=Re.type;we(),ve.autoReset=L,Re.enabled=j,Re.autoUpdate=J,Re.needsUpdate=Q,Re.type=X}function Te(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xe(L){const j=L.target;j.removeEventListener("dispose",Xe),mt(j)}function mt(L){Pt(L),xe.remove(L)}function Pt(L){const j=xe.get(L).programs;j!==void 0&&(j.forEach(function(J){De.releaseProgram(J)}),L.isShaderMaterial&&De.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,J,Q,X,_e){j===null&&(j=ke);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,Ne=Hh(L,j,J,Q,X);de.setMaterial(Q,Ae);let Ie=J.index,Ge=1;if(Q.wireframe===!0){if(Ie=le.getWireframeAttribute(J),Ie===void 0)return;Ge=2}const $e=J.drawRange,Ue=J.attributes.position;let tt=$e.start*Ge,ht=($e.start+$e.count)*Ge;_e!==null&&(tt=Math.max(tt,_e.start*Ge),ht=Math.min(ht,(_e.start+_e.count)*Ge)),Ie!==null?(tt=Math.max(tt,0),ht=Math.min(ht,Ie.count)):Ue!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Ue.count));const ut=ht-tt;if(ut<0||ut===1/0)return;et.setup(X,Q,Ne,J,Ie);let kt,it=Le;if(Ie!==null&&(kt=re.get(Ie),it=Je,it.setIndex(kt)),X.isMesh)Q.wireframe===!0?(de.setLineWidth(Q.wireframeLinewidth*pe()),it.setMode(A.LINES)):it.setMode(A.TRIANGLES);else if(X.isLine){let Oe=Q.linewidth;Oe===void 0&&(Oe=1),de.setLineWidth(Oe*pe()),X.isLineSegments?it.setMode(A.LINES):X.isLineLoop?it.setMode(A.LINE_LOOP):it.setMode(A.LINE_STRIP)}else X.isPoints?it.setMode(A.POINTS):X.isSprite&&it.setMode(A.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)it.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))it.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Oe=X._multiDrawStarts,yn=X._multiDrawCounts,st=X._multiDrawCount,Qt=Ie?re.get(Ie).bytesPerElement:1,bi=xe.get(Q).currentProgram.getUniforms();for(let zt=0;zt<st;zt++)bi.setValue(A,"_gl_DrawID",zt),it.render(Oe[zt]/Qt,yn[zt])}else if(X.isInstancedMesh)it.renderInstances(tt,ut,X.count);else if(J.isInstancedBufferGeometry){const Oe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,yn=Math.min(J.instanceCount,Oe);it.renderInstances(tt,ut,yn)}else it.render(tt,ut)};function rt(L,j,J){L.transparent===!0&&L.side===Mt&&L.forceSinglePass===!1?(L.side=Nt,L.needsUpdate=!0,zs(L,j,J),L.side=qn,L.needsUpdate=!0,zs(L,j,J),L.side=Mt):zs(L,j,J)}this.compile=function(L,j,J=null){J===null&&(J=L),g=Ve.get(J),g.init(j),x.push(g),J.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),L!==J&&L.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();const Q=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _e=X.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const Ne=_e[Ae];rt(Ne,J,X),Q.add(Ne)}else rt(_e,J,X),Q.add(_e)}),x.pop(),g=null,Q},this.compileAsync=function(L,j,J=null){const Q=this.compile(L,j,J);return new Promise(X=>{function _e(){if(Q.forEach(function(Ae){xe.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){X(L);return}setTimeout(_e,10)}ae.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Jt=null;function xn(L){Jt&&Jt(L)}function Zo(){Zn.stop()}function Ko(){Zn.start()}const Zn=new xh;Zn.setAnimationLoop(xn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(L){Jt=L,ne.setAnimationLoop(L),L===null?Zn.stop():Zn.start()},ne.addEventListener("sessionstart",Zo),ne.addEventListener("sessionend",Ko),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(j),j=ne.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,j,w),g=Ve.get(L,x.length),g.init(j),x.push(g),ge.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G.setFromProjectionMatrix(ge),he=this.localClippingEnabled,Z=fe.init(this.clippingPlanes,he),m=Me.get(L,S.length),m.init(),S.push(m),ne.enabled===!0&&ne.isPresenting===!0){const _e=_.xr.getDepthSensingMesh();_e!==null&&Ur(_e,j,-1/0,_.sortObjects)}Ur(L,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,F),se=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,se&&ze.addToRenderList(m,L),this.info.render.frame++,Z===!0&&fe.beginShadows();const J=g.state.shadowsArray;Re.render(J,L,j),Z===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,X=m.transmissive;if(g.setupLights(),j.isArrayCamera){const _e=j.cameras;if(X.length>0)for(let Ae=0,Ne=_e.length;Ae<Ne;Ae++){const Ie=_e[Ae];Qo(Q,X,L,Ie)}se&&ze.render(L);for(let Ae=0,Ne=_e.length;Ae<Ne;Ae++){const Ie=_e[Ae];Jo(m,L,Ie,Ie.viewport)}}else X.length>0&&Qo(Q,X,L,j),se&&ze.render(L),Jo(m,L,j);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(_,L,j),et.resetDefaultState(),b=-1,y=null,x.pop(),x.length>0?(g=x[x.length-1],Z===!0&&fe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ur(L,j,J,Q){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)J=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||G.intersectsSprite(L)){Q&&be.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ge);const Ae=ie.update(L),Ne=L.material;Ne.visible&&m.push(L,Ae,Ne,J,be.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||G.intersectsObject(L))){const Ae=ie.update(L),Ne=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),be.copy(L.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),be.copy(Ae.boundingSphere.center)),be.applyMatrix4(L.matrixWorld).applyMatrix4(ge)),Array.isArray(Ne)){const Ie=Ae.groups;for(let Ge=0,$e=Ie.length;Ge<$e;Ge++){const Ue=Ie[Ge],tt=Ne[Ue.materialIndex];tt&&tt.visible&&m.push(L,Ae,tt,J,be.z,Ue)}}else Ne.visible&&m.push(L,Ae,Ne,J,be.z,null)}}const _e=L.children;for(let Ae=0,Ne=_e.length;Ae<Ne;Ae++)Ur(_e[Ae],j,J,Q)}function Jo(L,j,J,Q){const X=L.opaque,_e=L.transmissive,Ae=L.transparent;g.setupLightsView(J),Z===!0&&fe.setGlobalState(_.clippingPlanes,J),Q&&de.viewport(R.copy(Q)),X.length>0&&Fs(X,j,J),_e.length>0&&Fs(_e,j,J),Ae.length>0&&Fs(Ae,j,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Qo(L,j,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new on(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Dn:vn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const _e=g.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||R;_e.setSize(Ae.z,Ae.w);const Ne=_.getRenderTarget();_.setRenderTarget(_e),_.getClearColor(U),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),se&&ze.render(J);const Ie=_.toneMapping;_.toneMapping=jn;const Ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),Z===!0&&fe.setGlobalState(_.clippingPlanes,Q),Fs(L,J,Q),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),ae.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ue=0,tt=j.length;Ue<tt;Ue++){const ht=j[Ue],ut=ht.object,kt=ht.geometry,it=ht.material,Oe=ht.group;if(it.side===Mt&&ut.layers.test(Q.layers)){const yn=it.side;it.side=Nt,it.needsUpdate=!0,el(ut,J,Q,kt,it,Oe),it.side=yn,it.needsUpdate=!0,$e=!0}}$e===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}_.setRenderTarget(Ne),_.setClearColor(U,V),Ge!==void 0&&(Q.viewport=Ge),_.toneMapping=Ie}function Fs(L,j,J){const Q=j.isScene===!0?j.overrideMaterial:null;for(let X=0,_e=L.length;X<_e;X++){const Ae=L[X],Ne=Ae.object,Ie=Ae.geometry,Ge=Q===null?Ae.material:Q,$e=Ae.group;Ne.layers.test(J.layers)&&el(Ne,j,J,Ie,Ge,$e)}}function el(L,j,J,Q,X,_e){L.onBeforeRender(_,j,J,Q,X,_e),L.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(_,j,J,Q,L,_e),X.transparent===!0&&X.side===Mt&&X.forceSinglePass===!1?(X.side=Nt,X.needsUpdate=!0,_.renderBufferDirect(J,j,Q,X,L,_e),X.side=qn,X.needsUpdate=!0,_.renderBufferDirect(J,j,Q,X,L,_e),X.side=Mt):_.renderBufferDirect(J,j,Q,X,L,_e),L.onAfterRender(_,j,J,Q,X,_e)}function zs(L,j,J){j.isScene!==!0&&(j=ke);const Q=xe.get(L),X=g.state.lights,_e=g.state.shadowsArray,Ae=X.state.version,Ne=De.getParameters(L,X.state,_e,j,J),Ie=De.getProgramCacheKey(Ne);let Ge=Q.programs;Q.environment=L.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(L.isMeshStandardMaterial?q:P).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,Ge===void 0&&(L.addEventListener("dispose",Xe),Ge=new Map,Q.programs=Ge);let $e=Ge.get(Ie);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===Ae)return nl(L,Ne),$e}else Ne.uniforms=De.getUniforms(L),L.onBeforeCompile(Ne,_),$e=De.acquireProgram(Ne,Ie),Ge.set(Ie,$e),Q.uniforms=Ne.uniforms;const Ue=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ue.clippingPlanes=fe.uniform),nl(L,Ne),Q.needsLights=Wh(L),Q.lightsStateVersion=Ae,Q.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function tl(L){if(L.uniformsList===null){const j=L.currentProgram.getUniforms();L.uniformsList=Mr.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function nl(L,j){const J=xe.get(L);J.outputColorSpace=j.outputColorSpace,J.batching=j.batching,J.batchingColor=j.batchingColor,J.instancing=j.instancing,J.instancingColor=j.instancingColor,J.instancingMorph=j.instancingMorph,J.skinning=j.skinning,J.morphTargets=j.morphTargets,J.morphNormals=j.morphNormals,J.morphColors=j.morphColors,J.morphTargetsCount=j.morphTargetsCount,J.numClippingPlanes=j.numClippingPlanes,J.numIntersection=j.numClipIntersection,J.vertexAlphas=j.vertexAlphas,J.vertexTangents=j.vertexTangents,J.toneMapping=j.toneMapping}function Hh(L,j,J,Q,X){j.isScene!==!0&&(j=ke),I.resetTextureUnits();const _e=j.fog,Ae=Q.isMeshStandardMaterial?j.environment:null,Ne=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Qi,Ie=(Q.isMeshStandardMaterial?q:P).get(Q.envMap||Ae),Ge=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ue=!!J.morphAttributes.position,tt=!!J.morphAttributes.normal,ht=!!J.morphAttributes.color;let ut=jn;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ut=_.toneMapping);const kt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,it=kt!==void 0?kt.length:0,Oe=xe.get(Q),yn=g.state.lights;if(Z===!0&&(he===!0||L!==y)){const jt=L===y&&Q.id===b;fe.setState(Q,L,jt)}let st=!1;Q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==yn.state.version||Oe.outputColorSpace!==Ne||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Ie||Q.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==fe.numPlanes||Oe.numIntersection!==fe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==$e||Oe.morphTargets!==Ue||Oe.morphNormals!==tt||Oe.morphColors!==ht||Oe.toneMapping!==ut||Oe.morphTargetsCount!==it)&&(st=!0):(st=!0,Oe.__version=Q.version);let Qt=Oe.currentProgram;st===!0&&(Qt=zs(Q,j,X));let bi=!1,zt=!1,rs=!1;const dt=Qt.getUniforms(),ln=Oe.uniforms;if(de.useProgram(Qt.program)&&(bi=!0,zt=!0,rs=!0),Q.id!==b&&(b=Q.id,zt=!0),bi||y!==L){de.buffers.depth.getReversed()?(te.copy(L.projectionMatrix),dd(te),fd(te),dt.setValue(A,"projectionMatrix",te)):dt.setValue(A,"projectionMatrix",L.projectionMatrix),dt.setValue(A,"viewMatrix",L.matrixWorldInverse);const Nn=dt.map.cameraPosition;Nn!==void 0&&Nn.setValue(A,Se.setFromMatrixPosition(L.matrixWorld)),me.logarithmicDepthBuffer&&dt.setValue(A,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue(A,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,zt=!0,rs=!0)}if(X.isSkinnedMesh){dt.setOptional(A,X,"bindMatrix"),dt.setOptional(A,X,"bindMatrixInverse");const jt=X.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),dt.setValue(A,"boneTexture",jt.boneTexture,I))}X.isBatchedMesh&&(dt.setOptional(A,X,"batchingTexture"),dt.setValue(A,"batchingTexture",X._matricesTexture,I),dt.setOptional(A,X,"batchingIdTexture"),dt.setValue(A,"batchingIdTexture",X._indirectTexture,I),dt.setOptional(A,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(A,"batchingColorTexture",X._colorsTexture,I));const as=J.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&He.update(X,J,Qt),(zt||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,dt.setValue(A,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ln.envMap.value=Ie,ln.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(ln.envMapIntensity.value=j.environmentIntensity),zt&&(dt.setValue(A,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&Vh(ln,rs),_e&&Q.fog===!0&&ye.refreshFogUniforms(ln,_e),ye.refreshMaterialUniforms(ln,Q,z,B,g.state.transmissionRenderTarget[L.id]),Mr.upload(A,tl(Oe),ln,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Mr.upload(A,tl(Oe),ln,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue(A,"center",X.center),dt.setValue(A,"modelViewMatrix",X.modelViewMatrix),dt.setValue(A,"normalMatrix",X.normalMatrix),dt.setValue(A,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const jt=Q.uniformsGroups;for(let Nn=0,In=jt.length;Nn<In;Nn++){const il=jt[Nn];W.update(il,Qt),W.bind(il,Qt)}}return Qt}function Vh(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function Wh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,j,J){xe.get(L.texture).__webglTexture=j,xe.get(L.depthTexture).__webglTexture=J;const Q=xe.get(L);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,j){const J=xe.get(L);J.__webglFramebuffer=j,J.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,J=0){w=L,E=j,T=J;let Q=!0,X=null,_e=!1,Ae=!1;if(L){const Ie=xe.get(L);if(Ie.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(A.FRAMEBUFFER,null),Q=!1;else if(Ie.__webglFramebuffer===void 0)I.setupRenderTarget(L);else if(Ie.__hasExternalTextures)I.rebindTextures(L,xe.get(L.texture).__webglTexture,xe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ue=L.depthTexture;if(Ie.__boundDepthTexture!==Ue){if(Ue!==null&&xe.has(Ue)&&(L.width!==Ue.image.width||L.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(L)}}const Ge=L.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);const $e=xe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[j])?X=$e[j][J]:X=$e[j],_e=!0):L.samples>0&&I.useMultisampledRTT(L)===!1?X=xe.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[J]:X=$e,R.copy(L.viewport),O.copy(L.scissor),M=L.scissorTest}else R.copy(ee).multiplyScalar(z).floor(),O.copy(H).multiplyScalar(z).floor(),M=K;if(de.bindFramebuffer(A.FRAMEBUFFER,X)&&Q&&de.drawBuffers(L,X),de.viewport(R),de.scissor(O),de.setScissorTest(M),_e){const Ie=xe.get(L.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie.__webglTexture,J)}else if(Ae){const Ie=xe.get(L.texture),Ge=j||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.__webglTexture,J||0,Ge)}b=-1},this.readRenderTargetPixels=function(L,j,J,Q,X,_e,Ae){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne){de.bindFramebuffer(A.FRAMEBUFFER,Ne);try{const Ie=L.texture,Ge=Ie.format,$e=Ie.type;if(!me.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-Q&&J>=0&&J<=L.height-X&&A.readPixels(j,J,Q,X,We.convert(Ge),We.convert($e),_e)}finally{const Ie=w!==null?xe.get(w).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(L,j,J,Q,X,_e,Ae){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne){const Ie=L.texture,Ge=Ie.format,$e=Ie.type;if(!me.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=L.width-Q&&J>=0&&J<=L.height-X){de.bindFramebuffer(A.FRAMEBUFFER,Ne);const Ue=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ue),A.bufferData(A.PIXEL_PACK_BUFFER,_e.byteLength,A.STREAM_READ),A.readPixels(j,J,Q,X,We.convert(Ge),We.convert($e),0);const tt=w!==null?xe.get(w).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,tt);const ht=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await ud(A,ht,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ue),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,_e),A.deleteBuffer(Ue),A.deleteSync(ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,j=null,J=0){L.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(L.image.width*Q),_e=Math.floor(L.image.height*Q),Ae=j!==null?j.x:0,Ne=j!==null?j.y:0;I.setTexture2D(L,0),A.copyTexSubImage2D(A.TEXTURE_2D,J,0,0,Ae,Ne,X,_e),de.unbindTexture()},this.copyTextureToTexture=function(L,j,J=null,Q=null,X=0){L.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,L=arguments[1],j=arguments[2],X=arguments[3]||0,J=null);let _e,Ae,Ne,Ie,Ge,$e,Ue,tt,ht;const ut=L.isCompressedTexture?L.mipmaps[X]:L.image;J!==null?(_e=J.max.x-J.min.x,Ae=J.max.y-J.min.y,Ne=J.isBox3?J.max.z-J.min.z:1,Ie=J.min.x,Ge=J.min.y,$e=J.isBox3?J.min.z:0):(_e=ut.width,Ae=ut.height,Ne=ut.depth||1,Ie=0,Ge=0,$e=0),Q!==null?(Ue=Q.x,tt=Q.y,ht=Q.z):(Ue=0,tt=0,ht=0);const kt=We.convert(j.format),it=We.convert(j.type);let Oe;j.isData3DTexture?(I.setTexture3D(j,0),Oe=A.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(I.setTexture2DArray(j,0),Oe=A.TEXTURE_2D_ARRAY):(I.setTexture2D(j,0),Oe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,j.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,j.unpackAlignment);const yn=A.getParameter(A.UNPACK_ROW_LENGTH),st=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Qt=A.getParameter(A.UNPACK_SKIP_PIXELS),bi=A.getParameter(A.UNPACK_SKIP_ROWS),zt=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ut.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ut.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ie),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,$e);const rs=L.isDataArrayTexture||L.isData3DTexture,dt=j.isDataArrayTexture||j.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const ln=xe.get(L),as=xe.get(j),jt=xe.get(ln.__renderTarget),Nn=xe.get(as.__renderTarget);de.bindFramebuffer(A.READ_FRAMEBUFFER,jt.__webglFramebuffer),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let In=0;In<Ne;In++)rs&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xe.get(L).__webglTexture,X,$e+In),L.isDepthTexture?(dt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xe.get(j).__webglTexture,X,ht+In),A.blitFramebuffer(Ie,Ge,_e,Ae,Ue,tt,_e,Ae,A.DEPTH_BUFFER_BIT,A.NEAREST)):dt?A.copyTexSubImage3D(Oe,X,Ue,tt,ht+In,Ie,Ge,_e,Ae):A.copyTexSubImage2D(Oe,X,Ue,tt,ht+In,Ie,Ge,_e,Ae);de.bindFramebuffer(A.READ_FRAMEBUFFER,null),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else dt?L.isDataTexture||L.isData3DTexture?A.texSubImage3D(Oe,X,Ue,tt,ht,_e,Ae,Ne,kt,it,ut.data):j.isCompressedArrayTexture?A.compressedTexSubImage3D(Oe,X,Ue,tt,ht,_e,Ae,Ne,kt,ut.data):A.texSubImage3D(Oe,X,Ue,tt,ht,_e,Ae,Ne,kt,it,ut):L.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,X,Ue,tt,_e,Ae,kt,it,ut.data):L.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,X,Ue,tt,ut.width,ut.height,kt,ut.data):A.texSubImage2D(A.TEXTURE_2D,X,Ue,tt,_e,Ae,kt,it,ut);A.pixelStorei(A.UNPACK_ROW_LENGTH,yn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,st),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Qt),A.pixelStorei(A.UNPACK_SKIP_ROWS,bi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,zt),X===0&&j.generateMipmaps&&A.generateMipmap(Oe),de.unbindTexture()},this.copyTextureToTexture3D=function(L,j,J=null,Q=null,X=0){return L.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,L=arguments[2],j=arguments[3],X=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,j,J,Q,X)},this.initRenderTarget=function(L){xe.get(L).__webglFramebuffer===void 0&&I.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?I.setTextureCube(L,0):L.isData3DTexture?I.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?I.setTexture2DArray(L,0):I.setTexture2D(L,0),de.unbindTexture()},this.resetState=function(){E=0,T=0,w=null,de.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class No{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new No(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uo extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Io extends Et{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,h=Ot,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cc extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Oi=new nt,hc=new nt,cr=[],uc=new yi,wg=new nt,ds=new Fe,fs=new Os;class Mg extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),uc.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),fs.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),hc.multiplyMatrices(n,Oi),ds.matrixWorld=hc,ds.raycast(e,cr);for(let a=0,o=cr.length;a<o;a++){const l=cr[a];l.instanceId=r,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,wo,fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jv extends Et{constructor(e,t,n,s,r,a,o,l,c,h,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Lr extends Et{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,s=[],r=[],a=[],o=new k,l=new nt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const u=Math.acos(_t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(_t(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uo extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Eg extends Uo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const hr=new k,fa=new Oo,pa=new Oo,ma=new Oo;class Mh extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hr.subVectors(s[0],s[1]).add(s[0]),c=hr);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),u<1e-4&&(u=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,u,v,m),pa.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,u,v,m),ma.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,u,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),pa.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ma.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(fa.calc(l),pa.calc(l),ma.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Tg(i,e){const t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Cg(i,e){return i*i*e}function Es(i,e,t,n){return Tg(i,e)+Ag(i,t)+Cg(i,n)}function Rg(i,e){const t=1-i;return t*t*t*e}function Pg(i,e){const t=1-i;return 3*t*t*i*e}function Dg(i,e){return 3*(1-i)*i*i*e}function Lg(i,e){return i*i*i*e}function Ts(i,e,t,n,s){return Rg(i,e)+Pg(i,t)+Dg(i,n)+Lg(i,s)}class Eh extends _n{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ng extends _n{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y),Ts(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Th extends _n{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ig extends _n{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ah extends _n{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ch extends _n{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y),Es(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(dc(o,l.x,c.x,h.x,d.x),dc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var Cr=Object.freeze({__proto__:null,ArcCurve:Eg,CatmullRomCurve3:Mh,CubicBezierCurve:Eh,CubicBezierCurve3:Ng,EllipseCurve:Uo,LineCurve:Th,LineCurve3:Ig,QuadraticBezierCurve:Ah,QuadraticBezierCurve3:Ch,SplineCurve:Rh});class Ug extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Cr[s.type]().fromJSON(s))}return this}}class hi extends Ug{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Th(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ah(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Eh(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Rh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Uo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Nr extends At{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new k,f=new ce,p=new k,u=new k,v=new k;let m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,u.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(u)}for(let S=0;S<=t;S++){const x=n+S*h*s,_=Math.sin(x),D=Math.cos(x);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*_,d.y=e[E].y,d.z=e[E].x*D,a.push(d.x,d.y,d.z),f.x=S/t,f.y=E/(e.length-1),o.push(f.x,f.y);const T=l[3*E+0]*_,w=l[3*E+1],b=l[3*E+0]*D;c.push(T,w,b)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){const _=x+S*e.length,D=_,E=_+e.length,T=_+e.length+1,w=_+1;r.push(D,E,w),r.push(T,w,E)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.points,e.segments,e.phiStart,e.phiLength)}}class ko extends Nr{constructor(e=1,t=1,n=4,s=8){const r=new hi;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new ko(e.radius,e.length,e.capSegments,e.radialSegments)}}class Fo extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new k,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pn extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],p=[];let u=0;const v=[],m=n/2;let g=0;S(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2));function S(){const _=new k,D=new k;let E=0;const T=(t-e)/n;for(let w=0;w<=r;w++){const b=[],y=w/r,R=y*(t-e)+e;for(let O=0;O<=s;O++){const M=O/s,U=M*l+o,V=Math.sin(U),N=Math.cos(U);D.x=R*V,D.y=-y*n+m,D.z=R*N,d.push(D.x,D.y,D.z),_.set(V,T,N).normalize(),f.push(_.x,_.y,_.z),p.push(M,1-y),b.push(u++)}v.push(b)}for(let w=0;w<s;w++)for(let b=0;b<r;b++){const y=v[b][w],R=v[b+1][w],O=v[b+1][w+1],M=v[b][w+1];(e>0||b!==0)&&(h.push(y,R,M),E+=3),(t>0||b!==r-1)&&(h.push(R,O,M),E+=3)}c.addGroup(g,E,0),g+=E}function x(_){const D=u,E=new ce,T=new k;let w=0;const b=_===!0?e:t,y=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),u++;const R=u;for(let O=0;O<=s;O++){const U=O/s*l+o,V=Math.cos(U),N=Math.sin(U);T.x=b*N,T.y=m*y,T.z=b*V,d.push(T.x,T.y,T.z),f.push(0,y,0),E.x=V*.5+.5,E.y=N*.5*y+.5,p.push(E.x,E.y),u++}for(let O=0;O<s;O++){const M=D+O,U=R+O;_===!0?h.push(U,U+1,M):h.push(U+1,U,M),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki extends pn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zo extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new k,_=new k,D=new k;for(let E=0;E<t.length;E+=3)p(t[E+0],x),p(t[E+1],_),p(t[E+2],D),l(x,_,D,S)}function l(S,x,_,D){const E=D+1,T=[];for(let w=0;w<=E;w++){T[w]=[];const b=S.clone().lerp(_,w/E),y=x.clone().lerp(_,w/E),R=E-w;for(let O=0;O<=R;O++)O===0&&w===E?T[w][O]=b:T[w][O]=b.clone().lerp(y,O/R)}for(let w=0;w<E;w++)for(let b=0;b<2*(E-w)-1;b++){const y=Math.floor(b/2);b%2===0?(f(T[w][y+1]),f(T[w+1][y]),f(T[w][y])):(f(T[w][y+1]),f(T[w+1][y+1]),f(T[w+1][y]))}}function c(S){const x=new k;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(S),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const S=new k;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const _=m(S)/2/Math.PI+.5,D=g(S)/Math.PI+.5;a.push(_,1-D)}u(),d()}function d(){for(let S=0;S<a.length;S+=6){const x=a[S+0],_=a[S+2],D=a[S+4],E=Math.max(x,_,D),T=Math.min(x,_,D);E>.9&&T<.1&&(x<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,x){const _=S*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function u(){const S=new k,x=new k,_=new k,D=new k,E=new ce,T=new ce,w=new ce;for(let b=0,y=0;b<r.length;b+=9,y+=6){S.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),D.copy(S).add(x).add(_).divideScalar(3);const R=m(D);v(E,y+0,S,R),v(T,y+2,x,R),v(w,y+4,_,R)}}function v(S,x,_,D){D<0&&S.x===1&&(a[x]=S.x-1),_.x===0&&_.z===0&&(a[x]=D/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.vertices,e.indices,e.radius,e.details)}}class Yt extends hi{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new hi().fromJSON(s))}return this}}const Og={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ph(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,p;if(n&&(r=Hg(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let u=t;u<s;u+=t)d=i[u],f=i[u+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ds(r,a,t,o,l,p,0),a}};function Ph(i,e,t,n,s){let r,a;if(s===Jg(i,e,t,n)>0)for(r=e;r<t;r+=n)a=fc(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=fc(r,i[r],i[r+1],a);return a&&Ir(a,a.next)&&(Ns(a),a=a.next),a}function gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||pt(t.prev,t,t.next)===0)){if(Ns(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ds(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Fg(i,n,s,r):kg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ns(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zg(gi(i),e,t),Ds(i,e,t,n,s,r,2)):a===2&&Bg(i,e,t,n,s,r):Ds(gi(i),e,t,n,s,r,1);break}}}function kg(i){const e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&Vi(s,o,r,l,a,c,u.x,u.y)&&pt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Fg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,u=h<d?h<f?h:f:d<f?d:f,v=o>l?o>c?o:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,g=fo(p,u,e,t,n),S=fo(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=g&&_&&_.z<=S;){if(x.x>=p&&x.x<=v&&x.y>=u&&x.y<=m&&x!==s&&x!==a&&Vi(o,h,l,d,c,f,x.x,x.y)&&pt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=u&&_.y<=m&&_!==s&&_!==a&&Vi(o,h,l,d,c,f,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=u&&x.y<=m&&x!==s&&x!==a&&Vi(o,h,l,d,c,f,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=v&&_.y>=u&&_.y<=m&&_!==s&&_!==a&&Vi(o,h,l,d,c,f,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zg(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Ir(s,r)&&Dh(s,n,n.next,r)&&Ls(s,r)&&Ls(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ns(n),Ns(n.next),n=i=r),n=n.next}while(n!==i);return gi(n)}function Bg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yg(a,o)){let l=Lh(a,o);a=gi(a,a.next),l=gi(l,l.next),Ds(a,e,t,n,s,r,0),Ds(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hg(i,e,t,n){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ph(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(qg(c));for(s.sort(Vg),r=0;r<s.length;r++)t=Wg(s[r],t);return t}function Vg(i,e){return i.x-e.x}function Wg(i,e){const t=Gg(i,e);if(!t)return e;const n=Lh(t,i);return gi(n,n.next),gi(t,t.next)}function Gg(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Vi(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Ls(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&jg(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function jg(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function Xg(i,e,t,n){let s=i;do s.z===0&&(s.z=fo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function fo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vi(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zg(i,e)&&(Ls(i,e)&&Ls(e,i)&&Kg(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||Ir(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function Dh(i,e,t,n){const s=dr(pt(i,e,t)),r=dr(pt(i,e,n)),a=dr(pt(t,n,i)),o=dr(pt(t,n,e));return!!(s!==r&&a!==o||s===0&&ur(i,t,e)||r===0&&ur(i,n,e)||a===0&&ur(t,i,n)||o===0&&ur(t,e,n))}function ur(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dr(i){return i>0?1:i<0?-1:0}function Zg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Kg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lh(i,e){const t=new po(i.i,i.x,i.y),n=new po(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fc(i,e,t,n){const s=new po(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function po(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Xn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];pc(e),mc(n,e);let a=e.length;t.forEach(pc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mc(n,t[l]);const o=Og.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function pc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class $n extends At{constructor(e=new Yt([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Qg;let x,_=!1,D,E,T,w;g&&(x=g.getSpacedPoints(h),_=!0,f=!1,D=g.computeFrenetFrames(h,!1),E=new k,T=new k,w=new k),f||(m=0,p=0,u=0,v=0);const b=o.extractPoints(c);let y=b.shape;const R=b.holes;if(!Xn.isClockWise(y)){y=y.reverse();for(let se=0,pe=R.length;se<pe;se++){const A=R[se];Xn.isClockWise(A)&&(R[se]=A.reverse())}}const M=Xn.triangulateShape(y,R),U=y;for(let se=0,pe=R.length;se<pe;se++){const A=R[se];y=y.concat(A)}function V(se,pe,A){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(pe,A)}const N=y.length,B=M.length;function z(se,pe,A){let oe,ae,me;const de=se.x-pe.x,ve=se.y-pe.y,xe=A.x-se.x,I=A.y-se.y,P=de*de+ve*ve,q=de*I-ve*xe;if(Math.abs(q)>Number.EPSILON){const re=Math.sqrt(P),le=Math.sqrt(xe*xe+I*I),ie=pe.x-ve/re,De=pe.y+de/re,ye=A.x-I/le,Me=A.y+xe/le,Ve=((ye-ie)*I-(Me-De)*xe)/(de*I-ve*xe);oe=ie+de*Ve-se.x,ae=De+ve*Ve-se.y;const fe=oe*oe+ae*ae;if(fe<=2)return new ce(oe,ae);me=Math.sqrt(fe/2)}else{let re=!1;de>Number.EPSILON?xe>Number.EPSILON&&(re=!0):de<-Number.EPSILON?xe<-Number.EPSILON&&(re=!0):Math.sign(ve)===Math.sign(I)&&(re=!0),re?(oe=-ve,ae=de,me=Math.sqrt(P)):(oe=de,ae=ve,me=Math.sqrt(P/2))}return new ce(oe/me,ae/me)}const $=[];for(let se=0,pe=U.length,A=pe-1,oe=se+1;se<pe;se++,A++,oe++)A===pe&&(A=0),oe===pe&&(oe=0),$[se]=z(U[se],U[A],U[oe]);const F=[];let ee,H=$.concat();for(let se=0,pe=R.length;se<pe;se++){const A=R[se];ee=[];for(let oe=0,ae=A.length,me=ae-1,de=oe+1;oe<ae;oe++,me++,de++)me===ae&&(me=0),de===ae&&(de=0),ee[oe]=z(A[oe],A[me],A[de]);F.push(ee),H=H.concat(ee)}for(let se=0;se<m;se++){const pe=se/m,A=p*Math.cos(pe*Math.PI/2),oe=u*Math.sin(pe*Math.PI/2)+v;for(let ae=0,me=U.length;ae<me;ae++){const de=V(U[ae],$[ae],oe);te(de.x,de.y,-A)}for(let ae=0,me=R.length;ae<me;ae++){const de=R[ae];ee=F[ae];for(let ve=0,xe=de.length;ve<xe;ve++){const I=V(de[ve],ee[ve],oe);te(I.x,I.y,-A)}}}const K=u+v;for(let se=0;se<N;se++){const pe=f?V(y[se],H[se],K):y[se];_?(T.copy(D.normals[0]).multiplyScalar(pe.x),E.copy(D.binormals[0]).multiplyScalar(pe.y),w.copy(x[0]).add(T).add(E),te(w.x,w.y,w.z)):te(pe.x,pe.y,0)}for(let se=1;se<=h;se++)for(let pe=0;pe<N;pe++){const A=f?V(y[pe],H[pe],K):y[pe];_?(T.copy(D.normals[se]).multiplyScalar(A.x),E.copy(D.binormals[se]).multiplyScalar(A.y),w.copy(x[se]).add(T).add(E),te(w.x,w.y,w.z)):te(A.x,A.y,d/h*se)}for(let se=m-1;se>=0;se--){const pe=se/m,A=p*Math.cos(pe*Math.PI/2),oe=u*Math.sin(pe*Math.PI/2)+v;for(let ae=0,me=U.length;ae<me;ae++){const de=V(U[ae],$[ae],oe);te(de.x,de.y,d+A)}for(let ae=0,me=R.length;ae<me;ae++){const de=R[ae];ee=F[ae];for(let ve=0,xe=de.length;ve<xe;ve++){const I=V(de[ve],ee[ve],oe);_?te(I.x,I.y+x[h-1].y,x[h-1].x+A):te(I.x,I.y,d+A)}}}G(),Z();function G(){const se=s.length/3;if(f){let pe=0,A=N*pe;for(let oe=0;oe<B;oe++){const ae=M[oe];ge(ae[2]+A,ae[1]+A,ae[0]+A)}pe=h+m*2,A=N*pe;for(let oe=0;oe<B;oe++){const ae=M[oe];ge(ae[0]+A,ae[1]+A,ae[2]+A)}}else{for(let pe=0;pe<B;pe++){const A=M[pe];ge(A[2],A[1],A[0])}for(let pe=0;pe<B;pe++){const A=M[pe];ge(A[0]+N*h,A[1]+N*h,A[2]+N*h)}}n.addGroup(se,s.length/3-se,0)}function Z(){const se=s.length/3;let pe=0;he(U,pe),pe+=U.length;for(let A=0,oe=R.length;A<oe;A++){const ae=R[A];he(ae,pe),pe+=ae.length}n.addGroup(se,s.length/3-se,1)}function he(se,pe){let A=se.length;for(;--A>=0;){const oe=A;let ae=A-1;ae<0&&(ae=se.length-1);for(let me=0,de=h+m*2;me<de;me++){const ve=N*me,xe=N*(me+1),I=pe+oe+ve,P=pe+ae+ve,q=pe+ae+xe,re=pe+oe+xe;Se(I,P,q,re)}}}function te(se,pe,A){l.push(se),l.push(pe),l.push(A)}function ge(se,pe,A){be(se),be(pe),be(A);const oe=s.length/3,ae=S.generateTopUV(n,s,oe-3,oe-2,oe-1);ke(ae[0]),ke(ae[1]),ke(ae[2])}function Se(se,pe,A,oe){be(se),be(pe),be(oe),be(pe),be(A),be(oe);const ae=s.length/3,me=S.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);ke(me[0]),ke(me[1]),ke(me[3]),ke(me[1]),ke(me[2]),ke(me[3])}function be(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function ke(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return e1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cr[s.type]().fromJSON(s)),new $n(n,e.options)}}const Qg={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],u=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(f,1-u),new ce(v,1-g)]:[new ce(o,1-l),new ce(h,1-d),new ce(p,1-u),new ce(m,1-g)]}};function e1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class As extends zo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new As(e.radius,e.detail)}}class Bo extends At{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,p=new k,u=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),u.x=(p.x/t+1)/2,u.y=(p.y/t+1)/2,h.push(u.x,u.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const S=g+m,x=S,_=S+n+1,D=S+n+2,E=S+1;o.push(x,_,E),o.push(_,D,E)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ui extends At{constructor(e=new Yt([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){const d=s.length/3,f=h.extractPoints(t);let p=f.shape;const u=f.holes;Xn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=u.length;m<g;m++){const S=u[m];Xn.isClockWise(S)===!0&&(u[m]=S.reverse())}const v=Xn.triangulateShape(p,u);for(let m=0,g=u.length;m<g;m++){const S=u[m];p=p.concat(S)}for(let m=0,g=p.length;m<g;m++){const S=p[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,g=v.length;m<g;m++){const S=v[m],x=S[0]+d,_=S[1]+d,D=S[2]+d;n.push(x,_,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return t1(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new ui(n,e.curveSegments)}}function t1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ci extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new k,f=new k,p=[],u=[],v=[],m=[];for(let g=0;g<=n;g++){const S=[],x=g/n;let _=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){const E=D/t;d.x=-e*Math.cos(s+E*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+x*o),u.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(E+_,1-x),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const x=h[g][S+1],_=h[g][S],D=h[g+1][S],E=h[g+1][S+1];(g!==0||a>0)&&p.push(x,_,E),(g!==n-1||l<Math.PI)&&p.push(_,D,E)}this.setIndex(p),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Is extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new k,d=new k,f=new k;for(let p=0;p<=n;p++)for(let u=0;u<=s;u++){const v=u/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(u/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let u=1;u<=s;u++){const v=(s+1)*p+u-1,m=(s+1)*(p-1)+u-1,g=(s+1)*(p-1)+u,S=(s+1)*p+u;a.push(v,m,S),a.push(m,g,S)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ho extends At{constructor(e=new Ch(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new k,l=new k,c=new ce;let h=new k;const d=[],f=[],p=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),S(),g()}function m(x){h=e.getPointAt(x/t,h);const _=a.normals[x],D=a.binormals[x];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,w=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+w*D.x,l.y=b*_.y+w*D.y,l.z=b*_.z+w*D.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){const D=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),T=(s+1)*x+_,w=(s+1)*(x-1)+_;u.push(D,E,w),u.push(E,T,w)}}function S(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ho(new Cr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class n1 extends Rt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class gt extends es{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ga extends gt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class i1 extends es{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}const gc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class s1{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],u=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null}}}const r1=new s1;class Vo{constructor(e){this.manager=e!==void 0?e:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";class a1 extends Vo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=gc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Ps("img");function l(){h(),gc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class o1 extends Vo{constructor(e){super(e)}load(e,t,n,s){const r=new Et,a=new a1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Wo extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class l1 extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const va=new nt,vc=new k,_c=new k;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),_c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_c),t.updateMatrixWorld(),va.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xc=new nt,ps=new k,_a=new k;class c1 extends Nh{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),_a.copy(n.position),_a.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_a),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc)}}class Ji extends Wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new c1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class h1 extends Nh{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class u1 extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new h1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ih{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=yc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function yc(){return performance.now()}const Go="\\[\\]\\.:\\/",d1=new RegExp("["+Go+"]","g"),jo="[^"+Go+"]",f1="[^"+Go.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",jo),m1=/(WCOD+)?/.source.replace("WCOD",f1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),_1=new RegExp("^"+p1+m1+g1+v1+"$"),x1=["material","materials","bones","map"];class y1{constructor(e,t,n){const s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(e){const t=_1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);x1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=y1;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class bc{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(_t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class b1 extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_o);const Sc={type:"change"},Xo={type:"start"},Uh={type:"end"},fr=new uh,wc=new Vn,S1=Math.cos(70*mi.DEG2RAD),xt=new k,Ft=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xa=1e-6;class w1 extends b1{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Yn,this._lastTargetPosition=new k,this._quat=new Yn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bc,this._sphericalDelta=new bc,this._scale=1,this._panOffset=new k,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new k,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E1.bind(this),this._onPointerDown=M1.bind(this),this._onPointerUp=T1.bind(this),this._onContextMenu=N1.bind(this),this._onMouseWheel=R1.bind(this),this._onKeyDown=P1.bind(this),this._onTouchStart=D1.bind(this),this._onTouchMove=L1.bind(this),this._onMouseDown=A1.bind(this),this._onMouseMove=C1.bind(this),this._interceptControlDown=I1.bind(this),this._interceptControlUp=U1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sc),this.update(),this.state=lt.NONE}update(e=null){const t=this.object.position;xt.copy(t).sub(this.target),xt.applyQuaternion(this._quat),this._spherical.setFromVector3(xt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ft:n>Math.PI&&(n-=Ft),s<-Math.PI?s+=Ft:s>Math.PI&&(s-=Ft),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xt.setFromSpherical(this._spherical),xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=xt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fr.origin.copy(this.object.position),fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fr.direction))<S1?this.object.lookAt(this.target):(wc.setFromNormalAndCoplanarPoint(this.object.up,this.target),fr.intersectPlane(wc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xa||this._lastTargetPosition.distanceToSquared(this.target)>xa?(this.dispatchEvent(Sc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ft/60*this.autoRotateSpeed*e:Ft/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xt.setFromMatrixColumn(t,0),xt.multiplyScalar(-e),this._panOffset.add(xt)}_panUp(e,t){this.screenSpacePanning===!0?xt.setFromMatrixColumn(t,1):(xt.setFromMatrixColumn(t,0),xt.crossVectors(this.object.up,xt)),xt.multiplyScalar(e),this._panOffset.add(xt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;xt.copy(s).sub(this.target);let r=xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function M1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function E1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function T1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uh),this.state=lt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function A1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=lt.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Xo)}function C1(i){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function R1(i){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(i.preventDefault(),this.dispatchEvent(Xo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Uh))}function P1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function D1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=lt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=lt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Xo)}function L1(i){switch(this._trackPointer(i),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=lt.NONE}}function N1(i){this.enabled!==!1&&i.preventDefault()}function I1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Us extends Fe{constructor(){const e=Us.SkyShader,t=new Rt({name:e.name,uniforms:An.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Nt,depthWrite:!1});super(new Gt(1,1,1),t),this.isSky=!0}}Us.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new k},up:{value:new k(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class O1 extends uo{constructor(){super();const e=new Gt;e.deleteAttribute("uv");const t=new gt({side:Nt}),n=new gt,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Fe(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Fe(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Fe(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Fe(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Fe(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Fe(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new Fe(e,ki(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new Fe(e,ki(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const u=new Fe(e,ki(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const v=new Fe(e,ki(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Fe(e,ki(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new Fe(e,ki(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ki(i){const e=new ts;return e.color.setScalar(i),e}const Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const k1=new Po(-1,1,1,-1,0,1);class F1 extends At{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}}const z1=new F1;class $o{constructor(e){this._mesh=new Fe(z1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class B1 extends ss{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=An.clone(e.uniforms),this.material=new Rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $o(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mc extends ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class H1 extends ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class V1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new B1(Er),this.copyPass.material.blending=Ct,this.clock=new Ih}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mc!==void 0&&(a instanceof Mc?n=!0:a instanceof H1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class W1 extends ss{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const pr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new nt},cameraProjectionMatrixInverse:{value:new nt},cameraWorldMatrix:{value:new nt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},mr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ya={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function G1(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=j1(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],l=2*Math.PI*o/n,c=new k(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Io(s,e,e);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}function j1(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const gr={defines:{SAMPLES:16,SAMPLE_VECTORS:Oh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraProjectionMatrixInverse:{value:new nt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Oh(i,e,t){const n=X1(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function X1(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new k(Math.cos(r),Math.sin(r),a))}return n}class $1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,d=(l+c)*h,f=l-d,p=c-d,u=e-f,v=t-p;let m,g;u>v?(m=1,g=0):(m=0,g=1);const S=u-m+h,x=v-g+h,_=u-1+2*h,D=v-1+2*h,E=l&255,T=c&255,w=this.perm[E+this.perm[T]]%12,b=this.perm[E+m+this.perm[T+g]]%12,y=this.perm[E+1+this.perm[T+1]]%12;let R=.5-u*u-v*v;R<0?n=0:(R*=R,n=R*R*this.dot(this.grad3[w],u,v));let O=.5-S*S-x*x;O<0?s=0:(O*=O,s=O*O*this.dot(this.grad3[b],S,x));let M=.5-_*_-D*D;return M<0?r=0:(M*=M,r=M*M*this.dot(this.grad3[y],_,D)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),d=Math.floor(t+c),f=Math.floor(n+c),p=1/6,u=(h+d+f)*p,v=h-u,m=d-u,g=f-u,S=e-v,x=t-m,_=n-g;let D,E,T,w,b,y;S>=x?x>=_?(D=1,E=0,T=0,w=1,b=1,y=0):S>=_?(D=1,E=0,T=0,w=1,b=0,y=1):(D=0,E=0,T=1,w=1,b=0,y=1):x<_?(D=0,E=0,T=1,w=0,b=1,y=1):S<_?(D=0,E=1,T=0,w=0,b=1,y=1):(D=0,E=1,T=0,w=1,b=1,y=0);const R=S-D+p,O=x-E+p,M=_-T+p,U=S-w+2*p,V=x-b+2*p,N=_-y+2*p,B=S-1+3*p,z=x-1+3*p,$=_-1+3*p,F=h&255,ee=d&255,H=f&255,K=this.perm[F+this.perm[ee+this.perm[H]]]%12,G=this.perm[F+D+this.perm[ee+E+this.perm[H+T]]]%12,Z=this.perm[F+w+this.perm[ee+b+this.perm[H+y]]]%12,he=this.perm[F+1+this.perm[ee+1+this.perm[H+1]]]%12;let te=.6-S*S-x*x-_*_;te<0?s=0:(te*=te,s=te*te*this.dot3(this.grad3[K],S,x,_));let ge=.6-R*R-O*O-M*M;ge<0?r=0:(ge*=ge,r=ge*ge*this.dot3(this.grad3[G],R,O,M));let Se=.6-U*U-V*V-N*N;Se<0?a=0:(Se*=Se,a=Se*Se*this.dot3(this.grad3[Z],U,V,N));let be=.6-B*B-z*z-$*$;return be<0?o=0:(be*=be,o=be*be*this.dot3(this.grad3[he],B,z,$)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,f,p,u;const v=(e+t+n+s)*l,m=Math.floor(e+v),g=Math.floor(t+v),S=Math.floor(n+v),x=Math.floor(s+v),_=(m+g+S+x)*c,D=m-_,E=g-_,T=S-_,w=x-_,b=e-D,y=t-E,R=n-T,O=s-w,M=b>y?32:0,U=b>R?16:0,V=y>R?8:0,N=b>O?4:0,B=y>O?2:0,z=R>O?1:0,$=M+U+V+N+B+z,F=a[$][0]>=3?1:0,ee=a[$][1]>=3?1:0,H=a[$][2]>=3?1:0,K=a[$][3]>=3?1:0,G=a[$][0]>=2?1:0,Z=a[$][1]>=2?1:0,he=a[$][2]>=2?1:0,te=a[$][3]>=2?1:0,ge=a[$][0]>=1?1:0,Se=a[$][1]>=1?1:0,be=a[$][2]>=1?1:0,ke=a[$][3]>=1?1:0,se=b-F+c,pe=y-ee+c,A=R-H+c,oe=O-K+c,ae=b-G+2*c,me=y-Z+2*c,de=R-he+2*c,ve=O-te+2*c,xe=b-ge+3*c,I=y-Se+3*c,P=R-be+3*c,q=O-ke+3*c,re=b-1+4*c,le=y-1+4*c,ie=R-1+4*c,De=O-1+4*c,ye=m&255,Me=g&255,Ve=S&255,fe=x&255,Re=o[ye+o[Me+o[Ve+o[fe]]]]%32,ze=o[ye+F+o[Me+ee+o[Ve+H+o[fe+K]]]]%32,He=o[ye+G+o[Me+Z+o[Ve+he+o[fe+te]]]]%32,Le=o[ye+ge+o[Me+Se+o[Ve+be+o[fe+ke]]]]%32,Je=o[ye+1+o[Me+1+o[Ve+1+o[fe+1]]]]%32;let We=.6-b*b-y*y-R*R-O*O;We<0?h=0:(We*=We,h=We*We*this.dot4(r[Re],b,y,R,O));let et=.6-se*se-pe*pe-A*A-oe*oe;et<0?d=0:(et*=et,d=et*et*this.dot4(r[ze],se,pe,A,oe));let W=.6-ae*ae-me*me-de*de-ve*ve;W<0?f=0:(W*=W,f=W*W*this.dot4(r[He],ae,me,de,ve));let we=.6-xe*xe-I*I-P*P-q*q;we<0?p=0:(we*=we,p=we*we*this.dot4(r[Le],xe,I,P,q));let ne=.6-re*re-le*le-ie*ie-De*De;return ne<0?u=0:(ne*=ne,u=ne*ne*this.dot4(r[Je],re,le,ie,De)),27*(h+d+f+p+u)}}class hn extends ss{constructor(e,t,n,s,r,a,o){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=G1(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new on(this.width,this.height,{type:Dn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Rt({defines:Object.assign({},pr.defines),uniforms:An.clone(pr.uniforms),vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,blending:Ct,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new i1,this.normalMaterial.blending=Ct,this.pdMaterial=new Rt({defines:Object.assign({},gr.defines),uniforms:An.clone(gr.uniforms),vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Rt({defines:Object.assign({},mr.defines),uniforms:An.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,blending:Ct}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Rt({uniforms:An.clone(Er.uniforms),vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ta,blendDst:ys,blendEquation:sn,blendSrcAlpha:Ea,blendDstAlpha:ys,blendEquationAlpha:sn}),this.blendMaterial=new Rt({uniforms:An.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Gc,blendSrc:Ta,blendDst:ys,blendEquation:sn,blendSrcAlpha:Ea,blendDstAlpha:ys,blendEquationAlpha:sn}),this.fsQuad=new $o(null),this.originalClearColor=new je,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Lo,this.depthTexture.format=pi,this.depthTexture.type=fi,this.normalRenderTarget=new on(this.width,this.height,{minFilter:Ot,magFilter:Ot,type:Dn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Oh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case hn.OUTPUT.Off:break;case hn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ct,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ct,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ct,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case hn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ct,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ct,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){const t=new $1,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Io(s,e,e,Zt,vn);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}}hn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const q1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Y1 extends ss{constructor(){super();const e=q1;this.uniforms=An.clone(e.uniforms),this.material=new n1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $o(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Tr=(i,e)=>{var t;return((t=i.levels.find(n=>n.id===e))==null?void 0:t.elevation)??0},Z1=(i,e)=>Math.hypot(e[0]-i[0],e[1]-i[1]);function qo(i){let e=0;for(let t=0;t<i.length;t++){const[n,s]=i[t],[r,a]=i[(t+1)%i.length];e+=n*a-r*s}return Math.abs(e)/2}function ks(i){const e=i.map(n=>n[0]),t=i.map(n=>n[1]);return[Math.min(...e),Math.min(...t),Math.max(...e),Math.max(...t)]}function kh(i){const[e,t,n,s]=ks(i),r=[(e+n)/2,(t+s)/2];if(Ec(r,i))return r;let a=r,o=-1;for(let l=1;l<20;l++)for(let c=1;c<20;c++){const h=[e+(n-e)*l/20,t+(s-t)*c/20];if(!Ec(h,i))continue;const d=Math.min(...i.map((f,p)=>K1(h,f,i[(p+1)%i.length])));d>o&&(o=d,a=h)}return a}function Ec(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){const[r,a]=e[n],[o,l]=e[s];a>i[1]!=l>i[1]&&i[0]<(o-r)*(i[1]-a)/(l-a)+r&&(t=!t)}return t}function K1(i,e,t){const n=t[0]-e[0],s=t[1]-e[1],r=n*n+s*s||1e-9,a=Math.max(0,Math.min(1,((i[0]-e[0])*n+(i[1]-e[1])*s)/r));return Math.hypot(i[0]-(e[0]+a*n),i[1]-(e[1]+a*s))}const Yo=i=>`${Math.round(i)} m²`;function Fh(i){const[e,t,n,s]=ks(i.poly),r=n-e,a=s-t;return`${+r.toFixed(1)} × ${+a.toFixed(1)} m`}function J1(){let i=9743;const e=()=>(i=i*1664525+1013904223>>>0,i/4294967296);function t(p,u=512){const v=document.createElement("canvas");v.width=v.height=u;const m=v.getContext("2d");if(p==="wood"){m.fillStyle="#ab8967",m.fillRect(0,0,u,u);for(let S=0;S<1800;S++){const x=e()*u,_=e()*.19;m.strokeStyle=`rgba(${e()>.45?"49,25,10":"237,212,177"},${_})`,m.lineWidth=.3+e()*1.8,m.beginPath();for(let D=0;D<=u;D+=8){const E=x+Math.sin(D*.014+x)*1.8+Math.sin(D*.046+x)*.7;D?m.lineTo(E,D):m.moveTo(E,D)}m.stroke()}}else if(p==="fabric"){m.fillStyle="#cccccc",m.fillRect(0,0,u,u);for(let S=0;S<u;S+=3)for(let x=0;x<u;x+=3){const _=150+e()*90;m.fillStyle=`rgb(${_},${_},${_})`,m.fillRect(x,S,2,1+e()*2)}}else if(p==="leather"){m.fillStyle="#d6d6d6",m.fillRect(0,0,u,u);for(let S=0;S<36e3;S++){const x=125+e()*100;m.fillStyle=`rgba(${x},${x},${x},.3)`,m.fillRect(e()*u,e()*u,1,1)}}else if(p==="stone"){m.fillStyle="#d9d4c9",m.fillRect(0,0,u,u);for(let S=0;S<38e3;S++){const x=160+e()*65;m.fillStyle=`rgba(${x},${x-5},${x-13},.28)`,m.fillRect(e()*u,e()*u,e()*2+.2,e()*2+.2)}}else if(p==="marble"){m.fillStyle="#efefeb",m.fillRect(0,0,u,u);for(let S=0;S<36;S++){m.strokeStyle=`rgba(60,61,57,${.018+e()*.08})`,m.lineWidth=e()*2+.15,m.beginPath();let x=e()*u;for(let _=-20;_<u+20;_+=6)x+=Math.sin(_*.025+S)*1.6+e()*2-1,m.lineTo(_,x+_*.11);m.stroke()}}const g=new Lr(v);return g.colorSpace=wt,g.wrapS=g.wrapT=gn,g.anisotropy=4,g}const n=t("wood"),s=t("stone"),r=t("fabric"),a=t("marble"),o=(p,u={})=>new gt({color:p,roughness:.65,...u}),l=p=>o(p,{map:n,bumpMap:n,bumpScale:.013,roughness:.42}),c=p=>o(p,{map:r,bumpMap:r,bumpScale:.009,roughness:.92}),h=t("leather"),d=p=>o(p,{bumpMap:h,bumpScale:.003,roughness:.46}),f={walnut:l("#8c6545"),darkWood:l("#523727"),oak:l("#c4a06d"),stone:o("#b9b09b",{map:s,bumpMap:s,bumpScale:.035}),plaster:o("#e4ded1",{map:s,bumpMap:s,bumpScale:.012}),white:o("#f2f0e9"),black:o("#171b1b",{roughness:.33}),brass:o("#b49855",{metalness:.82,roughness:.26}),chrome:o("#a7aeb0",{metalness:.93,roughness:.21}),green:o("#263e31",{roughness:.48}),greenWall:o("#465d42",{map:s,bumpMap:s,bumpScale:.015}),velvet:c("#38553e"),sage:c("#718367"),cream:c("#e6dfce"),ivoryLeather:d("#e2ded4"),blackLeather:d("#202222"),brownLeather:d("#754b32"),marble:o("#ffffff",{map:a,roughness:.21}),carpet:c("#485239"),carpetNeutral:c("#777771"),grout:o("#918875"),paper:o("#ddd5bb"),glass:new ga({color:"#dae7e0",metalness:.05,roughness:.06,transparent:!0,opacity:.23,depthWrite:!1,side:Mt}),water:new ga({color:"#468580",metalness:.36,roughness:.13,transparent:!0,opacity:.8,clearcoat:1}),leaf:o("#3b5730"),leafLight:o("#657f43"),soil:o("#292a1e"),terra:o("#a06e4b"),glow:o("#ffe3b1",{emissive:"#ffd19a",emissiveIntensity:2.4}),red:o("#753b32"),blue:o("#334c5f")};return f.stainedGlass=["#274f80","#366b4b","#973b30","#dab55c"].map(p=>new ga({color:p,emissive:p,emissiveIntensity:.18,transparent:!0,opacity:.82,roughness:.18,metalness:0,side:Mt})),f.bookColors=["#214c38","#566640","#7d5c35","#26384e","#743f34","#b69863","#c8bf9e","#483b2e"].map(p=>o(p,{roughness:.65})),f}var ms=new k;function $t(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ms.copy(e),ms[n]=0,ms.normalize();const c=.5*a/(a+o),h=1-ms.angleTo(i)/l;return Math.sign(ms[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Q1=class extends Gt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,u=new k,v=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:u.set(1,0,0),f[g+0]=$t(u,l,"z","y",r,n),f[g+1]=1-$t(u,l,"y","z",r,t);break;case 1:u.set(-1,0,0),f[g+0]=1-$t(u,l,"z","y",r,n),f[g+1]=1-$t(u,l,"y","z",r,t);break;case 2:u.set(0,1,0),f[g+0]=1-$t(u,l,"x","z",r,e),f[g+1]=$t(u,l,"z","x",r,n);break;case 3:u.set(0,-1,0),f[g+0]=1-$t(u,l,"x","z",r,e),f[g+1]=1-$t(u,l,"z","x",r,n);break;case 4:u.set(0,0,1),f[g+0]=1-$t(u,l,"x","y",r,e),f[g+1]=1-$t(u,l,"y","x",r,t);break;case 5:u.set(0,0,-1),f[g+0]=$t(u,l,"x","y",r,e),f[g+1]=1-$t(u,l,"y","x",r,t);break}}};function ev(i,e){const t=new Map,n=new Set,s=[],r=[],a=[],o=[];let l=0;function c(E,T){return t.has(E)||t.set(E,T()),t.get(E)}function h(E,T,w,b,y,R=i){const O=new Fe(E,T);return O.position.set(w,b,y),O.castShadow=!T.transparent,O.receiveShadow=!0,(R||i).add(O),O}function d(E,T,w,b,y,R,O,M=i,U=0){const V=U?`box:${b}:${y}:${R}:${U}`:"unitbox",N=c(V,()=>U?new Q1(b,y,R,2,Math.min(U,b/3,y/3,R/3)):new Gt(1,1,1)),B=h(N,O,E,T,w,M);return U||B.scale.set(b,y,R),B}function f(E,T,w,b,y,R,O=i,M=b,U=32){return h(c(`cyl:${b}:${M}:${y}:${U}`,()=>new pn(M,b,y,U)),R,E,T,w,O)}function p(E,T,w,b,y,R=i,O=1,M=1,U=1){const V=h(c("sphere",()=>new ci(1,16,12)),y,E,T,w,R);return V.scale.set(b*O,b*M,b*U),V}function u(E,T,w,b,y,R,O=i,M=Math.PI*2){return h(c(`torus:${b}:${y}:${M}`,()=>new Is(b,y,8,64,M)),R,E,T,w,O)}function v(E,T,w,b=i,y=!1){const R=new Mh(E.map(O=>new k(...O)),y);return h(new Ho(R,Math.max(12,E.length*3),T,6,y),w,0,0,0,b)}function m(E=0,T=0,w=0,b=0,y=i,R=!1){const O=new Wt;return O.position.set(E,T,w),O.rotation.y=b,(y||i).add(O),R&&n.add(O),O}function g(E,T,w,b,y=-1,R=3.3,O=null){s.push({x:E,z:T,w,d:b,yMin:y,yMax:R,condition:O})}function S(E,T=.35,w=.08,b="#d9c799",y=i,R=0,O=0,M=0){const U=document.createElement("canvas");U.width=512,U.height=128;const V=U.getContext("2d");V.fillStyle=b,V.font="500 36px Georgia",V.textAlign="center",V.textBaseline="middle",V.fillText(E,256,64,500);const N=new Lr(U);return N.colorSpace=wt,h(new ns(T,w),new ts({map:N,transparent:!0,depthWrite:!1,side:Mt}),R,O,M,y)}function x(E,T,w,b,y={}){const R={id:String(++l).padStart(2,"0"),room:E,title:T,description:w,position:b,...y};return a.push(R),R}function _(E,T,w,b,y,R){n.add(w);const O={id:E,title:T,target:w,prop:b,open:!1,closedValue:y,openValue:R};return r.push(O),o.push(M=>{const U=b[0]==="r"?w.rotation:w.position,V=b.at(-1);U[V]=mi.damp(U[V],O.open?R:y,7,M)}),O}function D(E){E.updateMatrixWorld(!0);const T=E.matrixWorld.clone().invert(),w=new Map,b=[];function y(R){if(!(R!==E&&n.has(R))){if(R.isMesh&&!R.material.transparent&&R.geometry.type!=="TubeGeometry"){const O=R.geometry.uuid+R.material.uuid;let M=w.get(O);M||(M={geo:R.geometry,mat:R.material,list:[]},w.set(O,M)),M.list.push(R),b.push(R)}for(const O of R.children)y(O)}}y(E);for(const R of w.values()){const O=new Mg(R.geo,R.mat,R.list.length);R.list.forEach((M,U)=>O.setMatrixAt(U,T.clone().multiply(M.matrixWorld))),O.castShadow=!0,O.receiveShadow=!0,E.add(O)}for(const R of b)R.removeFromParent()}return{box:d,cyl:f,ball:p,torus:u,tube:v,group:m,collider:g,textLabel:S,feature:x,toggle:_,batch:D,dynamic:n,colliders:s,features:a,interactions:r,animations:o,mesh:h}}function tv(i,e){const{box:t,cyl:n,ball:s,torus:r,tube:a,group:o,textLabel:l}=i;function c(x,_,D,E,T,w,b,y=!1){const R=o(x,_,D,0,b,!1);t(0,-T/2+.015,-w/2,E,.03,w,e.darkWood,R);for(const O of[-1,1])t(O*(E/2-.017),0,-w/2,.034,T,w,e.darkWood,R);t(0,0,-w+.017,E,T,.034,e.darkWood,R),t(0,0,.012,E+.015,T,.045,e.walnut,R,.009);for(const O of[-1,1]){t(O*(E/2-.022),-.01,-w*.51,.012,.023,w*.88,e.chrome,R);for(const M of[-.1,-w+.065])n(O*(E/2-.018),T*.26,M,.011,.004,e.oak,R,.011,8).rotation.z=Math.PI/2}t(0,.014,.049,.22,.018,.022,e.brass,R,.005);for(const O of[-1,1])t(O*.1,.004,.045,.014,.06,.017,e.brass,R);return y&&(R.position.z+=.4),R}function h(x,_,D,E,T,w=.35,b=1){let y=-T/2+.035,R=0;for(;y<T/2-.1;){const O=.045+(R*19+b*7)%7*.014,M=w*(.73+(R*7+b)%5*.055),U=.22+(R+b)%3*.025,V=o(_+y+O/2,D+M/2,E,0,x),N=e.bookColors[(R+b)%e.bookColors.length];t(0,0,-.01,O*.82,M*.95,U*.9,e.paper,V);for(const B of[-1,1])t(B*(O/2-.004),0,0,.008,M,U,N,V);t(0,0,U/2-.006,O,M,.018,N,V);for(const B of[-.35,.1,.36])t(0,M*B,-U*.47,O*.78,.0015,.0015,e.oak,V);t(0,0,U/2+.002,O,.006,.003,e.brass,V);for(const B of[-.31,.31])t(0,M*B,U/2+.003,O*.75,.007,.005,e.brass,V);R%7===0&&(l("ARCHIVE",.11,.028,"#cbb98e",V,0,0,U/2+.006).rotation.z=Math.PI/2),y+=O+.015,R++}}function d(x,_,D,E,T=0,w=1){const b=o(_,D,E,0,x);if(b.scale.setScalar(w),t(0,.045,0,.28,.09,.25,e.black,b,.012),T%3===0)n(0,.19,0,.12,.24,e.white,b,.08),s(0,.4,0,.095,e.white,b,.86,1.15,.9),s(0,.23,0,.15,e.white,b,1.4,.55,.7);else if(T%3===1){const y=r(0,.29,0,.17,.05,e.brass,b);y.rotation.y=.25,t(0,.1,0,.05,.12,.05,e.brass,b)}else{const y=[new ce(0,0),new ce(.12,.04),new ce(.14,.17),new ce(.06,.32),new ce(.07,.4)],R=new Fe(new Nr(y,24),e.terra);R.position.y=.1,b.add(R)}return b}function f(x,_,D,E,T=2.3,w=0,b=e.velvet){const y=o(_,D,E,w,x);for(const M of[-1,1])for(const U of[-1,1])n(M*(T/2-.19),.1,U*.31,.035,.2,e.walnut,y,.045,12);t(0,.27,0,T,.28,.9,b,y,.09),t(0,.67,.34,T,.75,.22,b,y,.11);for(const M of[-1,1])t(M*(T/2-.09),.52,0,.21,.65,1,b,y,.1);const R=Math.max(2,Math.floor(T/.65)),O=(T-.4)/R;for(let M=0;M<R;M++){const U=-T/2+.2+O*(M+.5);t(U,.48,-.03,O-.018,.18,.71,b,y,.075),t(U,.79,.18,O-.025,.46,.16,b,y,.06),a([[U-O/2+.08,.505,-.36],[U,.505,-.37],[U+O/2-.08,.505,-.36]],.0035,b,y);for(const V of[-.1,.1])s(U,.79+V,.093,.013,b,y,1,1,.3)}return y}function p(x,_,D,E=0,T=e.brownLeather){const w=o(_,0,D,E,x);t(0,.365,.02,.82,.075,.82,e.walnut,w,.05),t(0,.45,0,.74,.18,.8,T,w,.09);const b=t(0,.85,.355,.82,.82,.08,e.walnut,w,.075);b.rotation.x=-.17;const y=t(0,.85,.3,.75,.78,.18,T,w,.1);y.rotation.x=-.17;for(const R of[-.18,.18])for(const O of[.75,.99])s(R,O,.197,.016,T,w,1,1,.3);a([[-.31,.49,-.35],[0,.49,-.38],[.31,.49,-.35]],.004,T,w);for(const R of[-1,1])t(R*.44,.67,0,.1,.08,.7,e.walnut,w,.03),t(R*.37,.33,.1,.055,.65,.065,e.walnut,w);return n(0,.16,0,.3,.03,e.black,w),w}function u(x,_,D,E,T=1.5,w=.8,b=e.walnut){const y=o(_,0,E,0,x);t(0,D,0,T,.07,w,b,y,.025);for(const R of[-1,1])for(const O of[-1,1]){const M=t(R*(T/2-.12),D/2,O*(w/2-.12),.045,D,.045,e.walnut,y);M.rotation.z=R*.07}return y}function v(x,_,D,E=0){const T=o(_,0,D,E,x);n(0,.28,0,.045,.5,e.chrome,T);for(let b=0;b<5;b++){const y=b*Math.PI*2/5,R=t(Math.sin(y)*.18,.12,Math.cos(y)*.18,.04,.035,.4,e.black,T,.01);R.rotation.y=y;const O=n(Math.sin(y)*.36,.07,Math.cos(y)*.36,.055,.06,e.black,T);O.rotation.z=Math.PI/2}t(0,.52,0,.61,.13,.58,e.blackLeather,T,.09);const w=t(0,.96,.23,.58,.75,.1,e.blackLeather,T,.08);w.rotation.x=-.13,t(0,1.43,.28,.3,.15,.095,e.blackLeather,T,.05);for(const b of[-1,1])t(b*.34,.73,0,.07,.05,.35,e.black,T,.025),t(b*.32,.63,.08,.025,.24,.04,e.chrome,T);return T}function m(x,_,D,E,T=0){const w=o(_,D,E,T,x);t(0,.28,0,.78,.46,.045,e.black,w,.018),t(0,.29,.025,.73,.41,.007,e.blue,w),l("MATTHEW",.39,.07,"#b7cdc2",w,0,.29,.032),n(0,.035,0,.02,.09,e.chrome,w),t(0,-.035,.03,.22,.018,.18,e.chrome,w,.01),t(0,-.057,.3,.45,.022,.17,e.black,w,.015);for(let b=0;b<12;b++)for(let y=0;y<4;y++)t(-.2+b*.034,-.042,.235+y*.039,.025,.004,.026,e.chrome,w);return s(.32,-.05,.3,.06,e.black,w,.7,.35,1),w}function g(x,_,D,E,T="pendant"){const w=o(_,D,E,0,x);if(T==="turkish"){n(0,.04,0,.16,.07,e.brass,w),n(0,.23,0,.025,.35,e.brass,w),s(0,.52,0,.2,e.glow,w,1,1.2,1);for(let b=0;b<10;b++){const y=b*Math.PI/5;a([[Math.cos(y)*.04,.73,Math.sin(y)*.04],[Math.cos(y)*.2,.52,Math.sin(y)*.2],[Math.cos(y)*.05,.3,Math.sin(y)*.05]],.01,e.brass,w)}n(0,.77,0,.06,.07,e.brass,w,.025)}else n(0,-.24,0,.008,.48,e.black,w),n(0,-.55,0,.28,.22,e.brass,w,.07),n(0,-.665,0,.22,.02,e.glow,w);return w}function S(x,_,D,E,T=1){const w=o(_,D,E,0,x);n(0,.22,0,.23,.44,e.terra,w,.29),n(0,.45,0,.25,.025,e.soil,w);for(let b=0;b<11;b++){const y=b*2.399,R=.35+b%4*.12,O=s(Math.cos(y)*.22,.54+R*.45,Math.sin(y)*.22,.2,b%3?e.leaf:e.leafLight,w,.25,1.6,.75);O.rotation.z=Math.cos(y)*.7,O.rotation.x=Math.sin(y)*.7,a([[0,.45,0],[Math.cos(y)*.15,.55+R*.3,Math.sin(y)*.15]],.008,e.leaf,w)}return w.scale.setScalar(T),w}return{drawer:c,books:h,sculpture:d,sofa:f,lounge:p,table:u,officeChair:v,computer:m,lamp:g,plant:S}}function nv(i,e,t){const{box:n,cyl:s,torus:r,tube:a,group:o,collider:l,feature:c,toggle:h}=i,d=o(),f=o();i.dynamic.add(d),i.dynamic.add(f),d.name="Upstairs bedroom",f.name="Roofs";const p=3.65,u=3.92;function v(H,K,G,Z,he,te,ge=0,Se=.16){return n(H,ge-Se/2,K,G,Se,Z,he,te)}function m(H,K,G,Z,he=e.stone,te=p,ge=p/2,Se){const be=n(H,ge,K,G,te,Z,he,Se);return l(H,K,G,Z,ge-te/2,ge+te/2),be}function g(H,K,G,Z,he,te=0,ge=p-.2,Se=!0){n(H,te+ge/2,K,G,ge,Z,e.glass,he);const be=G>Z;for(const se of[.05,ge])n(H,te+se,K,G+.04,.075,Z+.04,e.black,he);const ke=Math.ceil(Math.max(G,Z)/2.3);for(let se=0;se<=ke;se++)n(H+(be?(se/ke-.5)*G:0),te+ge/2,K+(be?0:(se/ke-.5)*Z),.052,ge,.052,e.black,he);Se&&l(H,K,G,Z,te,te+ge)}v(0,0,100,100,e.leaf,null,-.84,.1),v(12.5,2,7,20,e.walnut),v(0,-11,32,6,e.stone);const S=new Yt;S.moveTo(-16,-8),S.lineTo(-9,-8),S.lineTo(-9,12),S.lineTo(-16,12),S.closePath();const x=new hi;x.moveTo(-14.75,3.2),x.lineTo(-14.75,8.5),x.lineTo(-10.25,8.5),x.lineTo(-10.25,3.2),x.closePath(),S.holes.push(x);const _=new Fe(new $n(S,{depth:.16,bevelEnabled:!1}),e.walnut);_.rotation.x=Math.PI/2,_.position.y=.01,i.mesh(_.geometry,e.walnut,0,.01,0).rotation.x=Math.PI/2,m(-16,2,.24,20,e.greenWall),m(16,2,.24,20,e.plaster),m(-14.86,12,2.28,.24,e.greenWall),m(-10.14,12,2.28,.24,e.greenWall),m(-12.5,12,2.44,.24,e.greenWall,.55,3.375),m(-12.5,12,2.44,.24,e.greenWall,.7,.35),m(12.5,12,7,.24,e.plaster),m(0,-14,32,.24,e.stone),m(-16,-11,.24,6,e.plaster),m(16,-11,.24,6,e.plaster),g(-9,2,.04,20),g(9,2,.04,20),g(-5.1,-8,7.8,.04),g(5.1,-8,7.8,.04),n(0,3.24,-8,2.4,.62,.13,e.walnut);for(const H of[-1.2,1.2])n(H,1.45,-8,.12,2.9,.15,e.walnut);const D=o(-1.12,0,-8,0,void 0,!0);n(1.1,1.965,0,2.2,1.83,.105,e.walnut,D,.012),n(1.1,.15,0,2.2,.3,.105,e.walnut,D),n(.17,.66,0,.34,.72,.105,e.walnut,D),n(1.67,.66,0,1.06,.72,.105,e.walnut,D);for(let H=0;H<7;H++){const K=n(.28+H*.27,1.96,.068,.025,1.85,.025,e.brass,D);K.rotation.z=H%2?.32:-.32}n(1.92,1.37,.13,.025,.78,.035,e.brass,D,.009);const E=o(.34,.3,0,0,D,!0);n(.4,.36,0,.8,.72,.11,e.darkWood,E,.012),n(.4,.58,.09,.28,.025,.03,e.brass,E),h("package-hatch","Package delivery hatch",E,"rx",0,Math.PI/2),c("mud","Geometric pivot door and package hatch","Angled brass lines and walnut panels bring the geometric door reference into the sole entrance. The inset lower hatch opens independently, allowing a small parcel to be passed through while the main door stays closed. A deep timber surround frames the entry.",[0,1.15,-7.84],{action:"package-hatch",view:[0,1.7,-6]}),D.position.x+=.3;for(const H of D.children)H.position.x-=.3;const T=h("entry","Entrance door",D,"ry",0,-Math.PI/2);l(0,-8,2.24,.12,0,3,()=>!T.open),c("mud","The sole house entrance","The courtyard leads to this timber door in the connecting wing. It opens directly into the combined mudroom and walk-in closet. The library and social wing have continuous courtyard glass, with no separate entrances.",[0,1.8,-7.92],{action:"entry",view:[0,1.7,-5.7]});for(const H of[-5,5])m(H,-12,.14,4,e.plaster);for(const[H,K]of[[-14.15,3.7],[-8,6],[8,6],[14.15,3.7]])Math.abs(H)<10||m(H,-10.2,K,.12,e.plaster);function w(H,K,G,Z,he,te,ge,Se=null,be=null){const ke=Se?Array.isArray(Se[0])?Se:[Se]:[],se=G/2,pe=A=>he+te*(1-Math.abs(A-H)/se);for(const A of[-1,1]){const oe=A<0?H-se:H,ae=A<0?H:H+se,me=[oe,ae,...ke.flatMap(ve=>[ve[0],ve[1]]).filter(ve=>ve>oe&&ve<ae)].sort((ve,xe)=>ve-xe),de=[K-Z/2,K+Z/2,...ke.flatMap(ve=>[ve[2],ve[3]]).filter(ve=>ve>K-Z/2&&ve<K+Z/2)].sort((ve,xe)=>ve-xe);for(let ve=0;ve<me.length-1;ve++)for(let xe=0;xe<de.length-1;xe++){const I=me[ve],P=me[ve+1],q=de[xe],re=de[xe+1];if(ke.some(ie=>(I+P)/2>ie[0]&&(I+P)/2<ie[1]&&(q+re)/2>ie[2]&&(q+re)/2<ie[3]))continue;const le=new Yt;if(le.moveTo(I,q),le.lineTo(P,q),le.lineTo(P,re),le.lineTo(I,re),le.closePath(),be&&be.x-be.r>I&&be.x+be.r<P){const ie=new hi;ie.absarc(be.x,be.z,be.r,0,Math.PI*2,!0),le.holes.push(ie)}for(const[ie,De,ye]of[[-.12,.18,e.walnut],[.08,.09,e.black]]){const Me=new $n(le,{depth:De,bevelEnabled:!1,curveSegments:64}),Ve=Me.attributes.position;for(let fe=0;fe<Ve.count;fe++){const Re=Ve.getX(fe),ze=Ve.getY(fe),He=Ve.getZ(fe);Ve.setXYZ(fe,Re,pe(Re)+ie+He,ze)}Me.computeVertexNormals(),i.mesh(Me,ye,0,0,0,ge)}}}for(const A of[-1,1]){if(Se&&A<0)continue;const oe=new Yt;oe.moveTo(-se,0),oe.lineTo(se,0),oe.lineTo(0,te),oe.closePath();const ae=i.mesh(new ui(oe),e.darkWood,H,he,K+A*(Z/2-.7),ge);ae.material.side=Mt}}for(const H of[-12.5,12.5]){w(H,2,8.8,21.8,3.72,.93,f,H<0?[-14.4,-11.6,-12,-5]:[[-20,20,-12,-7.92],[-20,9.2,-12,-6.25]]);for(let K=-7.8;K<13;K+=2.5)H<0&&K<-5?(n(-15.55,3.45,K,2.3,.22,.14,e.oak,f),n(-9.95,3.45,K,3.3,.22,.14,e.oak,f)):n(H,3.45,K,8.45,.22,.14,e.oak,f)}v(7,-11,18,6,e.walnut,d,u,.2),v(-7,-12.9,14,2.2,e.walnut,d,u,.2),v(-14,-12.9,4,2.2,e.walnut,d,u,.2),v(3.5,-7.2,11,1.6,e.walnut,d,u,.2),n(7,u+1.7,-14,18,3.4,.18,e.plaster,d),n(-9,u+1.3,-14,14,2.6,.18,e.plaster,d),n(16,u+1.7,-11,.18,3.4,6,e.plaster,d),n(-16,u+1.3,-12.9,.18,2.6,2.2,e.plaster,d),n(-2,u+1.55,-9.9,.14,3.1,3.8,e.walnut,d),g(.4,-8,4.8,.05,d,u,3.25,!0),g(6.6,-8,4.8,.05,d,u,3.25,!0),g(12.5,-8,7,.05,d,u,3.25,!0);const b=o(2.8,u,-8,-Math.PI/2,d);n(.7,1.58,0,1.4,3.16,.035,e.glass,b);for(const H of[0,1.4])n(H,1.6,0,.05,3.2,.055,e.black,b);g(-7,-11.8,10,.05,d,u,2.5,!0),g(-15,-11.8,2,.05,d,u,2.5,!0);for(let H=-2;H<=9;H+=1.1)n(H,u+.52,-6.4,.035,1.04,.035,e.black,d);n(3.5,u+1.05,-6.4,11,.045,.055,e.walnut,d),n(3.5,u+.48,-6.4,11,.92,.025,e.glass,d),w(7,-11,19.8,8,7.35,.72,f,null,{x:5,z:-11.5,r:1.05}),w(-9,-12.9,15.7,3.4,6.58,.42,f),w(-6,-9.65,7.5,3.4,3.76,.55,f),w(-13,-8.05,2.8,6.3,6.58,.2,f);for(const H of[-14.4,-11.6])n(H,5.5,-8.05,.04,2.15,6.1,e.glass,f),n(H,6.55,-8.05,.075,.08,6.3,e.black,f);const y=o(5,7.925,-11.5,0,f,!0);y.rotation.z=Math.atan(.72/9.9);const R=r(0,0,0,1.08,.055,e.black,y);R.rotation.x=Math.PI/2,s(0,.035,0,1.04,.025,e.glass,y,1.04,96);const O=o(0,-.06,0,0,y,!0);s(0,0,0,1.045,.018,e.cream,O,1.045,96);const M=h("skylight","Circular skylight cover",O,"pz",0,2.25),U=new Ji("#e6efff",0,6,2);U.position.set(5,7.4,-11.5),y.parent.add(U),i.dynamic.add(U),i.animations.push(H=>U.intensity=mi.damp(U.intensity,M.open?20:0,5,H)),c("bedroom","Circular skylight with light-blocking cover","One circular skylight is centered directly over the bed. Its glazed opening passes through the roof, while an opaque cover slides into a concealed pocket to admit daylight or closes across the opening for darkness. Try the cover to see the opening and light change.",[5,7.45,-11.5],{action:"skylight",view:[5,5.6,-9.1]});for(let H=0;H<22;H++){const K=(H+1)*u/22;n(-13,K-.075,-5.4-H*.29,2,.15,.29,e.walnut),n(-13,K+.006,-5.4-H*.29,1.96,.008,.26,H%2?e.stone:e.oak)}for(const H of[-14.07,-11.93]){a([[H,.98,-5.2],[H,u+1,-11.65]],.027,e.brass);for(let K=0;K<11;K++)n(H,1.1+K*.174,-5.5-K*.58,.025,1.15,.025,e.black)}m(-5.6,10.9,6.8,.32,e.stone,2.2,1.1),m(5.6,10.9,6.8,.32,e.stone,2.2,1.1);const V=o(-2.2,0,10.9,0,void 0,!0),N=o(2.2,0,10.9,0,void 0,!0);for(const[H,K]of[[V,1],[N,-1]]){for(let G=0;G<17;G++)n(K*(.06+G*.13),1.1,0,.065,2.2,.12,e.walnut,H,.015);for(const G of[.17,2.05])n(K*1.1,G,0,2.2,.07,.14,e.black,H)}const B=h("gate","Courtyard gate",V,"ry",0,-Math.PI/2);i.animations.push(H=>N.rotation.y=mi.damp(N.rotation.y,B.open?Math.PI/2:0,7,H)),l(0,10.9,4.4,.3,0,2.3,()=>!B.open),c("courtyard","Gated arrival","A pair of timber gates closes the open end of the C. From here, walk around the central labyrinth to the front door in the connecting wing.",[0,1.25,10.9],{action:"gate",view:[0,1.7,15.5]});for(let H=0;H<8;H++)v(0,12.3+H*1.22,3.7,.98,e.stone,void 0,-Math.max(0,H-1)*.12,.18);const z=[];for(const H of[-1,1]){const K=new Yt;K.moveTo(H*8.94,-5.6),K.lineTo(H*8.94,10.2),K.bezierCurveTo(H*7.6,10.4,H*6.6,9.5,H*6.8,7.8),K.bezierCurveTo(H*7.25,5.9,H*6,4.6,H*6.7,2.6),K.bezierCurveTo(H*7.3,.6,H*6.5,-.8,H*6.9,-2.5),K.bezierCurveTo(H*7.1,-4.3,H*7.8,-5.6,H*8.94,-5.6),K.closePath();const G=i.mesh(new ui(K,48),e.water,0,-.055,0);G.rotation.x=Math.PI/2,G.material.side=Mt,z.push(K),a(K.getPoints(100).map(he=>[he.x,.02,he.y]),.1,e.stone);const Z=i.mesh(new ui(K,48),e.black,0,-.27,0);Z.rotation.x=Math.PI/2;for(const he of[-2.5,7.9]){n(H*8.93,1.45,he,.14,2.9,1.18,e.stone),n(H*8.64,1.92,he,.6,.09,1.04,e.black),n(H*8.4,.92,he,.021,1.83,.98,e.water);for(let te=0;te<28;te++){const ge=n(H*(8.39+te%3*.008),.1+te%7*.25,he-.43+te%8*.12,.008,.13,.025,e.glow);i.dynamic.add(ge),i.animations.push((Se,be)=>ge.position.y=1.83-(be*.0014+te*.12)%1.7)}for(let te=0;te<4;te++){const ge=new ts({color:"#d2e9d9",transparent:!0,opacity:.26,depthWrite:!1}),Se=r(H*8.25,-.03,he,.2+te*.16,.006,ge);Se.rotation.x=Math.PI/2,i.dynamic.add(Se),i.animations.push((be,ke)=>{const se=(ke*3e-4+te*.25)%1;Se.scale.setScalar(.65+se*.8),ge.opacity=(1-se)*.28})}}}const $=new Yt;$.moveTo(-9,-8),$.lineTo(9,-8),$.lineTo(9,12),$.lineTo(-9,12),$.closePath();for(const H of z){const K=new hi(H.getPoints(100));$.holes.push(K)}const F=i.mesh(new $n($,{depth:.14,bevelEnabled:!1}),e.stone,0,0,0);F.rotation.x=Math.PI/2,c("courtyard","Glass-edge water gardens","Two shallow water gardens run flush against the courtyard glass. Their house-facing edges are straight; the garden edges curve into small organic bays. Water spills from stone piers into the pools, so the view from inside is water immediately beyond the glass.",[7.65,.5,4.5],{view:[5.5,1.7,4.5]});const ee=o(0,0,2.5);for(let H=0;H<6;H++){const K=[],G=H%2===0?.23:Math.PI+.23,Z=1+H*.58;for(let he=0;he<=100;he++){const te=G+he/100*(Math.PI*2-.46);K.push([Math.cos(te)*Z,.022,Math.sin(te)*Z])}if(a(K,.043,e.darkWood,ee),H<5){const he=G+Math.PI*2-.46;a([[Math.cos(he)*Z,.022,Math.sin(he)*Z],[Math.cos(he)*(Z+.58),.022,Math.sin(he)*(Z+.58)]],.043,e.darkWood,ee)}}s(0,.02,2.5,.45,.025,e.stone),c("courtyard","Central walking labyrinth","The labyrinth is a quiet walking pattern set into the courtyard paving. Low, contrasting stone lines preserve the view across the garden and make the path legible from the upstairs bedroom.",[0,.2,2.5],{view:[0,6,9]});for(const H of[-5.5,5.5])for(const K of[-5.5,9.5])t.plant(void 0,H,0,K,1.2);for(const H of[-17.4,17.4])for(let K=-12;K<14;K+=2.4)t.plant(void 0,H,-.5,K,1.6);return c("courtyard","Herb and flower planting","Planted pockets soften the stone courtyard. The design record reserves lavender, thyme, chamomile, yarrow, roses and a vegetable garden, with fruit trees beyond the house. Exact planting remains a later site-specific choice.",[-5.5,.75,9.5],{view:[-3,1.7,10]}),{upper:d,roofs:f,LEVEL:u,H:p,pools:z,entryState:T,gateState:B,gateRight:N,wall:m,slab:v,glazing:g,gable:w}}function iv(i,e,t,n){const{box:s,cyl:r,ball:a,torus:o,tube:l,group:c,feature:h,toggle:d,textLabel:f,collider:p}=i;function u(N,B){const z=B===6?0:B===9?1:2,$=["1984","Percy Jackson","Hugo Cabret"],F=c(0,1.38,.15,0,N);s(0,.38,-.2,.49,.82,.055,e.darkWood,F);for(const K of[-.255,.255])s(K,.4,0,.025,.85,.46,e.walnut,F);s(0,0,0,.53,.03,.46,e.walnut,F),s(0,.82,0,.53,.03,.46,e.walnut,F),s(0,.795,0,.43,.012,.24,e.glow,F);const ee=new Ji("#ffbf62",.65,1.5,2);ee.position.set(0,.66,.17),F.add(ee);const H=[];for(let K=0;K<=24;K++){const G=K*Math.PI/24;H.push([Math.cos(G)*.23,.58+Math.sin(G)*.2,.21])}if(l(H,.025,e.walnut,F),z===0){for(const K of[-1,1])for(let G=0;G<9;G++)for(let Z=0;Z<4;Z++)s(K*.21,.047+G*.066,-.13+Z*.084+G%2*.015,.045,.059,.077,G%3?e.terra:e.darkWood,F);for(let K=0;K<5;K++)s(0,.025,-.15+K*.078,.35,.007,.07,K%2?e.stone:e.darkWood,F);s(0,.48,-.145,.22,.2,.028,e.black,F),f("BIG BROTHER",.2,.045,"#f2dfba",F,0,.54,-.125),f("IS WATCHING",.2,.04,"#f2dfba",F,0,.48,-.123),f("2 + 2 = 5",.17,.035,"#bd4f38",F,0,.37,-.125),s(0,.18,.015,.2,.018,.17,e.walnut,F);for(const K of[-.08,.08])s(K,.1,.015,.012,.15,.012,e.walnut,F);s(0,.195,.02,.095,.004,.065,e.paper,F),s(0,.095,.14,.09,.012,.08,e.green,F),s(0,.14,.175,.09,.1,.012,e.walnut,F)}if(z===1){for(const G of[-.17,.17])r(G,.28,-.04,.025,.45,e.white,F),s(G,.52,-.04,.09,.025,.1,e.white,F);const K=i.mesh(new Ki(.28,.14,3),e.white,0,.61,-.04,F);K.rotation.y=Math.PI/2,s(0,.024,.09,.41,.013,.16,e.water,F),l([[0,.07,.02],[0,.37,.02]],.009,e.brass,F);for(const G of[-.055,.055])l([[0,.26,.02],[G,.29,.02],[G,.37,.02]],.007,e.brass,F)}if(z===2){o(0,.52,-.07,.16,.021,e.brass,F);for(let K=0;K<12;K++){const G=K*Math.PI/6;a(Math.cos(G)*.16,.52+Math.sin(G)*.16,-.06,.008,e.black,F)}l([[0,.52,-.045],[.09,.61,-.045]],.006,e.black,F),l([[0,.52,-.043],[0,.63,-.043]],.006,e.black,F);for(const K of[-.12,.12])o(K,.21,-.01,.068,.014,e.brass,F);a(0,.21,.12,.045,e.chrome,F),r(0,.12,.12,.032,.1,e.chrome,F)}return f($[z],.45,.065,"#f5d997",F,0,-.065,.22),$[z]}const v=c();v.name="Library and office";function m(N,B,z,$,F=1,ee=!1){const H=c(N,0,B,$,v);s(0,1.77,-.2,z,3.54,.12,e.green,H),s(0,.11,.08,z,.18,.65,e.darkWood,H);for(const Z of[-z/2,z/2])s(Z,1.78,.11,.07,3.55,.69,e.walnut,H,.008),s(Z,1.78,.47,.025,3.55,.028,e.brass,H);for(let Z=0;Z<4;Z++){const he=t.drawer(0,.25+Z*.127,.42,z-.13,.105,.48,H);if(ee&&Z===1){s(0,.059,-.24,z-.24,.012,.39,e.paper,he);for(let te=0;te<4;te++)s(0,.065+te*.006,-.25,z-.29,.004,.37,e.white,he);d("print-drawer","Archival print drawer",he,"pz",.42,.88)}}hv(s,e,z,H);const K=c(0,.795,.09,0,H,!0);s(0,0,0,z-.12,.032,.66,e.oak,K,.008),s(0,-.009,.34,.24,.012,.018,e.brass,K),ee&&d("writing-shelf","Pull-out writing shelf",K,"pz",.09,.64);for(let Z=0;Z<3;Z++){const he=.89+Z*.44;if([6,9,12].includes(F)&&Z>0)for(const ge of[-1,1]){const Se=(z-.62)/2;s(ge*(.31+Se/2),he,.07,Se,.055,.63,e.walnut,H),t.books(H,ge*(.31+Se/2),he+.04,.12,Se-.04,.36,F+Z)}else s(0,he,.07,z,.055,.63,e.walnut,H),t.books(H,0,he+.04,.12,z-.12,.36,F+Z)}if([6,9,12].includes(F)){const Z=u(H,F),he=F===6?0:F===9?1:2;h("library",Z+" book-scene display",["A miniature scene for George Orwell’s 1984: a narrow Ministry corridor, a watchful telescreen and Winston’s small writing table. Amber light inside the book-sized cabinet turns the shelf into a glimpse of the novel.","A Percy Jackson miniature combines a Greek temple colonnade, a trident and a small water channel: a compact meeting of mythology and the sea. This is one of the three titles named in your notes.","A miniature for The Invention of Hugo Cabret: the back of a station clock, brass gears and a tiny automaton, lit like the secret workshop behind the clock face. The display sits between real book shelves."][he],[N+.6,1.78,B],{view:[N+1.75,1.7,B]})}s(0,2.3,.07,z,.065,.66,e.walnut,H),s(0,3.48,.07,z+.05,.095,.72,e.walnut,H,.008),s(0,2.75,.07,z,.035,.6,e.glass,H),t.sculpture(H,-z*.23,2.34,.1,F,.72),t.sculpture(H,z*.23,2.8,.1,F+1,.65),F%2?t.books(H,z*.21,2.33,.05,z*.32,.28,F):t.books(H,-z*.23,2.8,.04,z*.32,.27,F+1);const G=c(-z/2+.035,2.33,.405,0,H,ee);s(z/2-.035,.54,0,z-.075,1.09,.018,e.glass,G);for(const Z of[0,z-.07])s(Z,.54,.012,.028,1.13,.03,e.brass,G);for(const Z of[0,1.08])s(z/2-.035,Z,.012,z-.07,.025,.03,e.brass,G);return s(z-.14,.42,.036,.017,.15,.025,e.brass,G),s(0,3.35,.15,z-.15,.018,.025,e.glow,H),ee&&d("display-door","Glass display cabinet",G,"ry",0,-1.12),H}for(let N=0;N<12;N++)m(-15.55,-6.8+N*1.56,1.5,Math.PI/2,N+1,N===7);for(const N of[0,3])m(-15.15+N*1.73,11.55,1.68,Math.PI,N+14);m(-15.15,-7.76,1.45,0,20),h("library","Archival print drawers","The lowest tier is a bank of wide, shallow flat-file drawers. Prints and drawings can lie flat, while deeper adjacent storage holds archival boxes, board games and DVDs. Brass pulls and close drawer spacing keep this tier distinct from the books above. Design brief addition: The storage brief also includes maps, oversized papers and studio work, with wooden-door cabinets for the deeper archival boxes, games and DVDs.",[-15,.42,4.12],{action:"print-drawer",view:[-13.2,1.45,4.12]}),h("library","Pull-out writing shelf","A slim timber leaf sits between the print drawers and the open book shelves. Pull it forward to create a small writing or sorting surface, then slide it back flush. This detail repeats around the library; the main computer desk remains against the courtyard glass. Design brief addition: Assign separate trays to Surrealism research, a gallery concept, lesson planning and a book draft so projects can be put away intact.",[-15,.82,4.12],{action:"writing-shelf",view:[-13.1,1.5,4.12]}),h("library","The open book tier","The middle section is reserved for books: scholarly works, literature and small book-inspired displays. The shelving wraps every solid wall, including the end walls and the sections beside the stair opening. Green backs, walnut edges and warm light unify the room. Design brief addition: The design brief adds restrained miniature columns and cornices to selected shelf ends, treating the book wall as architecture. Video idea: coordinate selected horizontal wood bands and geometric clerestory details with a restrained Prairie-inspired light-box ceiling study.",[-15,1.67,5.68],{view:[-12.8,1.7,5.6]}),h("library","Glazed display cabinets","The upper tier has glass fronts and glass shelves for sculptures, decorative objects, collected editions and journals. The clear enclosure keeps the display visible while protecting it from dust. Warm integrated lighting picks out the objects rather than flooding the room. Design brief addition: Reserve labeled space for printed Meditations volumes by year and month, reference books and custom-cover faux books hiding small trinkets.",[-15,2.95,4.12],{action:"display-door",view:[-13.3,2.25,4.12]});function g(N){const B=c(-12.5,0,N,0,v);for(const $ of[2.95,3.44]){const F=i.mesh(new Bo(2.17,2.66,96),e.walnut,0,$,0,B);F.rotation.x=-Math.PI/2,F.material.side=Mt;for(const ee of[2.17,2.66]){const H=o(0,$,0,ee,.035,e.walnut,B);H.rotation.x=Math.PI/2}}for(let $=0;$<24;$++){const F=$*Math.PI/12,ee=s(Math.cos(F)*2.415,3.195,Math.sin(F)*2.415,.035,.48,.49,e.walnut,B);ee.rotation.y=-F+Math.PI/2;const H=F+.066,K=s(Math.cos(H)*2.4,3.13,Math.sin(H)*2.4,.36,.3,.37,$%3?e.green:e.oak,B,.018);K.rotation.y=-H+Math.PI/2;const G=f(String($+1).padStart(2,"0"),.12,.055,"#e8d8b5",B,Math.cos(H)*2.17,3.15,Math.sin(H)*2.17);G.rotation.y=-H-Math.PI/2}for(let $=0;$<8;$++){const F=$*Math.PI/4,ee=4.53-.93*Math.abs(Math.cos(F)*2.4)/4.4-3.44;s(Math.cos(F)*2.4,3.44+ee/2,Math.sin(F)*2.4,.024,ee,.024,e.brass,B)}const z=o(0,2.91,0,2.19,.012,e.glow,B);return z.rotation.x=Math.PI/2,B}g(-1.2),g(5.9),h("library","Circular storage above the gaming table","The first overhead ring follows the large circle in your plan. Its radial compartments hold labeled archival boxes and less-used collections, keeping the floor open for the gaming table below. A continuous light line traces its inner edge.",[-12.5,3.18,-1.2],{view:[-10.3,2.2,1.2]}),h("library","Circular storage above the conversation pit","The second ring mirrors the first above the sunken seating area. Together they give the long library two distinct centers without dividing it into separate rooms. Their shelves are overhead storage, not round rooms at floor level.",[-12.5,3.18,5.9],{view:[-10.3,2.2,9.5]}),s(-12.5,-.73,5.85,4.5,.16,5.3,e.carpet,v),s(-14.72,-.31,5.85,.09,.68,5.3,e.darkWood,v),s(-10.28,-.31,5.85,.09,.68,5.3,e.darkWood,v),s(-12.5,-.31,8.46,4.5,.68,.08,e.darkWood,v);for(let N=0;N<3;N++)s(-12.5,-.11-N*.215,3.35+N*.36,1.5,.215,.37,e.walnut,v);t.sofa(v,-12.5,-.65,7.85,3.75,0,e.velvet),t.sofa(v,-14.03,-.65,5.75,2.7,-Math.PI/2,e.velvet),t.sofa(v,-10.97,-.65,5.75,2.7,Math.PI/2,e.velvet),t.table(c(0,-.65,0,0,v),-12.5,.45,5.65,1.3,1.3,e.walnut);for(let N=0;N<8;N++)for(let B=0;B<8;B++)s(-12.99+N*.14,-.155,5.16+B*.14,.137,.012,.137,(N+B)%2?e.green:e.white,v);function S(N,B,z,$){const F=c(N,-.145,B,0,v);if(r(0,.009,0,.045,.018,$,F,.04,20),r(0,.038,0,.031,.043,$,F,.015,20),z==="pawn")a(0,.076,0,.024,$,F);else if(r(0,.085,0,.019,.065,$,F,.014,20),r(0,.12,0,.032,.015,$,F,.028,20),z==="rook")for(let ee=0;ee<4;ee++){const H=ee*Math.PI/2;s(Math.cos(H)*.023,.14,Math.sin(H)*.023,.016,.023,.016,$,F)}else if(z==="knight"){const ee=s(0,.138,0,.026,.055,.026,$,F,.01);ee.rotation.x=-.35,s(0,.165,-.019,.025,.025,.041,$,F,.008)}else if(z==="bishop")a(0,.147,0,.026,$,F,.8,1.2,.8),l([[.012,.137,.022],[-.012,.16,.022]],.002,e.darkWood,F);else if(a(0,.144,0,.024,$,F),z==="king")s(0,.181,0,.008,.045,.008,$,F),s(0,.189,0,.026,.008,.008,$,F);else for(let ee=0;ee<5;ee++){const H=ee*Math.PI*2/5;a(Math.cos(H)*.018,.17,Math.sin(H)*.018,.007,$,F)}}const x=["rook","knight","bishop","queen","king","bishop","knight","rook"];for(const[N,B,z]of[[e.black,5.3,5.16],[e.white,6,6.14]])for(let $=0;$<8;$++)S(-12.99+$*.14,B,"pawn",N),S(-12.99+$*.14,z,x[$],N);h("library","Sunken conversation pit","Three broad steps descend into a seating area set below the library floor. Deep green cushions wrap three sides around the chess table. Lowering the seating makes this a sheltered place to talk or read while preserving a clear view of the books and courtyard.",[-12.5,.15,6.5],{view:[-12.5,1.65,2.6]}),h("library","Built-in chess table","A chessboard is inset into the center table rather than placed on top as a loose accessory. The table serves the conversation pit for games, books and drinks.",[-12.5,.12,5.65],{view:[-12.5,1.15,4.65]}),t.table(v,-12.5,.78,-1.2,2.55,1.65,e.walnut),s(-12.5,.827,-1.2,2.27,.018,1.36,e.carpet,v);for(const N of[-13.25,-11.8])for(const B of[-2.45,.05])t.lounge(v,N,B,B<0?Math.PI:0,e.sage);for(let N=0;N<6;N++)s(-13.3+N*.3,.86,-1.2,.18,.06,.28,e.bookColors[N],v,.01);h("library","Modular gaming table","A dedicated table with a recessed green playing surface anchors the second half of the library. A broad timber edge leaves room for cards, pieces and notebooks. It sits beneath the first circular storage ring.",[-12.5,1.05,-1.2],{view:[-10.5,1.7,-3.2]});const _=c(-9.68,0,.9,-Math.PI/2,v);t.table(_,0,.76,0,2.6,.73,e.walnut),t.computer(_,0,.87,-.13,0),t.officeChair(_,0,.82,0),s(-.88,.35,0,.64,.64,.62,e.walnut,_);const D=t.drawer(-.88,.35,.34,.57,.55,.56,_);s(0,.07,-.23,.39,.36,.39,e.black,D,.025),s(0,.26,-.23,.34,.015,.34,e.paper,D),d("desk-bin","Integrated desk waste drawer",D,"pz",.34,.88),h("library","Computer desk with integrated waste bin","The desk faces the courtyard glass and water garden. Its monitor, keyboard and office chair are joined by an enclosed pull-out waste bin inside the side cabinet. The work surface stays clear, and the former cat perch has been removed. Design brief addition: The next detailing pass adds concealed charging and cable management, a warm adjustable writing lamp and a maple work-surface option recalling Dad’s carpentry. Video ideas: upgrade this location to a modular sit–stand workstation with suspended drawers, tilting drafting surface, optional musical-keyboard tray, monitor/laptop shelf, charging stand and accessible cable trough.",[-10,1,.9],{action:"desk-bin",view:[-11.7,1.7,1.3]}),p(-9.68,.9,.8,2.6,0,1);const E=c(-11.55,0,-7.84,0,v,!0),T=m(0,0,2.1,0,22);v.remove(T),E.add(T),T.position.x=1.05;const w=d("secret","Secret bookshelf door to cat room",E,"ry",0,-Math.PI/2);p(-10.5,-7.84,2.1,.7,0,3.55,()=>!w.open),s(-10.5,3.56,-7.84,2.3,.15,.76,e.walnut,v),h("library","Secret bookshelf door to the cat room","This full-height bookcase is also the doorway into the laundry and cat play room. Print drawers, the writing ledge, books and glazed display shelves continue across its face. Swing the whole cabinet open to reveal the passage. Video idea: a pet gate that folds into a flush wall cabinet can close the cat-room threshold without obstructing this bookcase door.",[-10.5,1.75,-7.45],{action:"secret",view:[-10.7,1.7,-5.6]});const b=c(-9.68,0,9.65,Math.PI/2,v);s(0,.56,0,2.44,.18,.82,e.sage,b,.09),s(0,.16,0,2.44,.045,.79,e.walnut,b);for(const N of[-1.19,-.4,.4,1.19])s(N,.32,0,.045,.35,.79,e.walnut,b);for(const N of[-.8,0,.8])t.books(b,N,.2,.05,.69,.22,3);for(const N of[-1.05,1.05])s(N,.79,-.15,.27,.33,.57,e.velvet,b,.09);p(-9.68,9.65,.9,2.44,0,1),h("library","Window reading nook with shelves underneath","An eight-foot upholstered bench sits directly in front of the courtyard glass. Three open shelf bays beneath the seat hold current reading; the walls behind the room’s other furniture remain available for the full library system. Green cushions soften the long timber bench. Design intention: extend the windows from the ceiling to almost the ground, with deep, low window ledges that act as built-in seating. Integrate the seating with the surrounding book and display compartments.",[-10.05,.72,9.65],{view:[-12.3,1.7,9.4]}),t.lounge(v,-10.85,2.1,Math.PI/3,e.sage),p(-10.85,2.1,.72,.7,0,1),h("library","Reading chair near the glass","A freestanding green reading chair sits toward the middle of the room on the courtyard side, clear of the bookcase fronts. It provides a separate seat between the gaming area and conversation pit, with room to approach the shelving.",[-10.85,.95,2.1],{view:[-12.8,1.7,1.9]});const y=c(-9.52,0,-4.45,-Math.PI/2,v);s(0,.47,0,2.25,.7,.59,e.walnut,y,.025);for(const N of[-.98,.98])for(const B of[-.2,.2])r(N,.1,B,.035,.2,e.black,y);for(const N of[-.72,0,.72])s(N,.47,.31,.69,.62,.025,e.darkWood,y);s(0,.85,0,2.35,.07,.65,e.walnut,y),s(-.32,.91,0,.8,.055,.45,e.black,y),r(-.4,.952,0,.18,.015,e.black,y);for(const N of[.065,.09,.115,.14,.165])o(-.4,.962,0,N,.0013,e.chrome,y).rotation.x=Math.PI/2;r(-.4,.964,0,.047,.003,e.paper,y),r(-.4,.97,0,.004,.015,e.chrome,y),l([[.01,.97,-.14],[-.08,.98,.07],[-.21,.98,.05]],.011,e.chrome,y),s(.4,.98,0,.46,.18,.36,e.chrome,y);for(let N=0;N<5;N++)r(.24+N*.08,.98,.19,.018,.018,e.black,y).rotation.x=Math.PI/2;for(const N of[-.97,.97]){s(N,1.08,0,.31,.42,.32,e.black,y,.012);for(const B of[.99,1.16]){const z=r(N,B,.17,.065,.018,e.chrome,y);z.rotation.x=Math.PI/2}}p(-9.52,-4.45,.7,2.35,0,1.4),h("library","Separate record-player and stereo credenza","A dedicated walnut credenza stands along the glass wall. The turntable, amplifier and stereo speakers have their own surface, with record storage below. This listening furniture is separate from both the computer desk and the wall-to-wall bookcases.",[-9.9,1.05,-4.45],{view:[-12,1.7,-4.2]});for(const N of[-1.2,5.9]){const B=c(-12.5,0,N,0,v);l([[0,4.53,0],[0,2.88,0]],.013,e.brass,B),r(0,4.5,0,.11,.04,e.brass,B),a(0,2.7,0,.23,e.glow,B,1,1.25,1);for(let z=0;z<6;z++)for(let $=0;$<14;$++){const F=$*Math.PI/7+z%2*.22,ee=(z/5-.5)*2.2,H=.237*Math.cos(ee),K=s(Math.cos(F)*H,2.7+Math.sin(ee)*.28,Math.sin(F)*H,.055,.055,.016,[e.blue,e.red,e.green,e.brass][($+z)%4],B);K.rotation.y=-F+Math.PI/2,K.rotation.z=Math.PI/4}for(const z of[2.4,3])r(0,z,0,.1,.07,e.brass,B)}h("library","Turkish pendants centered in the storage rings","Two suspended mosaic-glass lamps hang from the ceiling, one at the center of each circular storage ring. Jewel-colored glass, brass caps and long suspension chains give the gaming table and conversation pit their own warm pools of light. Video idea: an electrically lit geometric ceiling recess offers a separate lighting study inspired by the Met room. Its constant glow is different from a daylight skylight; retain the existing Turkish pendants as the chosen fixtures unless that alternative is selected.",[-12.5,2.7,5.9],{view:[-10.6,1.9,8.3]});const R=c(-12.5,0,11.72,Math.PI,v);s(0,.05,0,2.4,.08,1.75,e.stone,R);for(const N of[-1.19,1.19])s(N,1.47,-.03,.14,2.94,.52,e.walnut,R);const O=[];for(let N=0;N<=32;N++){const B=N*Math.PI/32;O.push([Math.cos(B)*1.14,2.35+Math.sin(B)*.65,.03])}l(O,.075,e.walnut,R);function M(N,B){const z=new Yt;N.forEach(([$,F],ee)=>ee?z.lineTo($,F):z.moveTo($,F)),z.closePath(),i.mesh(new ui(z),B,0,0,-.13,R);for(let $=0;$<N.length;$++){const F=N[$],ee=N[($+1)%N.length],H=ee[0]-F[0],K=ee[1]-F[1],G=s((F[0]+ee[0])/2,(F[1]+ee[1])/2,-.109,.014,Math.hypot(H,K),.014,e.black,R);G.rotation.z=-Math.atan2(H,K)}}for(const N of[-1,1])for(let B=0;B<5;B++){const z=.8+B*.31;M([[N*.72,z],[N*1.04,z],[N*1.04,z+.3],[N*.72,z+.3]],e.stainedGlass[(B+2)%4])}for(let N=0;N<12;N++){const B=N*Math.PI/6,z=(N+1)*Math.PI/6,$=0,F=1.9,ee=(H,K)=>[$+Math.cos(K)*H,F+Math.sin(K)*H];M([ee(.22,B),ee(.69,B),ee(.69,z),ee(.22,z)],e.stainedGlass[N%3])}const U=[];for(let N=0;N<24;N++)U.push([Math.cos(N*Math.PI/12)*.215,1.9+Math.sin(N*Math.PI/12)*.215]);M(U,e.stainedGlass[3]),M([[-.69,.8],[0,.8],[0,1.2],[-.35,1.35],[-.69,1.2]],e.stainedGlass[1]),M([[0,.8],[.69,.8],[.69,1.2],[.35,1.35],[0,1.2]],e.stainedGlass[0]);for(let N=0;N<10;N++){const B=N*Math.PI/10,z=(N+1)*Math.PI/10;M([[Math.cos(B)*1.04,2.35+Math.sin(B)*.64],[Math.cos(z)*1.04,2.35+Math.sin(z)*.64],[Math.cos(z)*.72,2.35+Math.sin(z)*.35],[Math.cos(B)*.72,2.35+Math.sin(B)*.35]],e.stainedGlass[(N+1)%4])}const V=new Ji("#f5c987",2,3,2);V.position.set(0,1.75,.55),R.add(V),s(0,.79,.22,1.86,.08,.62,e.walnut,R),t.sculpture(R,0,.83,.2,0,1.3);for(const N of[-.6,.6])r(N,.96,.3,.045,.2,e.cream,R),a(N,1.08,.3,.026,e.glow,R,1,2,1);return s(0,.25,1.1,1.1,.12,.45,e.velvet,R,.045),p(-12.5,11.35,2.35,.6,0,1.1),h("library","Devotional recess and stained glass","At the quiet end of the library, a small arched recess provides a place for devotional objects, candles and contemplation. A jewel-colored stained-glass window lights the display, with a low kneeling cushion in front. The neighboring bookcases make this a distinct sanctuary within the library. Design brief addition: The original private-chapel brief adds sculpture-sized side bays; these remain a joinery option for this recess or a separate garden chapel.",[-12.5,1.65,11.3],{view:[-12.5,1.7,9.2]}),v}function sv(i,e,t){const{box:n,cyl:s,ball:r,torus:a,tube:o,group:l,feature:c,toggle:h,textLabel:d,collider:f}=i,p=l();p.name="Kitchen, living room and bar";function u(M,U,V=1.2,N=-Math.PI/2){const B=l(M,0,U,N,p);n(0,.46,0,V,.87,.67,e.walnut,B);for(let z=0;z<3;z++){const $=.22+z*.25;n(0,$,.36,V-.045,.21,.035,e.darkWood,B,.007),n(0,$+.035,.387,.26,.014,.02,e.chrome,B)}return n(0,.94,.04,V+.04,.065,.81,e.marble,B,.012),B}for(let M=0;M<2;M++){const U=-6.7+M*1.53,V=l(15.36,0,U,-Math.PI/2,p);n(0,1.4,-.02,1.43,2.8,.78,e.walnut,V),n(0,1.65,.405,1.3,1.92,.012,e.white,V);for(let N=1;N<2.5;N+=.41){n(0,N,.47,1.2,.025,.12,e.chrome,V);for(let B=0;B<4;B++)s(-.45+B*.29,N+.11,.46,.055,.18,B%2?e.green:e.terra,V)}for(const N of[-.67,.67])n(N,1.66,.66,.055,1.94,.12,e.black,V);for(const N of[-1,1]){const B=l(N*.64,.86,.67,0,V,!0);n(-N*.315,.78,0,.63,1.55,.065,e.black,B,.012),n(-N*.59,.73,.055,.025,.67,.035,e.chrome,B,.01),M===0&&N===-1&&h("fridge","Refrigerator door",B,"ry",0,-1.4)}for(const N of[.25,.58])n(0,N,.69,1.28,.3,.07,e.black,V,.012),n(0,N+.06,.745,.62,.02,.035,e.chrome,V,.008);n(0,2.6,.69,1.34,.05,.1,e.walnut,V),d(M===0?"FRESH":"DRINKS",.38,.06,"#bca885",V,0,2.34,.714)}c("living","Two built-in refrigerators","Two full-height refrigerators sit together within a continuous timber cabinet wall. One is arranged for fresh food and everyday cooking; the other supports drinks, entertaining and overflow. Dark fronts keep the appliances within the room’s black, white and brown palette.",[14.8,1.6,-6],{action:"fridge",view:[12.8,1.7,-5.8]});for(const M of[-3.6,-2.4,-1.2,0])u(15.4,M,1.16);for(const M of[-3,-1.2]){const U=l(15.5,0,M,-Math.PI/2,p);n(0,2.35,0,1.65,.84,.44,e.walnut,U);for(const V of[-.43,.43])n(V,2.35,.235,.78,.77,.035,e.white,U,.007);n(0,1.87,.1,1.5,.02,.03,e.glow,U)}const v=l(12.1,0,-1.65,Math.PI/2,p);n(0,.55,0,4.3,1.06,1.03,e.walnut,v),n(0,1.12,0,4.47,.09,1.24,e.marble,v,.018);for(let M=-2.05;M<2.13;M+=.07)n(M,.55,-.536,.025,.99,.025,e.darkWood,v);n(2,.55,1.65,.9,1.06,3.32,e.walnut,v),n(2,1.12,1.6,1.04,.09,3.55,e.marble,v,.018),f(12.1,-1.65,1.03,4.3,0,1.23),f(13.75,-3.65,3.3,.9,0,1.23);for(const M of[-2.95,-1.65,-.35]){const U=l(10.9,0,M,-Math.PI/2,p);s(0,.38,0,.038,.72,e.black,U),s(0,.04,0,.27,.04,e.black,U),n(0,.78,0,.48,.1,.44,e.brownLeather,U,.06),n(0,.97,.2,.48,.39,.06,e.walnut,U,.03);const V=a(0,.28,0,.2,.015,e.chrome,U);V.rotation.x=Math.PI/2}c("living","L-shaped bar","The rotated bar runs alongside the kitchen, with its return meeting the cabinet wall just below the two refrigerators. Three stools face the long counter from the courtyard side. Fluted walnut fronts, a white stone top and black fittings keep the kitchen and social space visually connected. Design brief addition: This is the teenage chapter of the earlier storytelling house: philosophy, psychology, psychoanalysis and teenage drawings. Add an accessible air-fryer bay alongside the existing bar and kitchen.",[12.1,1.35,-1.65],{view:[9.8,1.7,1.5]});const m=l(13.75,1.18,-3.65,Math.PI/2,p);n(0,-.045,0,.66,.1,1.04,e.black,m);for(let M=0;M<3;M++){n(0,-.022,-.36+M*.36,.56,.035,.3,e.chrome,m);for(let U=0;U<8;U++)r((U%3-.8)*.13,.018,-.39+M*.36+(Math.floor(U/3)-1)*.08,.055,[e.leafLight,e.red,e.white][M],m,1,.6,.7)}const g=l(0,.02,0,0,m,!0);n(0,0,0,.72,.045,1.12,e.marble,g,.01),h("salad","Covered salad-bar storage",g,"px",0,-.77),c("living","Covered salad-bar storage","A recessed set of food-preparation containers is built into the counter return. A matching stone cover slides away when the compartments are needed and restores a continuous worktop when closed.",[13.75,1.3,-3.65],{action:"salad",view:[13.7,1.7,-1.5]}),s(12.1,1.24,-1.65,.25,.13,e.chrome,p),s(12.1,1.315,-1.65,.22,.005,e.black,p),n(12.55,1.3,-1.65,.42,.035,.06,e.black,p,.01),c("living","Seamless cooking surface","The cooking area is represented as a continuous ceramic counter inspired by your invisible-cooktop video. The worktop stays visually simple, with the cooking equipment brought out only when needed. The precise appliance and compatible surface would be selected during technical design.",[12.1,1.38,-1.65],{view:[11.2,1.7,-.1]});const S=u(15.4,1.35,1.2);n(0,.98,.1,.78,.025,.46,e.black,S,.04),n(0,.99,.1,.65,.009,.35,e.chrome,S,.045),o([[-.24,.98,-.19],[-.24,1.42,-.19],[.12,1.42,-.19],[.12,1.24,-.1]],.023,e.black,S),n(0,1.7,0,1.15,.035,.045,e.black,S);for(let M=0;M<5;M++){const U=l(-.44+M*.21,1.43,.05,0,S);s(0,0,0,.012,.37,e.chrome,U),r(0,-.19,0,.037,e.chrome,U,1,1.4,.22)}for(let M=0;M<12;M++){const U=s(15.78,1.35+Math.floor(M/4)*.19,-2.2+M%4*.18,.071,.07,e.chrome,p);U.rotation.z=Math.PI/2;const V=s(15.73,1.35+Math.floor(M/4)*.19,-2.2+M%4*.18,.057,.072,e.terra,p);V.rotation.z=Math.PI/2}c("living","Sink, tools and magnetic spice jars","The sink has a compact draining area and a tool rail above it. Magnetic spice jars sit within reach on the splashback, keeping small cooking tools and ingredients off the main counter. Video idea: place a self-sealing, self-relining bin in a removable kitchen waste unit with lid clearance, refill storage, cleaning access and power.",[15,1.55,1.2],{view:[12.6,1.7,1.4]});const x=l(11.3,0,-7.54,0,p);n(0,1.4,0,2.3,2.8,.53,e.walnut,x);for(let M=.3;M<2.7;M+=.43){n(0,M,.3,2.17,.045,.57,e.walnut,x);for(let U=0;U<7;U++)s(-.88+U*.29,M+.15,.33,.082,.25,U%2?e.white:e.terra,x)}const _=l(-1.09,1.27,.64,0,x,!0);n(.55,.61,0,1.1,1.22,.025,e.glass,_);for(const M of[0,1.1])n(M,.61,.01,.04,1.26,.06,e.walnut,_);for(const M of[0,.61,1.22])n(.55,M,.01,1.12,.045,.06,e.walnut,_);n(.99,.34,.06,.022,.19,.03,e.brass,_),n(-.54,.65,.63,1.09,1.21,.07,e.walnut,x),h("pantry","Dutch pantry door",_,"ry",0,-1.35),c("living","Dutch-style pantry","The pantry stores dry goods and serving equipment close to both refrigerators. Its upper door can open independently from the lower panel, echoing the divided-door reference while preserving a clean timber-and-glass front. Video ideas: reserve an appliance bay for a small waffle maker and organized storage for an oil mister, reusable snack canisters, silicone molds and serving tools.",[11.25,1.8,-6.85],{action:"pantry",view:[11.3,1.7,-4.8]});for(let M=-2.7;M<-1.9;M+=.3)s(12.1,1.32,M,.07,.26,e.terra,p,.045);c("living","Alcohol cabinet and tea service","Dedicated storage brings bottles, glassware and tea equipment together at the bar. The small tea service is inspired by the sculptural glass brewer in your video; it gives the bar an everyday use as well as an entertaining role. Video idea: a botanical tea-and-planning nook beside the fridge combines a brass mug rail, calendar, personal photos, books, small lamp and plant.",[12.1,1.35,-.2],{view:[10.1,1.7,.2]}),n(12.5,.023,5.8,5.5,.028,5.7,e.carpetNeutral,p,.03),t.sofa(p,12.5,0,3.85,3.6,Math.PI,e.ivoryLeather),t.sofa(p,10.25,0,6.3,2.55,-Math.PI/2,e.blackLeather),t.sofa(p,14.8,0,6.3,2.55,Math.PI/2,e.brownLeather),t.table(p,12.5,.44,6.1,1.65,1.45,e.walnut),n(12.5,.49,6.1,1.34,.016,1.1,e.glass,p),t.books(p,12.25,.51,6.1,.3,.08,2),c("living","Square conversation seating","Three low sofas gather around a timber-and-glass table, keeping the living area connected to the bar. Ivory, black and brown upholstery establishes the social wing’s palette, with timber and a neutral rug adding warmth. Design brief addition: The personal brief adds lavender/yellow/black accents, warm layered textiles and a double-sided glass display of childhood writing. Mythology, reading and writing make this the preteen chapter of the house. Video idea: a slim console behind a sofa adds reachable charging and a perch for a drink or lamp.",[12.5,.9,5.8],{view:[10.1,1.7,3.2]});const D=new Yt;D.moveTo(-1.9,0),D.absarc(0,0,1.9,Math.PI,Math.PI*2,!1),D.lineTo(-1.9,0);const E=new $n(D,{depth:.26,bevelEnabled:!0,bevelThickness:.015,bevelSize:.018,bevelSegments:2,steps:1}),T=i.mesh(E,e.walnut,12.5,.26,11.73,p);T.rotation.x=Math.PI/2;const w=[];for(let M=0;M<=70;M++){const U=Math.PI+M/70*Math.PI;w.push([12.5+Math.cos(U)*1.9,.11,11.73+Math.sin(U)*1.9])}o(w,.012,e.glow,p),s(11.7,.285,10.65,.18,.03,e.black,p),s(11.7,1,10.65,.017,1.45,e.black,p),o([[11.7,1.72,10.65],[12,1.7,10.65]],.019,e.chrome,p);const b=s(12.06,1.7,10.65,.035,.19,e.black,p);b.rotation.z=Math.PI/2,r(12.17,1.7,10.65,.04,e.chrome,p),c("living","Semicircular karaoke stage","A low semicircular platform projects from the media wall. The curved front makes the stage distinct without enclosing it, while the microphone position faces the main seating. A warm light line follows the edge.",[12.5,.55,10.55],{view:[12.5,1.7,8.25]}),n(12.5,2.18,11.74,3.18,1.79,.12,e.black,p,.028),n(12.5,2.18,11.665,3,1.62,.025,e.black,p),d("KARAOKE",1.75,.28,"#e7e8e3",p,12.5,2.32,11.643).rotation.y=Math.PI,d("SELECT A SONG",1.2,.12,"#9eada6",p,12.5,1.99,11.643).rotation.y=Math.PI;const y=l(12.5,0,11.12,Math.PI,p);n(0,.61,0,3.5,.55,.62,e.walnut,y,.02);const R=t.drawer(0,.75,.35,3.28,.17,.52,y);for(let M=0;M<5;M++)n(-1.24+M*.6,.105,-.17,.37,.025,.28,e.black,R,.015),n(-1.24+M*.6,.12,-.17,.32,.004,.23,e.blue,R),o([[-1.24+M*.6,.12,-.33],[-1.24+M*.6,.12,-.44]],.006,e.white,R);h("charging","iPad charging drawer",R,"pz",.35,.89),c("living","TV and iPad charging drawer","The television sits above a shallow drawer fitted with five tablet bays and a concealed charging channel. Devices can charge out of sight beneath the screen, then be pulled forward for use. The drawer is separate from the game-controller storage.",[12.5,.82,10.65],{action:"charging",view:[12.5,1.65,9]});const O=l(15.18,0,10.8,Math.PI,p);n(0,1.24,0,.76,2.3,.37,e.walnut,O);for(let M=0;M<4;M++){n(0,.58+M*.41,.21,.66,.035,.4,e.walnut,O);for(let U=0;U<3;U++)n(-.2+U*.2,.76+M*.41,.22,.11,.27,.06,e.white,O,.025)}c("living","Wii and game-controller cabinet","Slim compartments organize motion controllers and game accessories beside the media wall. The cabinet gives each device a home, leaving the charging drawer below the television available for tablets.",[15.18,1.4,10.6],{view:[13.5,1.7,9.4]});for(const[M,U]of[[9.7,-6],[15,3],[9.8,9]])t.plant(p,M,0,U,1);for(const M of[-2.9,-1.6,-.3])t.lamp(p,12.1,3.5,M);return p}function rv(i,e,t,n){const{box:s,cyl:r,ball:a,torus:o,tube:l,group:c,feature:h,toggle:d,textLabel:f,collider:p}=i,u=c();u.name="Connecting wing and bedroom";const v=document.createElement("canvas");v.width=v.height=512;const m=v.getContext("2d");m.fillStyle="#f2eedb",m.fillRect(0,0,512,512),m.strokeStyle="#477765",m.lineWidth=64,m.beginPath(),m.moveTo(256,16),m.lineTo(496,256),m.lineTo(256,496),m.lineTo(16,256),m.closePath(),m.stroke();for(const[A,oe]of[[256,256],[0,0],[512,0],[0,512],[512,512]])for(let ae=0;ae<4;ae++)m.save(),m.translate(A,oe),m.rotate(ae*Math.PI/2),m.fillStyle="#29362e",m.beginPath(),m.moveTo(0,0),m.lineTo(88,0),m.lineTo(44,44),m.closePath(),m.fill(),m.fillStyle="#477765",m.beginPath(),m.moveTo(0,0),m.lineTo(44,44),m.lineTo(0,88),m.closePath(),m.fill(),m.restore();const g=new Lr(v);g.colorSpace=wt,g.wrapS=g.wrapT=gn,g.repeat.set(8,4.8);const S=new gt({map:g,roughness:.65});s(0,.014,-11,9.85,.026,5.85,S,u);for(const A of[-4.87,4.87])s(A,.03,-11,.075,.02,5.85,e.green,u);for(const A of[-13.91,-8.09])s(0,.03,A,9.85,.02,.075,e.green,u);const x={id:"wardrobe-lights",title:"Wardrobe motion lighting",open:!1,custom:!0};i.interactions.push(x);for(const A of[-4.48,4.48]){const oe=c(A,0,-11.9,A<0?Math.PI/2:-Math.PI/2,u);s(0,1.5,0,3.55,3,.63,e.walnut,oe);for(const de of[-1.72,0,1.72])s(de,1.5,.36,.045,3,.72,e.darkWood,oe);s(0,2.65,.3,3.5,.05,.73,e.oak,oe),s(0,.43,.37,3.5,.055,.88,e.walnut,oe);const ae=e.glow.clone();ae.emissiveIntensity=0,s(0,2.63,.62,3.4,.025,.04,ae,oe);const me=new Ji("#ffdba1",0,3,2);me.position.set(0,2.45,.65),oe.add(me),i.dynamic.add(me),i.animations.push(de=>{const ve=i.visitor,I=ve&&Math.abs(ve.x-A)<2.2&&Math.abs(ve.z+11.9)<2.4&&ve.y<3||x.open?8:0;me.intensity=mi.damp(me.intensity,I,6,de),ae.emissiveIntensity=me.intensity/3}),r(0,2.2,.35,.02,3.1,e.chrome,oe).rotation.z=Math.PI/2;for(let de=0;de<9;de++){const ve=-1.5+de*.36;s(ve,1.55,.34,.25,.95,.3,[e.cream,e.blackLeather,e.sage][de%3],oe,.05),l([[ve-.15,2.05,.35],[ve,2.21,.35],[ve+.15,2.05,.35],[ve-.15,2.05,.35]],.009,e.brass,oe)}for(let de=0;de<4;de++)t.drawer(-1.28+de*.85,.21,.73,.78,.26,.7,oe)}for(const A of[-1.55,1.55]){s(A,.27,-11.5,1.15,.49,1.15,e.brownLeather,u,.12);for(const oe of[-1,1])for(const ae of[-1,1])r(A+oe*.42,.055,-11.5+ae*.42,.033,.11,e.walnut,u)}h("mud","Combined foyer, mudroom and walk-in closet","The first room inside the house handles arrival and dressing together. Full-height wardrobes line its sides, with an open center and two square ottomans. From here, the interior passage leads to the library, social wing, laundry/cat room and bathroom. Design brief addition: The storytelling brief makes arrival the childhood chapter: anatomy, astronomy, science and childhood drawings, in green and brown. Add a full-length mirror and a compact display without narrowing the open route.",[0,1.1,-10.8],{view:[0,1.7,-8.75]}),h("mud","Motion-lit wardrobe storage","Hanging rails, upper shelves and lower drawers organize coats and clothing. The wardrobe lights fade on when you approach during the walkthrough and fade out when you move away. Try the feature to hold the lights on while inspecting the cabinetry.",[-4.1,1.7,-11.9],{action:"wardrobe-lights",view:[-1.9,1.7,-11.4]});const _=c(3.2,0,-9.35,0,u,!0);r(0,1.08,0,.08,2.16,e.brass,_);for(let A=0;A<5;A++){const oe=.25+A*.39;r(0,oe,0,.55,.065,e.walnut,_);for(let ae=0;ae<6;ae++){const me=ae*Math.PI/3,de=s(Math.cos(me)*.3,oe+.09,Math.sin(me)*.3,.15,.1,.29,ae%2?e.blackLeather:e.brownLeather,_,.04);de.rotation.y=-me}}d("shoes","Rotating shoe storage",_,"ry",0,Math.PI),h("mud","Rotating shoe storage","A compact rotating rack stores shoes around a central column. Turning the shelves brings each pair forward without requiring a deep bank of shoe cubbies.",[3.2,1.2,-9.35],{action:"shoes",view:[1,1.7,-9.4]});const D=c(-3.15,0,-9.25,0,u);s(0,.18,0,1.35,.36,1.22,e.stone,D,.06),s(0,.35,0,1.16,.08,1.03,e.black,D,.055);for(const A of[-.6,.6])s(A,.62,0,.075,.64,1.15,e.glass,D);l([[-.55,.4,-.47],[-.55,1.5,-.47],[-.2,1.5,-.47]],.02,e.chrome,D),l([[-.2,1.4,-.47],[.05,.8,-.47],[.3,1.3,-.47]],.014,e.black,D),h("mud","Pet shower at arrival","A raised, easy-clean wash basin is placed beside the entry for muddy paws. A hand shower and splash panels keep the washing area contained before pets move deeper into the house.",[-3.15,.9,-9.25],{view:[-1,1.7,-9.25]}),s(0,.52,-13.45,2.8,1,.65,e.walnut,u,.02);for(const A of[-.9,0,.9])t.drawer(A,.72,-13.08,.8,.21,.5,u);const E=c(-2.45,0,-13.65,0,u);for(let A=0;A<6;A++)s(A*.17,1.75,0,.14,1.2,.14,e.walnut,E);const T=c(0,1.8,.03,0,E,!0);for(let A=0;A<5;A++)s(A*.17,-.2,0,.12,.44,.12,e.walnut,T);d("coat-hooks","Retractable timber coat hooks",T,"rx",0,-1.05),h("mud","Retractable coat hooks and London mosaic","Timber slats fold outward into coat hooks and return flush when unused. Underfoot, green diamond bands surround white and dark pinwheel tiles, carrying the London mosaic reference across the foyer floor within a green border.",[-2.1,1.75,-13.5],{action:"coat-hooks",view:[-.7,1.7,-11.2]});const w=c(-10.2,0,-12.1,0,u);for(const A of[-1.25,0]){s(A,.65,0,1.1,1.3,.85,e.white,w,.05),s(A,1.16,.445,.95,.17,.028,e.chrome,w),o(A,.65,.455,.31,.035,e.chrome,w);const oe=r(A,.65,.445,.29,.028,e.glass,w);oe.rotation.x=Math.PI/2,r(A+.33,1.18,.49,.045,.02,e.black,w).rotation.x=Math.PI/2}s(-.64,1.36,0,2.5,.075,1.05,e.walnut,w,.018),s(-.5,2.24,-.3,2.7,1.05,.44,e.walnut,w),h("cats","Washer, dryer and folding counter","Side-by-side laundry appliances sit below a continuous folding surface. Cabinets above hold laundry supplies, while the center of the room stays available for moving baskets and caring for the cats.",[-10.9,1,-11.7],{view:[-10.6,1.7,-9.7]});for(const A of[-12.8,-11.5])s(-15,.5,A,1.3,.87,1.16,e.walnut,u),s(-14.3,.42,A,.02,.6,.92,e.black,u),s(-14.25,.24,A,.55,.16,.78,e.sage,u,.07);h("cats","Low pet-bed cubbies","Two sheltered beds are built into the lowest cabinetry. Their openings are close to the floor, with removable cushions and an unobstructed route to the climbing area.",[-14.2,.5,-12.15],{view:[-12.8,1.7,-11.3]});const b=c(-7.25,0,-13.3,0,u);s(0,.58,0,1.9,1.13,.69,e.walnut,b);const y=t.drawer(0,.27,.4,1.73,.39,.61,b);for(const A of[-.4,.4])r(A,.215,-.16,.2,.09,e.chrome,y),r(A,.26,-.16,.16,.018,e.terra,y);d("pet-food","Pet food and feeding drawer",y,"pz",.4,.99),h("cats","Pet-food drawer and feeding station","Food supplies and feeding bowls are integrated into the cabinetry. The low drawer pulls forward for serving and cleaning, then closes to keep the room tidy.",[-7.25,.55,-12.8],{action:"pet-food",view:[-7.3,1.7,-10.9]}),s(-15.82,1.5,-12,.026,2.7,3.7,e.chrome,u);for(let A=0;A<7;A++)s(-15.42,.55+A*.33,-13.2+A*.46,.85,.075,.61,e.walnut,u,.025);r(-6.1,1.18,-11.4,.1,2.35,e.cream,u);for(const A of[.38,1.1,2.1])r(-6.1,A,-11.4,.48,.065,e.walnut,u);h("cats","Climbing route and scratch-resistant wall","Stepped wall perches, a tall climbing post and elevated rest platforms turn the laundry into a cat play room. A metal wall panel protects the area behind the climbing route.",[-15.2,2,-12.3],{view:[-12.7,1.7,-11.3]});const R=c(-8.85,2.9,-13.7,0,u);s(0,0,0,2,.19,.17,e.white,R);const O=c(0,0,.13,0,R,!0);s(0,0,0,1.94,.13,.1,e.chrome,O),d("clothesline","Retractable drying lines",O,"pz",.13,2.6);const M=[];for(let A=0;A<6;A++){const oe=s(-.8+A*.32,0,.1,.009,.009,.2,e.cream,R);i.dynamic.add(oe),M.push(oe)}i.animations.push(()=>{for(const A of M)A.scale.z=Math.max(.12,O.position.z),A.position.z=O.position.z/2}),h("cats","Wall-retracting six-line drying system","Six drying lines pull out from a fixed wall housing to a receiving bar across the utility area. Opening the feature extends the bar and the lines together; retracting it reels the lines back into the housing, clearing the space below.",[-8.85,2.9,-12.5],{action:"clothesline",view:[-8.2,1.7,-10.4]});const U=c(-6.55,0,-13.2,0,u);a(0,.48,0,.37,e.sage,U,1,1.25,.8),a(.18,.97,0,.17,e.sage,U,1,1.3,.9);for(let A=0;A<4;A++){const oe=i.mesh(new Ki(.06,.14,3),e.green,-.22,.62+A*.14,0,U);oe.rotation.z=Math.PI/2}for(const A of[-.095,.095])a(.28,1.05,A,.037,e.white,U),a(.305,1.06,A,.017,e.black,U);l([[-.23,.4,0],[-.53,.29,0],[-.65,.34,0]],.07,e.sage,U);for(const A of[-.18,.18])a(.16,.12,A,.13,e.sage,U,1.3,.65,.6);h("cats","Dinosaur hamper","A playful dinosaur-shaped hamper keeps laundry collection within the pet-room cabinetry. It carries the character of the reference while the rest of the room stays organized and practical.",[-6.55,.9,-13.2],{view:[-6.6,1.7,-10.7]});for(let A=0;A<9;A++){s(-14.7+A*.48,2.9,-13.34,.4,.07,.65,e.walnut,u);for(const oe of[-13.65,-13.04])l([[-14.9+A*.48,3.08,oe],[-14.5+A*.48,3.06,oe]],.012,e.cream,u)}for(const A of[-14.85,-10.7])l([[A,2.95,-13.64],[A,3.48,-13.64]],.018,e.brass,u);const V=c(-9.6,2.72,-13.15,Math.PI/2,u),N=i.mesh(new pn(.32,.32,1.3,32,1,!0),e.oak,0,0,0,V);N.rotation.z=Math.PI/2;for(const A of[2.55,3.1])s(-7.4,A,-13.5,1.4,.08,.65,e.walnut,u);for(let A=0;A<5;A++)s(-5.65,.6+A*.46,-11.6+A*.35,.72,.075,.65,e.walnut,u,.02);h("cats","Cat obstacle course: steps, bridge and tunnel","A connected play route climbs the protected wall, crosses a suspended slatted bridge, passes through a timber tunnel and reaches elevated resting shelves. Staggered platforms and a scratching post create a second way down. The route stays in the cat room, away from the office desk.",[-11.8,2.9,-13.2],{view:[-11.8,1.7,-10.8]});for(const[A,oe,ae]of[[-5.12,-12.7,"cats"],[4.87,-10.75,"mud"]]){const me=c(A,1.15,oe,-Math.PI/2,u);s(0,0,0,.5,.55,.08,e.white,me,.06);const de=r(0,0,.06,.16,.018,e.black,me);de.rotation.x=Math.PI/2;const ve=c(-.22,0,.085,0,me,!0);s(.22,0,0,.45,.5,.045,e.white,ve,.05);const xe="laundry-jet-"+ae;d(xe,"Laundry transfer port",ve,"ry",0,-1.3),h(ae,"Laundry Jet transfer port","A closable laundry-transfer inlet brings the vacuum laundry concept from your notes into the dressing and utility rooms. The ports connect conceptually to a receiving cabinet beside the washer and dryer; the model shows access and placement, without simulating laundry transport.",[A-.2,1.25,oe],{action:xe,view:[A-1.8,1.7,oe+.4]})}const B=c(-6,0,-12.3,-Math.PI/2,u);for(const A of[-.61,.61])s(A,.5,0,.08,.95,.8,e.walnut,B);s(0,.5,-.36,1.3,.95,.08,e.walnut,B),s(0,.07,0,1.3,.08,.8,e.walnut,B),s(0,1,0,1.42,.09,.94,e.white,B),s(0,1.04,.04,.92,.03,.56,e.chrome,B,.07),s(0,1.055,.04,.79,.01,.45,e.black,B,.07),l([[.38,1.06,-.27],[.38,1.48,-.27],[0,1.48,-.27],[0,1.32,-.12]],.025,e.chrome,B),s(-.45,1.09,-.25,.2,.05,.25,e.chrome,B),r(-.45,1.22,-.25,.065,.24,e.white,B),l([[-.45,1.05,-.25],[-.45,.7,-.25],[0,.5,-.25],[0,.25,-.25]],.024,e.chrome,B);const z=c(-.63,.06,.44,0,B,!0);s(.62,.42,0,1.23,.84,.035,e.walnut,z),d("pipe-cabinet","Sink pipe and soap-drain cabinet",z,"ry",0,-1.35),h("cats","Utility sink with accessible pipe cabinet","A separate utility sink handles laundry and pet cleanup. A draining soap tray leads into the service space below, and an opening cabinet door exposes the pipes for access. This keeps the utility functions independent of the foyer pet shower and bathroom vanity.",[-6.5,1.15,-12.3],{action:"pipe-cabinet",view:[-8.1,1.7,-12]});const $=c(-6.15,0,-13.45,Math.PI/4,u);s(0,.5,0,1,1,.85,e.walnut,$);const F=t.drawer(0,.58,.45,.85,.28,.67,$);d("corner-drawer","Diagonal corner drawer",F,"pz",.45,1.05);for(const A of[-.2,.2])s(A,.17,-.23,.018,.15,.44,e.walnut,F);h("cats","Diagonal corner drawers","A drawer bank pulls diagonally out of the cabinet corner. Internal dividers organize small laundry supplies, using the otherwise awkward corner beside the utility sink. The operating middle drawer shows the intended movement. The root-folder fittings compilation repeats this diagonal-drawer idea; the mechanism is already represented here and is also an option for vanity corners.",[-6.6,.7,-13.05],{action:"corner-drawer",view:[-8,1.7,-11.8]}),s(7.5,.022,-11,4.85,.03,5.75,e.white,u),s(13.1,.022,-11,5.7,.03,5.75,e.stone,u),n.wall(10.2,-12.15,.14,3.7,e.plaster),n.wall(10.2,-8.7,.14,1.4,e.plaster),s(10.2,3.05,-9.9,.14,1.2,1.3,e.plaster,u);const ee=c(10.2,0,-10.35,Math.PI/2,u,!0);s(-.62,1.3,0,1.24,2.6,.05,e.walnut,ee);const H=d("bath-door","Door between vanity and wet bathroom",ee,"ry",Math.PI/2,0);p(10.2,-9.75,.1,1.25,0,2.6,()=>!H.open);const K=new Yt;K.moveTo(-2,0),K.lineTo(2,0),K.absarc(0,0,2,0,Math.PI,!1),K.closePath();const G=i.mesh(new $n(K,{depth:.18,bevelEnabled:!1}),new gt({color:"#950d24",roughness:.52}),7.6,.18,-13.4,u);G.rotation.x=Math.PI/2;const Z=c(7.6,.18,-13.25,0,u);s(0,.6,0,2.65,1.12,.7,e.black,Z,.02),s(0,1.2,0,2.75,.1,.82,e.white,Z,.018);for(const A of[-.65,.65])r(A,1.28,.05,.27,.08,e.white,Z),l([[A,1.3,-.27],[A,1.62,-.27],[A,1.62,0]],.019,e.chrome,Z);s(0,2.04,-.42,2.7,1.5,.035,new gt({color:"#cad2cc",metalness:1,roughness:.035}),Z);const he=c(9.55,.18,-12.75,0,u);for(const A of[.2,.8,1.4,2]){s(0,A,0,.55,.06,.52,e.walnut,he);for(let oe=0;oe<3;oe++)s(0,A+.07+oe*.12,0,.46,.11,.42,[e.red,e.white,e.blackLeather][oe],he,.025)}p(7.6,-13.25,2.75,.8,.18,1.5),p(9.55,-12.75,.6,.6,0,2.5),h("vanity","Red semicircular vanity platform","The sink and towel area is its own first-floor room. Two basins and open red, black and white towel shelves stand on a low red semicircular platform. The curved edge faces an open dressing area, and a separate door leads to the toilet, Jacuzzi, shower and sauna. Design brief addition: Arrange the differently colored towels as part of the adulthood chapter, preserving the red, black and white theme on the dry side.",[7.6,.9,-12.2],{view:[7.5,1.7,-9.7]}),h("vanity","Separate wet-bathroom door","A full-height partition and closable door separate the vanity and towels from the wet bathroom. The two rooms remain next to one another in the connecting wing, preserving the original house arrangement while giving washing and spa functions distinct spaces. Video options: recessed edge pulls, articulated folding/pivot doors and switchable privacy glazing can be compared when resolving this threshold; the existing modeled door remains unchanged.",[10.2,1.5,-9.8],{action:"bath-door",view:[8.1,1.7,-10.1]});const te=c(11.65,0,-12.65,Math.PI/2,u);s(0,.4,0,2.35,.76,1.45,e.white,te,.2),s(0,.74,0,2.06,.06,1.12,e.water,te,.2);for(const A of[-.66,.66])s(0,.8,A,2.22,.1,.13,e.white,te,.05);for(const A of[-1.1,1.1])s(A,.8,0,.14,.1,1.34,e.white,te,.05);for(let A=0;A<6;A++){const oe=-.8+A%3*.8,ae=A<3?-.53:.53,me=r(oe,.64,ae,.055,.02,e.chrome,te);me.rotation.x=Math.PI/2}const ge={id:"jacuzzi",title:"Jacuzzi jets",open:!1,custom:!0};i.interactions.push(ge);for(let A=0;A<18;A++){const oe=a((A%6-2.5)*.3,.77,(Math.floor(A/6)-1)*.3,.034,e.white,te);i.dynamic.add(oe),i.animations.push((ae,me)=>{oe.visible=ge.open,oe.position.y=.77+Math.abs(Math.sin(me*.004+A))*.05,oe.scale.setScalar(.015+Math.abs(Math.sin(me*.005+A))*.025)})}l([[1.3,.1,0],[1.3,1.03,0],[1.03,1.03,0]],.024,e.chrome,te),l([[1.28,.92,.22],[1.45,.4,.3],[1.58,.85,.32],[1.48,1.15,.29]],.013,e.chrome,te);const Se=r(1.48,1.17,.29,.06,.035,e.chrome,te);Se.rotation.z=.4,p(11.65,-12.65,1.5,2.4,0,.9),h("bath","Jacuzzi with handheld shower","The Jacuzzi has visible jets around the inside of the bath, an animated bubbling-water setting, a floor-mounted filler and a handheld shower on a flexible hose. It sits in the wet room, separate from the red-platform vanity.",[11.65,1,-12.65],{action:"jacuzzi",view:[13,1.7,-10.8]});const be=c(14.6,0,-12.65,0,u);s(0,.06,0,2.35,.12,2.35,e.stone,be),s(-1.17,1.5,0,.03,3,2.35,e.glass,be),s(.6,1.5,1.14,1.14,3,.03,e.glass,be),s(0,2.98,0,.7,.04,.7,e.chrome,be),l([[.9,.9,-.9],[.9,2.1,-.9]],.02,e.chrome,be),l([[.9,1,-.9],[.64,.6,-.84],[.8,1.5,-.85]],.013,e.chrome,be),p(13.43,-12.65,.04,2.35,0,3),h("bath","Rain shower with hand shower","The clear-glass enclosure combines an overhead rainfall plate with a second handheld shower on a flexible hose. An open section of the front provides entry from the wet room’s central aisle. Design brief addition: The floor brief calls for a matte gray-to-dark, organic surface with few joints and a dry-feeling walking route. Diatomaceous-earth panels, stone slabs, volcanic stone, composite concrete and resin-coated pebble remain unresolved samples; see the integration plan for the full comparison.",[14.6,1.8,-12.65],{view:[13.9,1.7,-10.6]});const ke=c(14.6,0,-9.1,0,u);for(const A of[-1.15,1.15])s(A,1.28,0,.08,2.55,1.75,e.oak,ke);for(let A=-1.1;A<1.11;A+=.12)s(A,1.28,.82,.065,2.55,.065,e.oak,ke);for(const A of[.43,.86])s(0,A,.48,2.2,.08,.56,e.oak,ke);s(.63,1.27,-.9,1.05,2.54,.03,e.glass,ke),r(.7,.35,.1,.24,.6,e.black,ke);for(let A=0;A<7;A++)a(.7+(A%3-1)*.1,.7,.1+(Math.floor(A/3)-1)*.09,.065,e.stone,ke);h("bath","Timber sauna","A compact sauna shares the wet room with the Jacuzzi and shower. Timber lining, two bench heights and a stone-topped heater face a glazed front, with a clear doorway off the central aisle.",[14.6,1.2,-9.5],{view:[13,1.7,-10.6]}),s(11.25,.35,-8.65,.65,.64,.85,e.white,u,.13),s(11.25,.76,-8.35,.65,.87,.2,e.white,u,.04);const se=o(11.25,.69,-8.82,.23,.04,e.white,u);se.rotation.x=Math.PI/2,s(12.03,1.28,-8.88,.07,2.56,1.45,e.walnut,u),p(11.25,-8.6,.7,.9,0,1.3),h("bath","Screened toilet in the wet room","The toilet has a small timber-screened alcove inside the wet bathroom. Keeping it beyond the separate vanity-room door gives the sink and towel area a different level of privacy. Video options: a quick-change toilet-roll holder and, for a compact future guest WC, a cistern-top handwash basin.",[11.25,1,-9],{view:[12,1.7,-10.4]});const pe=c(5,n.LEVEL,-11.5,0,n.upper);s(0,.25,0,2.9,.45,2.9,e.walnut,pe,.07),s(0,.54,0,2.74,.28,2.74,e.cream,pe,.13),s(0,.735,.46,2.77,.13,1.82,e.sage,pe,.065),s(0,.92,-1.48,3.05,1.64,.15,e.walnut,pe,.06);for(const A of[-.8,.8])s(A,.78,-1.04,1.28,.2,.65,e.cream,pe,.095);for(const A of[-2.28,2.28])s(A,.41,-1.07,.83,.81,.83,e.walnut,pe,.025),t.lamp(pe,A,.84,-1.07,"turkish");h("bedroom","Large upstairs bedroom","The bedroom occupies a taller volume set behind the right-hand wing, above the connecting piece, with the courtyard directly below its glass front. An Alaskan-king-scale bed and low timber furniture keep the middle of the room calm, while wardrobes and seating occupy the ends. Design brief addition: Carry blue, orange and brown accents, art and neurodiversity themes into this college-years chapter. The current office remains downstairs in the library.",[5,n.LEVEL+.9,-11.1],{view:[1.5,n.LEVEL+1.7,-9.25]});for(let A=11;A<16;A+=1.5)s(A,n.LEVEL+1.42,-13.5,1.42,2.84,.76,e.walnut,n.upper),s(A,n.LEVEL+1.42,-13.1,1.34,2.73,.035,e.green,n.upper),s(A+.53,n.LEVEL+1.3,-13.065,.02,.38,.03,e.brass,n.upper);return t.sofa(n.upper,.1,n.LEVEL,-10.5,3,Math.PI,e.cream),h("bedroom","Pajamas wardrobe and reading area","Full-height cabinets provide bedroom storage, including a dedicated place for pajamas and everyday clothing. A small seating area faces the courtyard and keeps the bed from becoming the only place to relax upstairs.",[12.5,n.LEVEL+1.4,-12.3],{view:[9,n.LEVEL+1.7,-9]}),h("bedroom","Courtyard balcony","A narrow balcony extends from the bedroom toward the labyrinth. Its clear balustrade preserves the view of the two water gardens and the long glass fronts below.",[3.5,n.LEVEL+.7,-6.6],{view:[3.5,n.LEVEL+1.7,-9]}),u}function av(i,e,t,n){const{box:s,cyl:r,ball:a,tube:o,group:l,feature:c}=i,h=l();h.name="Masonry, cedar and planted approach";const d=["#c1b294","#b6a68b","#c7b99f","#bbaa8e"].map(u=>new gt({color:u,map:e.stone.map,bumpMap:e.stone.bumpMap,bumpScale:.024,roughness:.92}));for(const u of[-12.5,12.5])for(let v=0;v<21;v++)for(let m=0;m<17;m++){let g=u-3.3+m*.4+v%2*.2;g>u+3.43||u<0&&g>-13.72&&g<-11.28&&v*.171>.65&&v*.171<3.12||s(g,.086+v*.171,12.145,.386,.157,.075,d[(v+m)%4],h)}for(const u of[-16.15,16.15])for(let v=0;v<21;v++)for(let m=0;m<49;m++)s(u,.086+v*.171,-7.8+m*.4+v%2*.2,.065,.157,.386,d[(v+m)%4],h);for(const u of[-1,1])for(let v=0;v<9;v++)for(let m=0;m<9;m++)s(u*(2.55+m*.73),.12+v*.241,11.105,.71,.224,.11,d[(v+m)%4],h,.015);for(const[u,v]of[[7.6,10.2],[13.8,16]])for(let m=u;m<v;m+=.16)s(m,n.LEVEL+1.6,-7.935,.145,3.15,.075,e.walnut,n.upper);for(const u of[-16,-9,9,16])s(u,3.46,12,.18,.26,.65,e.oak,n.roofs);const f=i.interactions.find(u=>u.id==="gate");s(1.55,1.08,.015,1.25,2.1,.07,e.walnut,f.target);const p=n.gateRight;p&&s(-1.55,1.08,.015,1.25,2.1,.07,e.walnut,p);for(const u of[-1,1])for(let v=0;v<3;v++){const m=u*(4.4+v*2.2),g=15.4+v%2*2.1,S=-.25-v*.14;s(m,S-.12,g,3.5,.43,2.55,e.stone,h,.02),s(m,S+.11,g,3.35,.03,2.4,e.soil,h);for(let x=0;x<6;x++){const _=m+(x%3-1)*.91,D=g+(Math.floor(x/3)-.5)*.85;for(let E=0;E<9;E++){const T=E*2.399,w=a(_+Math.cos(T)*.24,S+.4,D+Math.sin(T)*.24,.28,E%2?e.leaf:e.leafLight,h,.12,1.6,.45);w.rotation.z=Math.cos(T)*.8,w.rotation.x=Math.sin(T)*.8}for(let E=0;E<4;E++)o([[_+.12*E,S+.16,D],[_+.12*E,S+.72+.07*E,D+.1]],.008,e.leaf,h),a(_+.12*E,S+.74+.07*E,D+.1,.045,e.red,h,.7,1.8,.7)}}for(const[u,v]of[[-2.8,14.1],[2.8,14.1],[-8.8,19.2],[8.8,19.2]])s(u,-.21,v,1.27,.67,1.2,e.darkWood,h,.015),t.plant(h,u,-.2,v,1.4);for(const[u,v,m]of[[-22,16,8],[23,16,9],[-24,-15,7],[23,-17,8],[-24,0,7]]){r(u,m/2-.75,v,.21,m,e.walnut,h,.12,12);for(let g=0;g<11;g++){const S=g*2.399,x=1.5+g%3*.5,_=m-1+g%3*.6,D=[u+Math.cos(S)*x,_,v+Math.sin(S)*x];o([[u,m*.52,v],[u+Math.cos(S)*x*.45,_-.8,v+Math.sin(S)*x*.45],D],.075,e.darkWood,h);for(let E=0;E<4;E++)a(D[0]+Math.sin(E*3)*.55,D[1]+E*.16,D[2]+Math.cos(E*2)*.6,.8+E%2*.24,g%2?e.leaf:e.leafLight,h,1,.68,1)}}for(const u of[-1,1])for(const v of[13,15.5,18])r(u*2.25,0,v,.027,.5,e.black,h),r(u*2.25,.24,v,.09,.045,e.glow,h);s(0,-.86,23,50,.12,2.8,e.plaster,h),s(0,-.94,28,100,.14,7.2,e.carpetNeutral,h),c("courtyard","Low gables and timber eaves","Broad, shallow-pitched roofs cap the two projecting wings. Dark roof edges, deep cedar-toned soffits and exposed beams follow the exterior reference. The taller bedroom sits behind them, preserving the sheltered courtyard composition. Design brief addition: Aluminum roofing is an additional material option; the present low-gabled form remains the selected massing.",[12.5,4.45,12],{view:[22,5.4,27]}),c("courtyard","Warm masonry and recessed timber gate","Pale, warm masonry gives the street-facing wings a grounded appearance. The timber gate sits back between them, with a stepped stone path, low retaining walls and layered planting guiding the approach. The gate enters the courtyard; the house door remains in the connecting wing.",[4.5,1.5,11.1],{view:[0,2.2,21]})}function ov(i,e,t,n){const{box:s,cyl:r,ball:a,tube:o,group:l,feature:c,toggle:h}=i;for(const u of[-1.8,-.7])s(9.27,1.12,u,.48,.07,1.02,e.walnut);c("living","Windowsill display shelves","Shallow timber shelves sit at counter height along the glass for plants, a drink or a small display. The rotated L-shaped bar stands farther inside, facing the kitchen and refrigerators.",[9.3,1.2,-.7],{view:[10.6,1.7,.2]});const d=l(12.1,1.18,-.2,Math.PI/2);r(0,.2,0,.14,.36,e.glass,d),r(0,.018,0,.18,.035,e.walnut,d),r(0,.4,0,.12,.035,e.walnut,d),r(0,.16,0,.105,.19,e.terra,d),o([[.13,.3,0],[.23,.38,0],[.26,.36,0]],.018,e.glass,d);for(const u of[.38,.68])r(u,.07,0,.09,.14,e.white,d),r(u,.145,0,.073,.004,e.darkWood,d);const f=l(15.4,0,2.75,-Math.PI/2);s(0,1.45,0,1.16,2.9,.48,e.walnut,f);for(let u=.3;u<2.8;u+=.5){s(0,u,.27,1.1,.045,.6,e.walnut,f);for(let v=0;v<4;v++)r(-.4+v*.27,u+.19,.3,.073,.32,v%2?e.green:e.terra,f,.053),r(-.4+v*.27,u+.39,.3,.027,.09,e.black,f)}s(13.58,.93,10.95,.48,.075,.2,e.black),s(13.58,1.11,10.99,.38,.29,.035,e.black),s(13.33,1.11,10.99,.11,.3,.05,e.blue,void 0,.018),s(13.83,1.11,10.99,.11,.3,.05,e.red,void 0,.018),s(14.4,.61,11.1,.48,.73,.48,e.black,void 0,.025);for(const u of[.45,.76])i.torus(14.4,u,10.847,.1,.018,e.blue);c("living","Nintendo Switch and gaming computer","A docked game console and a compact gaming computer share the media wall. They sit beside the television and controller storage, keeping social gaming in the living wing and the work computer in the library. Video idea: a transparent display side panel can show computer information, music or artwork, with internal illumination and service access.",[14,1.12,10.8],{view:[13.8,1.7,9.1]});const p=l(9.65,0,8.9);r(0,.28,0,.26,.55,e.green,p),r(0,.57,0,.31,.17,e.green,p),o([[0,.64,0],[.08,.92,0],[0,1.12,0]],.025,e.leaf,p),a(0,1.23,0,.23,e.red,p);for(let u=0;u<8;u++){const v=u*2.399;a(Math.cos(v)*.2,1.24+(u%3-.9)*.1,Math.sin(v)*.2,.035,e.white,p)}s(0,1.2,.2,.27,.035,.06,e.white,p,.015);for(const u of[-1,1]){const v=l(u*9.14,0,2,0,void 0,!0);for(let g=0;g<68;g++)s(0,1.74,-9.8+g*.29,.1,3.43,.245,u<0?e.green:e.cream,v,.025);v.scale.z=.025;const m=u<0?"library-curtains":"living-curtains";i.interactions.push({id:m,title:"Blackout curtains",open:!1,target:v,custom:!0}),i.animations.push(g=>{const S=i.interactions.find(x=>x.id===m);v.scale.z=mi.damp(v.scale.z,S.open?1:.025,6,g)}),c(u<0?"library":"living","Courtyard blackout curtains","Ceiling-height curtains can draw across the courtyard glazing for privacy and light control. The library uses deep green fabric; the social wing uses a warm neutral so its black, white and brown palette stays intact.",[u*9.2,2.8,2],{action:m,view:[u*11.1,1.7,2.8]})}for(let u=0;u<11;u++)o([[1.6+u*.27,n.LEVEL+2.75,-13.4],[1.6+u*.27,n.LEVEL+2.58,-12.6],[1.6+u*.27,n.LEVEL+2.75,-11.8]],.012,e.cream,n.upper),o([[1.6,n.LEVEL+2.73,-13.4+u*.16],[3,n.LEVEL+2.57,-13.4+u*.16],[4.3,n.LEVEL+2.73,-13.4+u*.16]],.012,e.cream,n.upper);c("bedroom","Ceiling net","A woven ceiling net brings the playful overhead detail from the bedroom notes into the model. Its timber-framed perimeter and woven grid make its intended location visible; structural support and its eventual use remain design decisions.",[3,n.LEVEL+2.7,-12.6],{view:[.3,n.LEVEL+1.7,-10.3]})}function lv(i,e,t,n){const{box:s,cyl:r,ball:a,torus:o,tube:l,group:c,feature:h,toggle:d,collider:f,textLabel:p}=i,u=c();u.name="Backyard gardens and detached studio";const v=-.8;s(0,v-.09,-33,28,.18,10,e.stone,u);for(const M of[-14,-4,6,14])s(M,v+1.7,-33,.18,3.4,10,M===6?e.plaster:e.stone,u),f(M,-33,.18,10,v,3);s(0,v+1.7,-38,28,3.4,.18,e.stone,u),f(0,-38,28,.18,v,3),n.gable(0,-33,29.2,11,2.75,.78,n.roofs);function m(M,U,V=e.stone){s(M,v+1.7,-28,U,3.4,.16,V,u),f(M,-28,U,.16,v,3)}m(-12.5,3),m(-5.5,3),m(-2.8,2.4,e.glass),m(3.6,4.8,e.glass),m(7.25,2.5,e.glass),m(12.5,3,e.glass);for(const[M,U]of[[-9,4],[-.2,2.8],[9.75,2.5]])s(M,v+3.08,-28,U,.64,.18,e.walnut,u);const g=c(-9,2.18,-28,0,u,!0);for(let M=0;M<7;M++)s(0,-.21-M*.42,0,4,.4,.095,e.walnut,g);const S=d("garage-door","Sectional garage door",g,"rx",0,Math.PI/2);f(-9,-28,4,.18,v,2.5,()=>!S.open);for(const[M,U,V]of[["studio-door",-1.6,2.8],["flex-door",8.5,2.5]]){const N=c(U,v,-28,0,u,!0);s(V/2,1.36,0,V,2.72,.04,e.glass,N);for(const z of[0,V])s(z,1.36,0,.055,2.76,.06,e.black,N);s(V-.12,1.3,.08,.025,.45,.03,e.brass,N);const B=d(M,M==="studio-door"?"Studio entrance":"Flex-room entrance",N,"ry",0,Math.PI/2);f(U+V/2,-28,V,.15,v,2.2,()=>!B.open)}for(let M=-15;M>-28;M-=1.4)s(19,v+.02,M,2.8,.08,1.2,e.stone,u);for(let M=-9;M<20;M+=1.4)s(M,v+.02,-26,1.2,.08,2.8,e.stone,u);s(-9,v+.015,-24.3,4.2,.05,7.2,e.stone,u),h("garage","Detached garage","The backyard building keeps the garage, art workshop and clean gym/guest room together under one low gabled roof. Full-height partitions separate the three spaces, each with its own outside access. The garage door opens overhead.",[-9,1.2,-28],{action:"garage-door",view:[-9,1,-23.5]}),s(-12.95,v+.9,-34,1.5,1.8,6.4,e.walnut,u);for(let M=0;M<4;M++)s(-12.15,v+.7,-36.3+M*1.5,.05,1.2,1.35,e.darkWood,u),s(-12.1,v+.8,-36.3+M*1.5,.035,.03,.4,e.brass,u);for(let M=0;M<6;M++)s(-10.8+M%3*1.2,2.18,-36+Math.floor(M/3)*1.2,1.05,.46,1.02,e.black,u,.025),s(-10.8+M%3*1.2,2.45,-36+Math.floor(M/3)*1.2,1.17,.05,1.15,e.chrome,u);for(const M of[-12.1,-7.4])s(M,2.63,-35.4,.035,.5,.035,e.chrome,u);h("garage","Cabinets and overhead storage bins","Long cabinets hold tools and household supplies beside an open parking bay. Ceiling-mounted bins use the back portion of the garage for seasonal storage while keeping the vehicle route and door travel clear. Video ideas: reserve a move-in kit for garment bags, soft glass wraps, mattress-carrying straps and vacuum bags, plus ventilated storage for outdoor play equipment.",[-11,1.6,-35.5],{view:[-8.5,1,-32.4]}),f(-12.95,-34,1.5,6.4,v,1.2),f(.8,-33,3.8,2.2,v,.2);for(const M of[-2.9,4.9])f(M,-34,1.2,6.5,v,.2);const x=c(0,v,0,0,u);t.table(x,.8,.94,-33,3.8,2.2,e.walnut);for(const M of[-2.9,4.9]){const U=c(M,0,-34,M<0?Math.PI/2:-Math.PI/2,x);s(0,.47,0,6.4,.92,1.1,e.walnut,U),s(0,.98,0,6.5,.09,1.2,e.white,U);for(let V=0;V<4;V++)for(const N of[.25,.64])t.drawer(-2.4+V*1.6,N,.58,1.46,.32,.95,U)}for(const[M,U,V]of[[-2.05,e.white,"WHITEBOARD"],[.7,e.terra,"CORKBOARD"],[3.45,e.black,"CHALKBOARD"]])s(M,2,-37.85,2.5,1.4,.055,U,x),p(V,1.7,.15,U===e.black?"#f2e6cd":"#4f5144",x,M,2.55,-37.81);l([[-3.3,3.15,-36.9],[5.3,3.15,-36.9]],.015,e.chrome,x);for(let M=0;M<4;M++)l([[-2.5+M*2.1,3.15,-36.9],[-2.5+M*2.1,2.1,-36.9]],.007,e.chrome,x),s(-2.5+M*2.1,1.8,-36.9,1.05,.85,.06,e.paper,x);for(let M=0;M<7;M++)r(-.4+M*.35,1.08,-33,.08,.22,e.bookColors[M],x),l([[-.4+M*.35,1.05,-33],[-.36+M*.35,1.43,-33]],.012,e.walnut,x);const _=c(3.5,0,-30.2,.3,x);for(const M of[-.5,.5]){const U=s(M,1,0,.055,2,.055,e.oak,_);U.rotation.z=M*.17}s(0,1.42,0,1.2,1.3,.07,e.paper,_),s(0,.75,.08,1.35,.065,.17,e.walnut,_),h("studio","Art, craft and workshop studio","A large central worktable is surrounded by craft cabinets, long cleanup-friendly worktops and an easel. A whiteboard, corkboard and chalkboard line the back wall, with overhead cables for hanging work in progress. The studio has its own entrance and enclosed walls separating it from the garage and guest/gym room.",[.8,.9,-33],{view:[.8,1,-29.6]}),h("studio","Studio entrance","The studio opens directly onto the backyard path. Its separate entrance lets you carry materials and works in progress in and out without taking them through the house or clean guest room.",[-.2,.6,-28],{action:"studio-door",view:[0,1,-25]});const D=c(0,v,0,0,u);s(10,.025,-33,7.7,.025,9.7,e.carpetNeutral,D);const E=c(13.68,.32,-35.1,-Math.PI/2,D,!0),T=c(0,0,0,0,E,!0);s(0,1.15,0,1.7,2.3,.13,e.walnut,T,.02),s(0,1.15,-.17,1.55,2.15,.25,e.cream,T,.06),s(0,.38,-.33,1.25,.35,.14,e.cream,T,.06);const w=d("guest-bed","Guest-room fold-down bed",T,"rx",0,Math.PI/2);f(12.55,-35.1,2.4,1.75,v,1,()=>w.open);for(const M of[-35.77,-34.43]){const U=s(11.55,.13,M,.055,.26,.055,e.walnut,D);i.dynamic.add(U),U.visible=!1,i.animations.push(()=>U.visible=w.open)}h("flex","Guest bed in the backyard flex room","The guest bed has moved out of the library into a clean, enclosed room in the backyard building. It lowers from the side-wall cabinet when needed, leaving a clear central floor for exercise when folded away. A solid partition separates this room from the art workshop.",[12.6,0,-35.1],{action:"guest-bed",view:[10,1.4,-32.2]}),s(8.25,1.42,-37.4,3.6,2.8,.7,e.walnut,D),s(8.25,1.42,-37.02,3.5,2.72,.035,new gt({color:"#cad2cc",metalness:1,roughness:.035}),D),f(8.25,-37.4,3.6,.8,v,2.2);for(const M of[6.55,9.95])s(M,1.42,-36.99,.07,2.85,.1,e.walnut,D);s(8.25,2.25,-36.94,1.4,.85,.08,e.black,D),p("MOVE / REST",1.05,.12,"#d5c29c",D,8.25,2.25,-36.88);const b=c(8.1,0,-35.4,0,D);s(0,.14,0,1.1,.21,2.3,e.black,b,.07),s(0,.26,0,.78,.02,1.8,e.carpetNeutral,b);for(const M of[-.53,.53])l([[M,.16,-.8],[M,1.2,-.8],[M,1.2,-.36]],.035,e.chrome,b);s(0,1.3,-.76,1.07,.13,.43,e.black,b),f(8.1,-35.4,1.15,2.35,v,.6);const y=c(11.75,0,-36.8,0,D);l([[0,3.48,0],[0,2.58,0]],.015,e.chrome,y),r(0,1.89,0,.25,1.35,e.brownLeather,y);for(const M of[1.35,2.42])o(0,M,0,.25,.017,e.black,y).rotation.x=Math.PI/2;s(6.18,1.75,-32,.09,3.4,3.4,e.walnut,D);for(let M=0;M<23;M++)a(6.27,.35+M%6*.49,-33.35+Math.floor(M/6)*.85,.11,[e.red,e.blue,e.green,e.white][M%4],D,.55,1,1.3);for(const M of[-31.7,-30.9])l([[7.15,3.48,M],[7.15,1.92,M],[7.15,.16,M]],.025,e.cream,D);for(let M=0;M<7;M++)s(7.15,.43+M*.4,-31.3,.075,.075,.85,e.walnut,D);s(7.7,.1,-31.7,2.6,.18,3.2,e.sage,D,.04),h("flex","Gym, mirrored storage and climbing corner","The clean flex room brings back the treadmill, boxing bag, wall mirror and television, with storage beside the equipment. A compact climbing wall, hanging ropes and rope ladder occupy a padded corner. The open center doubles as guest circulation when the bed is lowered.",[8.7,1,-32.1],{view:[11,1,-29.8]}),h("flex","Separate flex-room entrance","A separate outside entrance gives overnight guests direct access from the backyard. The room stays enclosed from the workshop and garage, keeping craft dust and vehicle storage out of the exercise and sleeping space. Design brief addition: An attached suite with its own entrance for Martin or parents remains a separate future option. The current gym/guest room has not been turned into that suite.",[9.75,.7,-28],{action:"flex-door",view:[10,1,-25.5]});const R=["Lavender & thyme","Chamomile & yarrow","Vegetables","Roses & dog rose"];for(let M=0;M<4;M++){const U=-4+M%2*8,V=-18.2-Math.floor(M/2)*4.2;s(U,-.55,V,5.8,.5,2.4,e.walnut,u),f(U,V,5.8,2.4,v,-.3),s(U,-.29,V,5.6,.05,2.2,e.soil,u);for(let N=0;N<24;N++){const B=U-2.4+N%8*.69,z=V-.7+Math.floor(N/8)*.7,$=M===2?.3:.55;l([[B,-.28,z],[B,$-.28,z]],.014,e.leaf,u);for(let F=0;F<3;F++)a(B+(F-1)*.065,$-.23+F*.045,z,.085,M===0?e.blue:M===1?e.white:M===2?e.leafLight:e.red,u,.7,1.3,.7)}p(R[M],2.8,.25,"#e5d5b1",u,U,-.28,V+1.23)}h("garden","Backyard herb, flower and vegetable beds","Raised beds behind the house hold the named planting groups from your notes: lavender and thyme; chamomile and yarrow; vegetables; roses and dog rose. Clear paths run between the beds and onward to the detached building. Video idea: include a drying basket, hooks and a refill point for garden water-play equipment; courtyard water gardens remain ornamental.",[0,.2,-20.3],{view:[0,3,-15.5]});for(let M=0;M<6;M++){const U=-19-M%2*5,V=-20-Math.floor(M/2)*7,N=[e.red,e.red,e.terra][Math.floor(M/2)];r(U,1,V,.12,3.6,e.walnut,u,.08,12);for(let B=0;B<9;B++){const z=B*2.399,$=U+Math.cos(z)*1.1,F=V+Math.sin(z)*1.1,ee=2+B%3*.4;l([[U,.8,V],[$,ee,F]],.04,e.walnut,u),a($,ee+.25,F,.72,e.leaf,u,1,.8,1);for(let H=0;H<3;H++)a($+Math.sin(H*2)*.55,ee,F+Math.cos(H*2)*.55,.075,N,u)}}h("garden","Apple, cherry and pomegranate orchard","A small orchard runs along the side of the backyard, beyond the library wing. Paired rows represent the apple, cherry and pomegranate trees named in the reference planting list. Their spacing preserves a walking route between the trees and the studio path.",[-20,1.3,-26],{view:[-16,2,-22]});const O=c(10,-.8,-20.3,0,u);for(let M=0;M<6;M++)s(0,1.4,-1.5+M*.6,.055,2.8,.055,e.walnut,O);for(let M=0;M<6;M++)s(0,.25+M*.48,0,.055,.055,3.2,e.walnut,O);for(let M=0;M<36;M++){const U=.2+M%6*.43,V=-1.4+Math.floor(M/6)*.55;a(.04,U,V,.17,e.leaf,O,.35,1,1.2)}s(8.9,-.55,-22.5,1.8,.5,2.4,e.walnut,u),s(8.9,-.29,-22.5,1.65,.045,2.2,e.soil,u);for(let M=0;M<6;M++){const U=8.5+M%2*.8,V=-23.2+Math.floor(M/2)*.7;for(let N=0;N<7;N++){const B=N*2.399,z=a(U+Math.cos(B)*.16,-.16,V+Math.sin(B)*.16,.17,e.leafLight,u,.45,.3,1.5);z.rotation.y=-B}}return p("Ivy & mandrakes",2.1,.22,"#e5d5b1",u,9.1,-.2,-21.25),f(8.9,-22.5,1.8,2.4,v,-.3),h("garden","Ivy trellis and mandrake planting","An ivy-covered timber trellis gives the garden a vertical edge beside a small dedicated mandrake bed. These complete the ornamental and medicinal-garden plants named in your reference list, placed behind the house near the other growing beds.",[9.5,.5,-21.1],{view:[7.5,1.5,-19.3]}),u}function cv(i,e,t){const{box:n,cyl:s,ball:r,tube:a,group:o,feature:l,textLabel:c}=i;function h(v,m,g,S,x,_,D){const E=o(m,g,S,0,v);n(0,0,0,x+.09,_+.09,.065,e.darkWood,E),n(0,0,.04,x+.035,_+.035,.015,e.brass,E);let T=e.paper;if(typeof window<"u"){const w=new o1().load(D);w.colorSpace=wt,T=new gt({map:w,roughness:.85})}return i.mesh(new ns(x,_),T,0,0,.055,E),E}h(void 0,0,2.24,-13.84,1.06,1.58,"museum-images/art-01.webp"),l("mud","Adam and Eve in the foyer","A new generated allegorical painting of Adam and Eve hangs above the foyer chest. The tree, serpent and clothed figures interpret the named theme in your notes.",[0,2.25,-13.7],{view:[0,1.7,-11.6]});const d=o(15.87,0,10.23,-Math.PI/2);h(d,-.78,2.52,0,1.12,.847,"museum-images/art-02.webp"),h(d,.6,2.58,0,.78,.9,"museum-images/art-03.webp"),h(d,1.1,1.39,0,.53,.71,"museum-images/art-03.webp"),h(d,-.78,1.24,0,.45,.67,"museum-images/art-01.webp");for(const[v,m,g]of[[-.05,1.02,.66],[-.12,1.8,.62]])n(v,m,.23,g,.055,.46,e.walnut,d),t.sculpture(d,v,m+.04,.25,m<1.1?0:2,.72);l("living","Collected art on the perpendicular gallery wall","The gallery now occupies the short wall at right angles to the TV wall. It presents new generated interpretations of Eros and Psyche, Hercules and the Minotaur, and Adam and Eve. These original images carry the mythological subjects from your notes into the room. Design brief addition: Extend the collected-art brief with friends’ artwork and film memorabilia, chosen personally and grouped into a coherent gallery.",[15.65,2.25,10.1],{view:[13.3,1.7,9.4]});const f=o(15.42,0,8.64,-Math.PI/2);r(0,.62,0,.3,e.red,f,1,1.16,.62);for(const v of[-.14,.14])a([[v,.4,0],[v,.19,.03]],.035,e.cream,f),r(v,.14,.09,.09,e.white,f,1.25,.65,1.5),r(v*.65,.74,.175,.045,e.white,f,.8,1.2,.3),r(v*.65,.735,.19,.018,e.black,f,1,1,.4);c("m",.24,.22,"#ffffff",f,0,.55,.192);for(const v of[-1,1])a([[v*.26,.67,0],[v*.4,.5,.02]],.025,e.cream,f),r(v*.42,.49,.04,.065,e.white,f);const p=o(14.7,.8,6.5,-Math.PI/2);r(0,0,0,.27,e.terra,p,1,1,.3);for(let v=0;v<14;v++){const m=v*Math.PI/7,g=n(Math.cos(m)*.31,Math.sin(m)*.31,0,.07,.17,.1,e.terra,p,.025);g.rotation.z=m-Math.PI/2}for(const v of[-.09,.09])r(v,.06,.08,.024,e.black,p,1,1,.4);a([[-.12,-.035,.08],[0,-.11,.085],[.12,-.035,.08]],.013,e.black,p);const u=o(9.65,0,7.9);r(0,.26,0,.22,e.white,u,1,1.2,.8);for(const v of[-.09,.09])r(v,.34,.155,.065,e.black,u,1,1,.3),r(v,.34,.173,.022,e.white,u);n(0,.26,.19,.055,.075,.035,e.terra,u),t.plant(u,0,.3,0,.47),l("living","Playful collectible figures and planters","The room brings back the red candy-character figure and smiling sun cushion visible in your décor reference, alongside a small owl planter and the game-inspired pipe planter. These are three-dimensional interpretations of the collected objects, kept as accents within the black, white and brown room. Design brief addition: A ceramic fox planter is an additional personal object for the next furnishing pass.",[15.32,.8,8.65],{view:[13.3,1.7,8.3]})}function hv(i,e,t,n){i(0,.77,.085,t+.04,.055,.73,e.walnut,n),i(-.115,.77,.465,t-.19,.055,.03,e.walnut,n),i(t/2-.045,.77,.465,.13,.055,.03,e.walnut,n);const s=t/2-.16;i(s,.748,.465,.1,.01,.03,e.walnut,n),i(s,.793,.465,.1,.01,.03,e.walnut,n),i(s,.77,.469,.1,.035,.02,e.darkWood,n);for(const r of[-.029,.021])i(s+r,.761,.48,.011,.003,.001,e.black,n),i(s+r,.779,.48,.011,.003,.001,e.black,n),i(s+r+.014,.77,.48,.006,.006,.001,e.black,n)}function uv(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function ba(i,e,t,n,s=!0){const r=document.createElement("canvas");r.width=i[0],r.height=i[1];const a=r.getContext("2d");t(a,i[0],i[1],uv(n));const o=new Lr(r);return o.wrapS=o.wrapT=gn,o.repeat.set(1/e[0],1/e[1]),o.anisotropy=8,s&&(o.colorSpace=wt),o}const dv=i=>new je(i);function ii(i,e){const t=i.clone(),n={h:0,s:0,l:0};return t.getHSL(n),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l+e))),"#"+t.getHexString()}function gs(i,e,t,n,s,r,a=2){for(let o=0;o<s;o++){const l=n()>.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${r*n()})`,i.fillRect(n()*e,n()*t,a*(.5+n()),a*(.5+n()))}}const fv={brick:{px:[1024,512],m:[1.2,.6],bump:!0,draw:i=>(e,t,n,s)=>{e.fillStyle=ii(i,.12),e.fillRect(0,0,t,n);const r=10,a=n/r;for(let o=0;o<r;o++){const l=t/4,c=o%2?l/2:0;for(let h=-1;h<5;h++){const d=h*l+c;e.fillStyle=ii(i,(s()-.5)*.12),e.fillRect(d+3,o*a+3,l-6,a-5),gs(e,0,0,s,0,0)}}gs(e,t,n,s,9e3,.08,2)}},plaster:{px:[512,512],m:[2.5,2.5],draw:i=>(e,t,n,s)=>{e.fillStyle="#"+i.getHexString(),e.fillRect(0,0,t,n);for(let r=0;r<60;r++){const a=s()*t,o=s()*n,l=30+s()*90,c=e.createRadialGradient(a,o,0,a,o,l),h=.035*s();c.addColorStop(0,s()>.5?`rgba(255,255,255,${h})`:`rgba(120,100,80,${h})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,2*l,2*l)}gs(e,t,n,s,6e3,.03,1.5)}},wood:{px:[1024,1024],m:[2.4,2.4],draw:i=>(e,t,n,s)=>{const a=n/13;for(let o=0;o<13;o++){let l=-s()*t*.5;for(;l<t;){const c=t*(.35+s()*.5),h=ii(i,(s()-.5)*.12);e.fillStyle=h,e.fillRect(l,o*a,c,a);for(let d=0;d<14;d++){e.strokeStyle=`rgba(40,20,10,${.05+s()*.08})`,e.lineWidth=.6+s()*1.4,e.beginPath();const f=o*a+s()*a;e.moveTo(l,f);for(let p=0;p<=8;p++)e.lineTo(l+c*p/8,f+Math.sin(p*.9+s())*2.2);e.stroke()}e.fillStyle="rgba(30,15,5,0.35)",e.fillRect(l,o*a,2,a),l+=c}e.fillStyle="rgba(30,15,5,0.35)",e.fillRect(0,o*a,t,1.5)}}},boards:{px:[512,512],m:[1.6,1.6],draw:i=>(e,t,n,s)=>{const a=n/16;for(let o=0;o<16;o++){e.fillStyle=ii(i,(s()-.5)*.1),e.fillRect(0,o*a,t,a);for(let l=0;l<6;l++){e.strokeStyle=`rgba(60,30,10,${.05+s()*.06})`,e.beginPath();const c=o*a+s()*a;e.moveTo(0,c),e.bezierCurveTo(t*.3,c+2,t*.6,c-2,t,c+s()),e.stroke()}e.fillStyle="rgba(20,10,0,0.45)",e.fillRect(0,o*a,t,1.4)}}},terrazzo:{px:[1024,1024],m:[1.2,1.2],draw:i=>(e,t,n,s)=>{e.fillStyle="#"+i.getHexString(),e.fillRect(0,0,t,n);const r=["#8a7f72","#c7b9a4","#6f6a63","#d9cfc0","#b79a73","#a9a196","#e8dfd2","#9a5a3c","#4f6b66"];for(let a=0;a<2600;a++){e.fillStyle=r[Math.floor(s()*r.length)];const o=s()*t,l=s()*n,c=1+s()*s()*9;e.beginPath();const h=5+Math.floor(s()*3);for(let d=0;d<h;d++){const f=d/h*Math.PI*2,p=c*(.6+s()*.6);e.lineTo(o+Math.cos(f)*p,l+Math.sin(f)*p)}e.fill()}}},paving:{px:[1024,1024],m:[2.4,2.4],bump:!0,draw:i=>(e,t,n,s)=>{e.fillStyle=ii(i,-.18),e.fillRect(0,0,t,n);const r=4,a=n/r;for(let o=0;o<r;o++){const l=t/2,c=o%2?l/2:0;for(let h=-1;h<3;h++)e.fillStyle=ii(i,(s()-.5)*.07),e.fillRect(h*l+c+3,o*a+3,l-6,a-6)}gs(e,t,n,s,22e3,.05,2)}},concrete:{px:[512,512],m:[3,3],draw:i=>(e,t,n,s)=>{e.fillStyle="#"+i.getHexString(),e.fillRect(0,0,t,n);for(let r=0;r<80;r++){const a=s()*t,o=s()*n,l=20+s()*120,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,`rgba(${s()>.5?"255,255,255":"60,55,50"},${.05*s()})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}gs(e,t,n,s,8e3,.05,1.5)}},tile:{px:[512,512],m:[.8,.8],bump:!0,draw:i=>(e,t,n,s)=>{e.fillStyle="#e9e4da",e.fillRect(0,0,t,n);const r=8,a=t/r;for(let o=0;o<r;o++)for(let l=0;l<r;l++)e.fillStyle=ii(i,(s()-.5)*.16),e.fillRect(o*a+2,l*a+2,a-4,a-4)}},grass:{px:[512,512],m:[5,5],draw:i=>(e,t,n,s)=>{e.fillStyle="#"+i.getHexString(),e.fillRect(0,0,t,n);for(let r=0;r<70;r++){const a=s()*t,o=s()*n,l=20+s()*70,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,s()>.5?"rgba(160,170,80,0.10)":"rgba(30,60,20,0.12)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,2*l,2*l)}for(let r=0;r<16e3;r++){e.strokeStyle=s()>.5?"rgba(200,210,120,0.10)":"rgba(20,45,15,0.14)";const a=s()*t,o=s()*n;e.beginPath(),e.moveTo(a,o),e.lineTo(a+(s()-.5)*2,o-3-s()*4),e.stroke()}}}};function pv(i){const e=new Map,t=[],n=v=>(t.push(v),v);let s=7;const r=v=>{const m=i.materials[v]??{color:"#cccccc",roughness:.8},g=dv(m.color),S=new gt({color:"#ffffff",roughness:m.roughness??.8,metalness:m.metalness??0}),x=m.texture&&fv[m.texture];return x?(S.map=ba(x.px,x.m,x.draw(g),s++),x.bump&&(S.bumpMap=ba(x.px,x.m,x.draw(g),s-1,!1),S.bumpScale=1.2)):S.color=g,S.name=v,n(S)},a=n(new gt({color:"#d9ecee",roughness:.04,metalness:.1,transparent:!0,opacity:.22,envMapIntensity:1.6,depthWrite:!1,side:Mt}));a.name="glass";const o=n(new gt({color:"#1f1c19",roughness:.45,metalness:.6})),l=n(new gt({color:"#3b342e",roughness:.9})),c=n(new gt({color:"#2d5552",roughness:.06,metalness:.2,envMapIntensity:1.4})),h=n(new gt({color:"#ffffff",roughness:.75})),d=n(new gt({color:"#ffffff",roughness:.2,emissive:"#ffffff",emissiveIntensity:.35,transparent:!0,opacity:.92}));d.map=ba([256,512],[1.2,3],(v,m,g,S)=>{const x=["#1d4f8f","#c8452c","#e0b23a","#2e7d5b","#7a3b6e","#e8dcc0"];for(let _=0;_<g;_+=32)for(let D=0;D<m;D+=32)v.fillStyle=x[Math.floor(S()*x.length)],v.beginPath(),v.moveTo(D+16,_),v.lineTo(D+32,_+16),v.lineTo(D+16,_+32),v.lineTo(D,_+16),v.closePath(),v.fill(),v.fillStyle=x[Math.floor(S()*x.length)],v.fillRect(D,_,6,6);v.strokeStyle="#1a1714",v.lineWidth=3;for(let _=0;_<g;_+=32)for(let D=0;D<m;D+=32)v.strokeRect(D,_,32,32)},99),d.emissiveMap=d.map;const f=n(new gt({color:"#ffe2b0",emissive:"#ffc97a",emissiveIntensity:0,roughness:.5})),p=n(new ts({color:"#e4a72e",transparent:!0,opacity:.32,depthWrite:!1})),u=new Map;return{get(v){return e.has(v)||e.set(v,v==="glass"?a:v==="water"?c:r(v)),e.get(v)},glass:a,frame:o,cap:l,water:c,books:h,stained:d,glow:f,highlight:p,leaf(v){const m="leaf"+v;return u.has(m)||u.set(m,n(new gt({color:v,roughness:.85,flatShading:!1}))),u.get(m)},plain(v,m=.7,g=0){const S=`${v}/${m}/${g}`;return u.has(S)||u.set(S,n(new gt({color:v,roughness:m,metalness:g}))),u.get(S)},all:()=>t,dispose(){var v;for(const m of t)(v=m.map)==null||v.dispose(),m.dispose()}}}const vs=new k;function qt(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vs.copy(e),vs[n]=0,vs.normalize();const c=.5*a/(a+o),h=1-vs.angleTo(i)/l;return Math.sign(vs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class mv extends Gt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,u=new k,v=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:u.set(1,0,0),f[g+0]=qt(u,l,"z","y",r,n),f[g+1]=1-qt(u,l,"y","z",r,t);break;case 1:u.set(-1,0,0),f[g+0]=1-qt(u,l,"z","y",r,n),f[g+1]=1-qt(u,l,"y","z",r,t);break;case 2:u.set(0,1,0),f[g+0]=1-qt(u,l,"x","z",r,e),f[g+1]=qt(u,l,"z","x",r,n);break;case 3:u.set(0,-1,0),f[g+0]=1-qt(u,l,"x","z",r,e),f[g+1]=1-qt(u,l,"z","x",r,n);break;case 4:u.set(0,0,1),f[g+0]=1-qt(u,l,"x","y",r,e),f[g+1]=1-qt(u,l,"y","x",r,t);break;case 5:u.set(0,0,-1),f[g+0]=qt(u,l,"x","y",r,e),f[g+1]=1-qt(u,l,"y","x",r,t);break}}}function gv(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let S=0,x=o.length;S<x;S++){const _=o[S],D=i.attributes[_];l[_]=new D.constructor(new D.array.constructor(D.count*D.itemSize),D.itemSize,D.normalized);const E=i.morphAttributes[_];E&&(c[_]||(c[_]=[]),E.forEach((T,w)=>{const b=new T.array.constructor(T.count*T.itemSize);c[_][w]=new T.constructor(b,T.itemSize,T.normalized)}))}const p=e*.5,u=Math.log10(1/e),v=Math.pow(10,u),m=p*v;for(let S=0;S<r;S++){const x=n?n.getX(S):S;let _="";for(let D=0,E=o.length;D<E;D++){const T=o[D],w=i.getAttribute(T),b=w.itemSize;for(let y=0;y<b;y++)_+=`${~~(w[d[y]](x)*v+m)},`}if(_ in t)h.push(t[_]);else{for(let D=0,E=o.length;D<E;D++){const T=o[D],w=i.getAttribute(T),b=i.morphAttributes[T],y=w.itemSize,R=l[T],O=c[T];for(let M=0;M<y;M++){const U=d[M],V=f[M];if(R[V](a,w[U](x)),b)for(let N=0,B=b.length;N<B;N++)O[N][V](a,b[N][U](x))}}t[_]=a,h.push(a),a++}}const g=i.clone();for(const S in i.attributes){const x=l[S];if(g.setAttribute(S,new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),S in c)for(let _=0;_<c[S].length;_++){const D=c[S][_];g.morphAttributes[S][_]=new D.constructor(D.array.slice(0,a*D.itemSize),D.itemSize,D.normalized)}}return g.setIndex(h),g}const vv=new Set(["chair","lounge-chair","easel","table-round","table-square","table-rect","tree","planter","car","treadmill"]);function Y(i,e,t,n,s,r,a,o,l=0){const c=l>0?new mv(t,n,s,2,Math.min(l,t/2,n/2,s/2)):new Gt(t,n,s),h=new Fe(c,e);return h.position.set(r,a,o),i.add(h),h}function Ze(i,e,t,n,s,r,a,o,l=32){const c=new Fe(new pn(t,n,s,l),e);return c.position.set(r,a,o),i.add(c),c}const Tc=["#7b2d26","#1f3d5a","#c9a44c","#2f5a45","#d8cdb6","#5c3b5e","#a8552d","#26262a","#8e8a7d","#3f6f8c","#b78a3c","#e2d6bf"];let Sa=1;const Hn=()=>(Sa=Sa*16807%2147483647,Sa/2147483647);function Ac(i,e,t,n,s,r,a,o){e.updateWorldMatrix(!0,!1);let l=t+.01;const c=new nt,h=new Yn,d=new k,f=new k;for(;l<n-.04;){if(Hn()<.05){l+=.12+Hn()*.25;continue}const p=.022+Hn()*.03,u=o*(.62+Hn()*.33),v=a*(.75+Hn()*.2),m=Hn()<.03?.18:0;f.set(l+p/2,s+u/2,r),h.setFromEuler(new Kt(0,0,m)),d.set(p,u,v),c.compose(f,h,d).premultiply(e.matrixWorld),i.books.add(c.clone(),new je(Tc[Math.floor(Hn()*Tc.length)]).offsetHSL(0,0,(Hn()-.5)*.08)),l+=p+.002}}const zi={shelving(i,e){const{W:t,D:n,H:s,mat:r}=e,a=.03;Y(i,r,t,s,a,0,s/2,-n/2+a/2);const o=Math.max(1,Math.round(t/.9));for(let d=0;d<=o;d++)Y(i,r,a,s,n,-t/2+d*t/o,s/2,0);const l=7,c=.75;Y(i,r,t,c,n,0,c/2,0);for(let d=0;d<o;d++)for(let f=0;f<2;f++)Y(i,e.m.get("brass"),.12,.012,.012,-t/2+(d+.5)*t/o,.22+f*.32,n/2+.008);const h=(s-c)/l;for(let d=0;d<=l;d++)Y(i,r,t,a,n,0,c+d*h,0);for(let d=0;d<l;d++)for(let f=0;f<o;f++){const p=-t/2+f*t/o+a,u=-t/2+(f+1)*t/o-a;if(d===3&&f%4===1){Y(i,e.m.glow,u-p-.04,h*.7,.02,(p+u)/2,c+d*h+h*.45,-n/2+.05);continue}Ac(e,i,p,u,c+d*h+a/2,-n/2+n*.45,n*.8,h-.06)}},vitrine(i,e){const{W:t,D:n,H:s,mat:r}=e;Y(i,r,t,.8,n,0,.4,0),Y(i,e.m.glass,t-.04,s-.85,n-.04,0,.8+(s-.85)/2,0),Y(i,r,t,.05,n,0,s-.02,0);for(let a=0;a<4;a++)Ze(i,e.m.plain(["#c9a44c","#2b5d8a","#e6e0d0","#7a3b6e"][a]),.05,.07,.18,-t/2+(a+.5)*t/4,.92,0,16)},"ring-shelf"(i,e){const t=e.W/2,n=(a,o,l)=>{const c=new Yt;c.absarc(0,0,l,0,Math.PI*2,!1);const h=new hi;h.absarc(0,0,o,0,Math.PI*2,!0),c.holes.push(h);const d=new $n(c,{depth:.04,bevelEnabled:!1,curveSegments:72});d.rotateX(-Math.PI/2);const f=new Fe(d,e.mat);f.position.y=a,i.add(f)},s=t-.38;for(const a of[0,.42,.84])n(a,s,t);const r=96;for(let a=0;a<2;a++)for(let o=0;o<r;o++){if(o%12===0)continue;const l=o/r*Math.PI*2,c=new Tt;c.position.set(Math.cos(l)*(t-.19),0,Math.sin(l)*(t-.19)),c.rotation.y=-l+Math.PI/2,i.add(c),Ac(e,c,-(2*Math.PI*t/r)/2,2*Math.PI*t/r/2,a*.42+.04,0,.3,.36),i.remove(c)}for(let a=0;a<4;a++){const o=a/4*Math.PI*2+Math.PI/4;Ze(i,e.m.get("brass"),.012,.012,.4,Math.cos(o)*(t-.19),.84+.2,Math.sin(o)*(t-.19),8)}},pendant(i,e){const t=e.m.glow;Ze(i,e.m.get("brass"),.006,.006,1.2,0,e.H+.6,0,6);for(let n=0;n<7;n++){const s=n/6*Math.PI*2,r=n===6?0:.2,a=e.H*(n===6?.45:.25+n%2*.25),o=new Fe(new ci(.11,20,14),t);o.position.set(Math.cos(s)*r,a,Math.sin(s)*r),i.add(o),Ze(i,e.m.get("brass"),.002,.002,e.H-a,o.position.x,a+(e.H-a)/2,o.position.z,4)}},pit(i,e){const t=e.W/2,n=e.H,s=new Fe(new Is(t-.45,.3,12,72),e.mat);s.rotation.x=Math.PI/2,s.scale.set(1,1,.55),s.position.y=-n+.3,i.add(s);const r=new Fe(new pn(t-.06,t-.06,n+.02,72,1,!0),new gt({color:"#5a3a22",roughness:.6,side:Mt}));r.position.y=-n/2,i.add(r);const a=new Fe(new Fo(t-.06,72),e.m.plain("#6b3f2a",.9));a.rotation.x=-Math.PI/2,a.position.y=-n+.005,i.add(a),Ze(i,e.m.get("walnut"),.55,.55,.3,0,-n+.15,0,48);for(let o=0;o<3;o++){const l=o*2.1,c=Y(i,e.m.get("mustard"),.5,.14,.5,Math.cos(l)*(t-.6),-n+.62,Math.sin(l)*(t-.6),.06);c.rotation.y=l}},"table-round"(i,e){Ze(i,e.mat,e.W/2,e.W/2,.05,0,e.H-.025,0,48),Ze(i,e.mat,.08,.25,e.H-.05,0,(e.H-.05)/2,0,24);const t=Number(e.item.chairs??0);for(let n=0;n<t;n++){const s=n/t*Math.PI*2,r=new Wt;zi.chair(r,{...e,W:.48,D:.5,H:.82,mat:e.m.get("rust")}),r.position.set(Math.cos(s)*(e.W/2+.35),0,Math.sin(s)*(e.W/2+.35)),r.rotation.y=-s-Math.PI/2,i.add(r)}},"table-square"(i,e){Y(i,e.mat,e.W,.05,e.D,0,e.H-.025,0);for(let n=0;n<8;n++)for(let s=0;s<8;s++)(n+s)%2&&Y(i,e.m.plain("#efe6d2",.5),e.W*.09,.004,e.D*.09,-e.W*.36+n*e.W*.09+e.W*.045-e.W*.045,e.H+.002,-e.D*.36+s*e.D*.09);Ze(i,e.mat,.05,.16,e.H-.05,0,(e.H-.05)/2,0,16);const t=Number(e.item.chairs??0);for(let n=0;n<t;n++){const s=new Wt;zi.chair(s,{...e,W:.48,D:.5,H:.82,mat:e.m.get("teal")}),s.position.set(0,0,(n?-1:1)*(e.D/2+.38)),s.rotation.y=n?0:Math.PI,i.add(s)}},"table-rect"(i,e){Y(i,e.mat,e.W,.05,e.D,0,e.H-.025,0,.02);for(const t of[-1,1])for(const n of[-1,1])Ze(i,e.mat,.02,.015,e.H-.05,t*(e.W/2-.08),(e.H-.05)/2,n*(e.D/2-.08),8)},chair(i,e){Y(i,e.mat,e.W,.06,e.D*.9,0,.45,.02,.03);const t=Y(i,e.mat,e.W,e.H-.45,.05,0,.45+(e.H-.45)/2,-e.D/2+.05,.02);t.rotation.x=-.12;for(const n of[-1,1])for(const s of[-1,1]){const r=Ze(i,e.m.get("walnut"),.015,.012,.44,n*(e.W/2-.06),.22,s*(e.D/2-.08),8);r.rotation.z=n*.08}},"lounge-chair"(i,e){const t=e.mat,n=e.m.get("walnut");Y(i,n,e.W,.08,e.D,0,.32,0,.04),Y(i,t,e.W-.08,.12,e.D-.12,0,.42,.04,.05);const s=Y(i,n,e.W,.62,.08,0,.7,-e.D/2+.08,.04);s.rotation.x=-.28;const r=Y(i,t,e.W-.1,.56,.1,0,.72,-e.D/2+.16,.05);r.rotation.x=-.28;for(const a of[-1,1])Y(i,n,.06,.06,e.D*.7,a*(e.W/2-.03),.52,0,.02);for(let a=0;a<5;a++){const o=a/5*Math.PI*2,l=Y(i,e.m.get("steel"),.32,.03,.05,Math.cos(o)*.16,.04,Math.sin(o)*.16);l.rotation.y=-o}Ze(i,e.m.get("steel"),.03,.03,.28,0,.18,0,8)},desk(i,e){Y(i,e.mat,e.W,.04,e.D,0,e.H-.02,0,.01),Y(i,e.mat,.45,e.H-.04,e.D-.04,e.W/2-.25,(e.H-.04)/2,0);for(const t of[-1,1])Ze(i,e.m.get("steel"),.015,.015,e.H-.04,-e.W/2+.06,(e.H-.04)/2,t*(e.D/2-.06),8);Y(i,e.m.plain("#141414",.3),.7,.42,.03,-.2,e.H+.3,-e.D/2+.12),Y(i,e.m.get("steel"),.05,.12,.05,-.2,e.H+.06,-e.D/2+.12)},"lift-desk"(i,e){const t=e.H+.2;Y(i,e.mat,e.W,.04,e.D,0,t,0,.01);for(const n of[-1,1])Y(i,e.m.get("steel"),.08,t,.1,n*(e.W/2-.2),t/2,0),Y(i,e.m.get("steel"),.06,.04,e.D*.9,n*(e.W/2-.2),.02,0);Y(i,e.m.plain("#141414",.3),.7,.42,.03,0,t+.3,-e.D/2+.12)},credenza(i,e){Y(i,e.mat,e.W,e.H-.15,e.D,0,.15+(e.H-.15)/2,0,.01);for(let t=1;t<4;t++)Y(i,e.m.plain("#3a2416",.6),.004,e.H-.2,.004,-e.W/2+t*e.W/4,.15+(e.H-.15)/2,e.D/2+.002);for(const t of[-1,1])for(const n of[-1,1]){const s=Ze(i,e.mat,.02,.012,.16,t*(e.W/2-.08),.08,n*(e.D/2-.06),8);s.rotation.z=t*.15}e.item.feature==="24"&&(Ze(i,e.m.plain("#151515",.4),.16,.16,.02,-.3,e.H+.06,0,32),Y(i,e.mat,.45,.06,.36,-.3,e.H+.03,0,.01))},cabinet(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.01);const t=Math.max(1,Math.round(e.W/.5));for(let n=0;n<t;n++)Y(i,e.m.get("brass"),.012,.1,.012,-e.W/2+(n+.5)*e.W/t+.15*(n%2?-1:1)*.3,e.H*.7,e.D/2+.008)},"tall-cabinet"(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.01);const t=Math.max(1,Math.round(e.W/.6));for(let n=1;n<t;n++)Y(i,e.m.plain("#2a1a10",.7),.005,e.H-.1,.004,-e.W/2+n*e.W/t,e.H/2,e.D/2+.003);for(let n=0;n<t;n++)Y(i,e.m.get("brass"),.012,.3,.014,-e.W/2+(n+1)*e.W/t-.06,e.H*.5,e.D/2+.01)},wardrobe(i,e){zi["tall-cabinet"](i,e)},counter(i,e){if(Y(i,e.mat,e.W,e.H-.04,e.D-.03,0,(e.H-.04)/2,-.015),Y(i,e.m.get("terrazzo"),e.W+.02,.04,e.D+.02,0,e.H-.02,0),e.item.sink&&(Y(i,e.m.plain("#c8c8c4",.25,.8),Math.min(.7,e.W*.5),.02,e.D*.6,0,e.H+.002,0),Ze(i,e.m.get("brass"),.015,.015,.3,0,e.H+.15,-e.D/2+.08,8)),e.item.washer)for(const t of[-.9,-.25]){Y(i,e.m.plain("#f2f0ea",.4),.6,.85,.02,t+e.W/2-1.5,.44,e.D/2);const n=Ze(i,e.m.plain("#9aa4a8",.15,.5),.2,.2,.03,t+e.W/2-1.5,.44,e.D/2+.02,32);n.rotation.x=Math.PI/2}},island(i,e){Y(i,e.m.get("walnut"),e.W-.1,e.H-.05,e.D-.1,0,(e.H-.05)/2,0),Y(i,e.mat,e.W,.05,e.D,0,e.H-.025,0,.01),Y(i,e.m.plain("#121212",.2),.9,.006,.52,-e.W/4,e.H+.003,0)},"bar-l"(i,e){Y(i,e.mat,e.W,e.H-.05,.65,0,(e.H-.05)/2,e.D/2-.65/2),Y(i,e.mat,.65,e.H-.05,e.D-.65,e.W/2-.65/2,(e.H-.05)/2,-.65/2);const n=e.m.get("terrazzo");Y(i,n,e.W+.1,.05,.65+.15,0,e.H,e.D/2-.65/2+.05),Y(i,n,.65+.15,.05,e.D-.65,e.W/2-.65/2+.05,e.H,-.65/2);const s=Number(e.item.stools??0);for(let r=0;r<s;r++){const a=-e.W/2+.4+r*((e.W-1.2)/Math.max(1,s-1));Ze(i,e.m.get("rust"),.2,.2,.08,a,.76,e.D/2+.45,24),Ze(i,e.m.get("steel"),.02,.02,.72,a,.36,e.D/2+.45,8),Ze(i,e.m.get("steel"),.18,.2,.02,a,.01,e.D/2+.45,24)}},"sofa-square"(i,e){for(let s=0;s<4;s++){const r=new Wt,a=e.W-(s%2?2*.9:0);Y(r,e.mat,a,.42,.9,0,.42/2,0,.06),Y(r,e.mat,a,.38,.22,0,.42+.17,-.9/2+.11,.08),Y(r,e.m.get("walnut"),a,.06,.9,0,.05,0),r.position.set(Math.sin(s*Math.PI/2)*(e.W/2-.9/2),0,Math.cos(s*Math.PI/2)*(e.D/2-.9/2)),r.rotation.y=s*Math.PI/2+Math.PI,s!==0&&i.add(r)}},sofa(i,e){Y(i,e.mat,e.W,.42,e.D,0,.21,0,.06),Y(i,e.mat,e.W,.4,.22,0,.6,-e.D/2+.11,.08)},bench(i,e){Y(i,e.mat,e.W,.06,e.D,0,e.H-.03,0,.02),Y(i,e.m.get("olive"),e.W-.1,.06,e.D-.08,0,e.H+.03,0,.03);for(const t of[-1,1])Y(i,e.mat,.06,e.H-.06,e.D-.06,t*(e.W/2-.15),(e.H-.06)/2,0)},"window-seat"(i,e){Y(i,e.m.get("walnut"),e.W,e.H,e.D,0,e.H/2,0),Y(i,e.mat,e.W-.06,.1,e.D-.08,0,e.H+.05,0,.04);for(let t=0;t<3;t++)Y(i,e.m.get("teal"),.4,.35,.12,-e.W/2+.4+t*.7,e.H+.25,-e.D/2+.12,.05)},recess(i,e){Y(i,e.m.get("walnut"),e.W*.7,.45,.5,0,.22,.1),Y(i,e.m.get("olive"),e.W*.6,.08,.42,0,.48,.1,.03);for(let t=0;t<5;t++)Ze(i,e.m.glow,.025,.025,.12+t%3*.05,-.3+t*.15,.95,-.05,10);Y(i,e.m.get("walnut"),e.W*.8,.05,.25,0,.85,-.05)},curtain(i,e){for(const t of[-1,1]){const n=new Gt(1.1,e.H,.12,12,1,1),s=n.getAttribute("position");for(let a=0;a<s.count;a++)s.setZ(a,s.getZ(a)+Math.sin(s.getX(a)*18)*.05);n.computeVertexNormals();const r=new Fe(n,e.mat);r.position.set(t*(e.W/2-.6),e.H/2+.05,0),i.add(r)}Y(i,e.m.get("brass"),e.W,.03,.03,0,e.H+.1,0)},rug(i,e){const t=Y(i,e.mat,e.W,.012,e.D,0,.006,0,.004);t.receiveShadow=!0,Y(i,e.m.get("cream"),e.W*.86,.013,e.D*.86,0,.007,0),Y(i,e.mat,e.W*.78,.014,e.D*.78,0,.008,0)},fridge(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.01),Y(i,e.m.plain("#2a2622",.6),.005,e.H-.1,.004,0,e.H/2,e.D/2+.003);for(const t of[-1,1])Y(i,e.m.get("brass"),.02,.9,.03,t*.08,e.H*.55,e.D/2+.02)},"wall-panel"(i,e){if(Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0),e.item.art){const t=["#b5552b","#2f6b66","#d19a2e","#1f3d5a","#efe6d2","#7a3b6e"];[[-.9,1.7,.7,.9],[.1,1.9,.9,.6],[.95,1.55,.5,.7],[-.4,.95,.8,.55],[.6,.9,.55,.45]].forEach(([s,r,a,o],l)=>{if(!(Math.abs(s)+a/2>e.W/2))for(const c of[1,-1])Y(i,e.m.plain("#1d1b19",.5),a+.06,o+.06,.03,s,r,c*(e.D/2+.015)),Y(i,e.m.plain(t[(l+(c>0?0:3))%t.length],.8),a,o,.01,s,r,c*(e.D/2+.032))})}else for(let t=0;t<5;t++)Ze(i,e.m.get("brass"),.015,.015,.1,-e.W/2+.3+t*(e.W-.6)/4,1.7,e.D/2+.05,8).rotation.x=Math.PI/2},artwork(i,e){Y(i,e.m.plain("#2a2016",.5),e.W+.08,e.H+.08,.04,0,0,0),Y(i,e.m.plain("#c9b48a",.8),e.W,e.H,.01,0,0,.025),Y(i,e.m.plain("#2f5a45",.8),e.W*.3,e.H*.7,.012,-e.W*.18,-.05,.03),Y(i,e.m.plain("#b5552b",.8),e.W*.28,e.H*.68,.012,e.W*.18,-.05,.03)},carousel(i,e){Ze(i,e.mat,e.W/2,e.W/2,.04,0,.02,0,40);for(let t=0;t<4;t++)Ze(i,e.mat,e.W/2-.05,e.W/2-.05,.02,0,.35+t*.45,0,40);Ze(i,e.m.get("brass"),.025,.025,e.H,0,e.H/2,0,12);for(let t=0;t<4;t++)for(let n=0;n<8;n++){const s=n/8*Math.PI*2;Y(i,e.m.plain(["#2a2622","#8b5a2b","#efe6d2","#b5552b"][(n+t)%4],.7),.1,.1,.26,Math.cos(s)*.36,.42+t*.45,Math.sin(s)*.36).rotation.y=-s}},"pet-shower"(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0),Y(i,e.m.plain("#d9e2e0",.2),e.W-.16,.02,e.D-.16,0,e.H+.001,0),Ze(i,e.m.get("brass"),.015,.015,1.2,0,e.H+.6,-e.D/2+.06,8)},"dog-wash"(i,e){Y(i,e.m.get("walnut"),e.W,.5,e.D,0,.25,0),Y(i,e.m.plain("#e8e6e0",.25),e.W-.05,.42,e.D-.05,0,.71,0,.06),Y(i,e.m.get("walnut"),.5,.25,.35,-e.W/2-.25,.125,e.D/2-.2),Ze(i,e.m.get("brass"),.015,.015,.6,e.W/2-.1,1.2,-e.D/2+.06,8)},port(i,e){Ze(i,e.mat,.16,.16,.04,0,0,0,24).rotation.x=Math.PI/2,Ze(i,e.m.plain("#2a2622"),.12,.12,.045,0,0,0,24).rotation.x=Math.PI/2},cubbies(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,-.01);const t=Math.round(e.W/.6);for(let n=0;n<t;n++){const s=Ze(i,e.m.plain("#3a2416",.9),.19,.19,.02,-e.W/2+(n+.5)*(e.W/t),e.H/2,e.D/2,32);s.rotation.x=Math.PI/2,Y(i,e.m.get(["mustard","teal","olive","rust"][n%4]),.36,.08,e.D*.6,-e.W/2+(n+.5)*(e.W/t),.2,0,.03)}},"cat-climb"(i,e){for(let s=0;s<7;s++){const r=-e.W/2+.2+(e.W-.4)*s/6;Y(i,e.mat,.42,.04,.28,r,.6+(s%2?.35:0)+s*.34,.14,.015)}const n=Ze(i,e.m.plain("#c6a878",1),.07,.07,e.H,e.W/2-.15,e.H/2,.15,16);n.castShadow=!0},"cat-course"(i,e){const t=new Fe(new pn(.22,.22,1.2,24,1,!0),new gt({color:"#2f6b66",roughness:.85,side:Mt}));t.rotation.z=Math.PI/2,t.position.set(-e.W/2+.7,.22,0),i.add(t);for(let n=0;n<3;n++)Y(i,e.mat,.4,.25+n*.35,.4,.2+n*.45,(.25+n*.35)/2,.2);Y(i,e.mat,1,.04,.24,.9,1,-.2),Ze(i,e.m.plain("#c6a878",1),.06,.06,1,e.W/2-.1,.5,-.2,12)},"drying-rack"(i,e){for(let t=0;t<6;t++)Y(i,e.mat,e.W,.01,.01,0,0,-e.D/2+t*e.D/5);for(const t of[-1,1])Y(i,e.m.get("walnut"),.06,.05,e.D+.05,t*e.W/2,0,0)},hamper(i,e){Y(i,e.mat,e.W,e.H*.7,e.D,0,e.H*.35,0,.12),Y(i,e.mat,.16,.4,.16,0,e.H*.85,e.D/2-.08,.06);for(let t=0;t<4;t++){const n=new Fe(new Ki(.05,.12,4),e.m.get("mustard"));n.position.set(0,e.H*.72,-e.D/2+.12+t*.12),i.add(n)}},"platform-semi"(i,e){const t=new pn(e.W/2,e.W/2,e.H,64,1,!1,-Math.PI/2,Math.PI),n=new Fe(t,e.mat);n.position.set(0,e.H/2,-e.D/2),i.add(n)},"stage-semi"(i,e){const t=new pn(e.W/2,e.W/2,e.H,64,1,!1,-Math.PI/2,Math.PI),n=new Fe(t,e.mat);n.position.set(0,e.H/2,-e.D/2),i.add(n),Ze(i,e.m.get("steel"),.012,.012,1.3,0,e.H+.65,.1,8);const s=new Fe(new ci(.035,12,8),e.m.get("steel"));s.position.set(0,e.H+1.32,.12),i.add(s)},vanity(i,e){Y(i,e.mat,e.W,e.H-.05,e.D,0,(e.H-.05)/2,0,.01),Y(i,e.m.get("terrazzo"),e.W+.04,.05,e.D+.03,0,e.H-.025,0);const t=Ze(i,e.m.plain("#d6dde0",.05,.9),.55,.55,.02,0,e.H+.85,-e.D/2+.02,48);t.rotation.x=Math.PI/2;const n=new Fe(new Is(.56,.02,8,48),e.m.get("brass"));n.position.set(0,e.H+.85,-e.D/2+.03),i.add(n)},tub(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.12),Y(i,e.m.water,e.W-.2,.02,e.D-.2,0,e.H-.06,0,.01)},shower(i,e){Y(i,e.m.glass,.02,e.H,e.D,e.W/2,e.H/2,0),Y(i,e.m.plain("#bfc8c6",.3),e.W,.03,e.D,0,.015,0),Ze(i,e.m.get("brass"),.18,.18,.02,0,e.H-.05,0,32),Ze(i,e.m.get("brass"),.012,.012,.4,0,e.H+.15,0,8)},sauna(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0),Y(i,e.m.glass,e.W*.5,e.H-.3,.03,-e.W*.15,(e.H-.3)/2+.05,e.D/2+.01),Y(i,e.m.get("walnut"),.04,.4,.04,e.W*.12,1.1,e.D/2+.04)},toilet(i,e){Y(i,e.mat,.38,.4,.55,0,.2,.05,.12),Y(i,e.mat,.4,.45,.18,0,.62,-.22,.03)},screen(i,e){const t=Math.round(e.W/.08);for(let n=0;n<t;n++)Y(i,e.mat,.035,e.H,e.D,-e.W/2+(n+.5)*(e.W/t),e.H/2,0)},"slat-screen"(i,e){zi.screen(i,e)},bed(i,e){Y(i,e.mat,e.W,.3,e.D,0,.15,0,.02),Y(i,e.m.plain("#f4efe4",.95),e.W-.08,.22,e.D-.1,0,.41,.02,.08),Y(i,e.m.get("olive"),e.W-.04,.06,e.D*.55,0,.53,e.D*.2,.03);for(const t of[-1,1])Y(i,e.m.plain("#ffffff",.95),e.W*.4,.12,.35,t*e.W*.22,.58,-e.D/2+.3,.05);Y(i,e.mat,e.W+.1,1,.08,0,.5,-e.D/2-.02)},"box-bed"(i,e){zi.bed(i,e);const t=.06,n=2;Y(i,e.mat,t,n,e.D+.1,-e.W/2-.1,n/2,0),Y(i,e.mat,t,n,e.D+.1,e.W/2+.1,n/2,0),Y(i,e.mat,e.W+.26,t,e.D+.1,0,n,0),Y(i,e.mat,e.W+.26,n,t,0,n/2,-e.D/2-.08);for(let s=0;s<3;s++)Y(i,e.m.plain("#3a2416",.7),e.W*.28,.005,.005,-e.W/3+s*(e.W/3),.15,e.D/2+.002)},"floor-lamp"(i,e){Ze(i,e.mat,.12,.14,.03,0,.015,0,24),Ze(i,e.mat,.012,.012,e.H,0,e.H/2,0,8);const t=new Fe(new ci(.18,24,12,0,Math.PI*2,0,Math.PI/2),e.m.glow);t.position.y=e.H,t.rotation.x=Math.PI,i.add(t)},net(i,e){const t=e.m.plain("#efe6d2",.95),n=Math.round(e.W/.15),s=Math.round(e.D/.15);for(let r=0;r<=n;r++)Y(i,t,.015,.015,e.D,-e.W/2+r*e.W/n,0,0);for(let r=0;r<=s;r++)Y(i,t,e.W,.015,.015,0,0,-e.D/2+r*e.D/s);Y(i,e.m.get("walnut"),e.W+.1,.08,.08,0,0,-e.D/2),Y(i,e.m.get("walnut"),e.W+.1,.08,.08,0,0,e.D/2)},"mirror-wall"(i,e){Y(i,e.m.plain("#cfd8db",.03,.95),e.W,e.H,.02,0,e.H/2+.2,0)},treadmill(i,e){Y(i,e.m.plain("#222",.6),e.W,.18,e.D,0,.09,0,.03);for(const t of[-1,1])Y(i,e.mat,.04,1.1,.04,t*(e.W/2-.05),.6,-e.D/2+.15);Y(i,e.m.plain("#222",.6),e.W,.08,.25,0,1.15,-e.D/2+.15)},worktable(i,e){Y(i,e.mat,e.W,.06,e.D,0,e.H-.03,0);for(const n of[-1,1])for(const s of[-1,1])Y(i,e.mat,.07,e.H-.06,.07,n*(e.W/2-.1),(e.H-.06)/2,s*(e.D/2-.1));Y(i,e.mat,e.W-.2,.03,e.D-.2,0,.18,0);const t=["#efe6d2","#d19a2e","#2f6b66","#b5552b"];for(let n=0;n<4;n++)Y(i,e.m.plain(t[n],.9),.42,.004,.3,-1.1+n*.7,e.H+.002,n%2*.2-.1).rotation.y=n*.2},easel(i,e){for(const n of[-1,1]){const s=Y(i,e.mat,.04,e.H,.04,n*.25,e.H/2,0);s.rotation.z=n*.12}const t=Y(i,e.mat,.04,e.H,.04,0,e.H/2,-.35);t.rotation.x=.2,Y(i,e.m.plain("#f4efe4",.9),.6,.75,.025,0,1.25,.04),Y(i,e.m.plain("#2f6b66",.9),.35,.3,.005,-.05,1.3,.055)},car(i,e){const t=e.mat;Y(i,t,e.W,.55,e.D,0,.5,0,.18),Y(i,t,e.W*.86,.42,e.D*.45,0,.95,-.15,.14),Y(i,e.m.glass,e.W*.82,.3,e.D*.42,0,.98,-.15,.1),Y(i,e.m.plain("#d8d4cc",.2,.9),e.W+.04,.06,.06,0,.36,e.D/2),Y(i,e.m.plain("#d8d4cc",.2,.9),e.W+.04,.06,.06,0,.36,-e.D/2);for(const n of[-1,1])for(const s of[-1,1]){const r=Ze(i,e.m.plain("#151515",.8),.32,.32,.22,n*(e.W/2-.12),.32,s*(e.D/2-.8),24);r.rotation.z=Math.PI/2}},"raised-bed"(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0),Y(i,e.m.get("soil"),e.W-.1,.02,e.D-.1,0,e.H+.005,0);const t=["#5f8a3a","#7aa04a","#4d7a3a","#9a6aa8"];for(let n=0;n<18;n++){const s=new Fe(new As(.1+n%3*.03,0),e.m.leaf(t[n%t.length]));s.position.set(-e.W/2+.2+n%9*((e.W-.4)/8),e.H+.08,(n<9?-1:1)*e.D*.22),i.add(s)}},trellis(i,e){for(let t=0;t<=8;t++)Y(i,e.mat,.05,e.H,.05,-e.W/2+t*e.W/8,e.H/2,0);for(let t=0;t<6;t++)Y(i,e.mat,e.W,.03,.03,0,.3+t*.35,0);for(let t=0;t<40;t++){const n=new Fe(new As(.12+t%3*.04,0),e.m.leaf(t%2?"#3f6b35":"#567f3f"));n.position.set(-e.W/2+t*.37%1*e.W,.3+t*.61%1*(e.H-.3),.05),i.add(n)}},planter(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.05),Y(i,e.m.get("soil"),e.W-.12,.02,e.D-.12,0,e.H,0);for(let t=0;t<14;t++){const n=t*2.4,s=.15+t%4*.13,r=new Fe(new Ki(.07,.38,6),e.m.leaf(t%3?"#7b8f5a":"#8f7bb0"));r.position.set(Math.cos(n)*s,e.H+.19,Math.sin(n)*s),i.add(r)}},deck(i,e){const t=Math.round(e.W/.14);for(let n=0;n<t;n++)Y(i,e.mat,e.W/t-.01,e.H,e.D,-e.W/2+(n+.5)*(e.W/t),e.H/2,0)},"wet-wall"(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0)},container(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2+.4,0);const t=Math.round(e.W/.3);for(let n=0;n<t;n++)Y(i,e.mat,.06,e.H-.1,e.D+.04,-e.W/2+(n+.5)*(e.W/t),e.H/2+.4,0);Y(i,e.m.glass,e.W*.5,e.H-.5,.04,e.W*.15,e.H/2+.45,e.D/2+.03),Y(i,e.m.get("oak"),e.W*.6,.08,2,e.W*.15,.4,e.D/2+1);for(const n of[-1,1])for(const s of[-1,1])Y(i,e.m.get("concrete"),.3,.4,.3,n*(e.W/2-.4),.2,s*(e.D/2-.3))},plinth(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.02),["#c9a44c","#7a3b6e","#2b5d8a"].forEach((n,s)=>{const r=new Fe(new ko(.05,.1,4,8),e.m.plain(n,.4));r.position.set(-.12+s*.12,e.H+.1,0),i.add(r)})},tree(i,e){const t=String(e.item.kind??"oak"),n=e.H,s=Ze(i,e.m.plain("#5b4636",.95),.08*(n/4),.14*(n/4),n*.45,0,n*.225,0,10);s.castShadow=!0;const r={apple:["#5f8a3a","#6e9a44","#557c35"],cherry:["#6f8f45","#7b9a4c","#8faa58"],pomegranate:["#4f7a35","#5a8a3c","#477030"],oak:["#4c6e34","#5a7c3c","#41612c"]},a=r[t]??r.oak;for(let o=0;o<7;o++){const l=gv(new As(e.W*(.22+o%3*.05),3)),c=l.getAttribute("position");for(let p=0;p<c.count;p++){const u=new k().fromBufferAttribute(c,p);u.multiplyScalar(1+Math.sin(u.x*9+o)*.07+Math.cos(u.z*8+o)*.07+Math.sin(u.y*11)*.05),c.setXYZ(p,u.x,u.y,u.z)}l.computeVertexNormals();const h=new Fe(l,e.m.leaf(a[o%a.length])),d=o/6*Math.PI*2+.4,f=o===6;h.position.set(f?0:Math.cos(d)*e.W*.2,n*(f?.8:.6+o%2*.08),f?0:Math.sin(d)*e.W*.2),h.scale.y=.85,i.add(h)}if(t!=="oak"){const o=t==="apple"?"#b8322a":t==="cherry"?"#7a1020":"#a8302a";for(let l=0;l<14;l++){const c=l*2.39,h=new Fe(new ci(t==="cherry"?.035:.06,8,6),e.m.plain(o,.5));h.position.set(Math.cos(c)*e.W*.4,n*(.5+l%5*.06),Math.sin(c)*e.W*.4),i.add(h)}}}};function _v(i,e){Y(i,e.mat,e.W,e.H,e.D,0,e.H/2,0,.01)}function zh(i,e){const[t,n]=i.size;if(vv.has(i.type)||!e)return{W:t,D:n,rotY:-i.rot*Math.PI/180};const[s,r,a,o]=ks(e.poly),l=(s+a)/2,c=(r+o)/2;return t<n?{W:n,D:t,rotY:l>=i.pos[0]?Math.PI/2:-Math.PI/2}:{W:t,D:n,rotY:c>=i.pos[1]?0:Math.PI}}function xv(i,e,t,n,s){const r=new Wt;r.name=i.id;const{W:a,D:o,rotY:l}=zh(i,e),c=i.size[2],h=t.get(i.material),d=zi[i.type]??_v,f=new Wt;return f.position.set(i.pos[0],n+(i.elevation??0),i.pos[1]),f.rotation.y=l,f.add(r),f.updateMatrixWorld(!0),d(r,{m:t,mat:h,W:a,D:o,H:c,item:i,books:s}),r.traverse(p=>{if(p.isMesh){const u=p,v=u.material.transparent;u.castShadow=!v&&i.type!=="rug",u.receiveShadow=!0}}),f.userData={item:i.id,feature:i.feature},f}function yv(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const a=t[s],o=t[r];a.y>e!=o.y>e&&i<(o.x-a.x)*(e-a.y)/(o.y-a.y)+a.x&&(n=!n)}return n}function bv(i){var S;const e=new Wt;e.name="Labyrinthos";const t=J1(),n=ev(e),s=tv(n,t),r=nv(n,t,s);iv(n,t,s),sv(n,t,s),rv(n,t,s,r),av(n,t,s,r),ov(n,t,s,r),lv(n,t,s,r),cv(n,t,s),n.visitor=null;for(const[x,_,D,E]of[[-15.6,2,.7,20],[-12.5,11.6,7,.7],[15.4,-2.2,1.1,11.8],[-4.5,-11.9,.8,3.6],[4.5,-11.9,.8,3.6],[0,-13.3,2.8,.8],[-3.15,-9.25,1.35,1.22],[3.2,-9.35,1.1,1.1],[-1.55,-11.5,1.15,1.15],[1.55,-11.5,1.15,1.15],[-10.8,-12.1,2.5,1.1],[-7.25,-13.3,1.9,.8],[-9.68,.9,.8,2.6],[-12.5,-1.2,2.55,1.65],[12.5,3.85,3.6,1],[10.25,6.3,1,2.55],[14.8,6.3,1,2.55],[12.5,6.1,1.65,1.45]])n.collider(x,_,D,E,0,2.7);n.collider(-14.72,5.85,.12,5.3,-1,.4),n.collider(-10.28,5.85,.12,5.3,-1,.4),n.collider(-12.5,8.48,4.5,.12,-1,.4);for(const x of[-14.125,-10.875])n.collider(x,3.21,1.25,.12,-1,.4);for(const x of[-14.03,-10.97])n.collider(x,5.75,.88,2.7,-1,.4);n.collider(-12.5,7.85,3.75,.9,-1,.4),n.collider(-12.5,5.65,1.3,1.3,-1,.1),n.collider(5,-11.5,3.3,3.3,r.LEVEL,r.LEVEL+1.1),n.collider(3.5,-6.4,11,.08,r.LEVEL,r.LEVEL+1.1);for(const x of[-16,16])n.collider(x,-11,.2,6,r.LEVEL,8);n.collider(0,-14,32,.2,r.LEVEL,8);const a=new Set,o=[];e.traverse(x=>{const _=x;if(_.isMesh){_.castShadow=!_.material.transparent,_.receiveShadow=!0;for(const D of[].concat(_.material)){if(a.has(D))continue;a.add(D);const E=D;E.map&&(E.map.anisotropy=8,E.map.needsUpdate=!0),E===t.water&&(E.envMapIntensity=1,E.roughness=.08),(E===t.brass||E===t.chrome)&&(E.envMapIntensity=1.3),(E===t.water||E===t.brass||E===t.chrome)&&o.push(E)}}}),n.batch(e),n.batch(r.upper),n.batch(r.roofs);const l=pv(i),c=new Wt;c.name="Approved additions",e.add(c);const h=new Map(i.rooms.map(x=>[x.id,x]));for(const x of i.items??[]){const _=Tr(i,x.level);c.add(xv(x,h.get(x.room),l,_,{add(){}}))}if((S=i.stairs)!=null&&S.some(x=>x.drawers)){const x=i.stairs.find(w=>w.drawers),[_,D,E,T]=x.rect;for(let w=0;w<6;w++){const b=T-.5-w*1,y=Math.max(.1,(T-b)/(T-D)*r.LEVEL-.15),R=new Fe(new Gt(E-_-.04,Math.min(y,1.6),.95),t.walnut);R.position.set((_+E)/2,Math.min(y,1.6)/2,b),R.castShadow=R.receiveShadow=!0,c.add(R)}}const d=[];for(const[x,_,D,E]of[[-12.5,-1.2,3.25,15],[-12.5,6,3.25,15],[12.5,1,3.25,15],[12.5,7,3.25,15],[0,-11,3.25,18],[-10,-12,3.25,15],[11,-12,3.25,15],[0,-11,6.6,18],[-9,-33,2.35,18],[1,-33,2.35,18],[10,-33,2.35,18]]){const T=new Ji("#ffe1b3",E,12,2);T.position.set(x,D,_),T.userData.base=E,T.visible=!1,e.add(T),d.push(T)}const f=i.features.map(x=>({number:x.number,title:x.title,room:x.room,level:x.level,kind:x.kind??"feature",pos:new k(x.pos[0],x.height??Tr(i,x.level)+1.2,x.pos[1])})),p=i.rooms.map(x=>{const _=kh(x.poly),[D,E,T,w]=ks(x.poly);return{id:x.id,name:x.name,level:x.level,center:new k(_[0],x.elevation??Tr(i,x.level),_[1]),size:Math.max(T-D,w-E)}}),u=r.LEVEL,v=r.pools.map(x=>x.getPoints(50)),m=(x,_,D)=>{const E=D+1.68;return _<-14.3?-.8:x>5.5&&x<9.7&&_>-13.5&&_<-11.4&&Math.hypot(x-7.6,_+13.4)<2?.18:x>-14.05&&x<-11.95&&_<-5.18&&_>-11.85?Math.max(0,Math.min(u,(-_-5.18)/6.4*u)):E>3.1&&(_<-11.8&&_>-14||_<-7.98&&_>-14&&x>-2)&&x>-16&&x<16||E>3.1&&_<-6.42&&_>=-8&&x>-2&&x<9?u:x>-14.75&&x<-10.25&&_>3.2&&_<8.5?_<4.25&&Math.abs(x+12.5)<.75?-Math.min(.65,Math.ceil((_-3.2)/.36)*.215):-.65:_>9.83&&_<11.8&&Math.hypot(x-12.5,_-11.73)<1.9?.26:_>=12&&_<23.2&&Math.abs(x)<2.1?-Math.min(.8,Math.max(0,Math.floor((_-13.3)/1.22)*.12)):_>12.2||Math.abs(x)>16.3||_<-14.3?-.8:0},g=(x,_,D)=>Math.abs(x)>38||_>32||_<-46||D<.4&&v.some(E=>yv(x,_,E))?!1:!n.colliders.some(E=>(!E.condition||E.condition())&&D+.28<E.yMax&&D+1.5>E.yMin&&Math.abs(x-E.x)<E.w/2+.18&&Math.abs(_-E.z)<E.d/2+.18);return{reflective:o,root:e,upper:r.upper,roofs:r.roofs,additions:c,materials:l,features:f,rooms:p,lights:d,floorAt:m,canWalk:g,openForWalking(x){r.gateState.open=x,r.entryState.open=x},animate(x,_){for(const D of n.animations)D(x,_)},dispose(){e.traverse(x=>{const _=x;_.isMesh&&_.geometry.dispose()}),l.dispose()}}}function Sv(i,e,t){const n=new Yt(i.poly.map(([o,l])=>new ce(o,l))),s=new ui(n);s.rotateX(Math.PI/2);const r=s.getIndex();if(r)for(let o=0;o<r.count;o+=3){const l=r.getX(o+1);r.setX(o+1,r.getX(o+2)),r.setX(o+2,l)}s.computeVertexNormals();const a=(i.elevation??Tr(e,i.level))+.06;return s.translate(0,a,0),new Fe(s,t)}function wv(i,e,t){const n=Math.PI/180,s=23.44*Math.sin(2*Math.PI/365*(284+e))*n,r=(t-12)*15*n,a=i*n,o=Math.asin(Math.sin(a)*Math.sin(s)+Math.cos(a)*Math.cos(s)*Math.cos(r)),l=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(a)-Math.tan(s)*Math.cos(a))+Math.PI;return{alt:o,az:l}}const Cc=()=>typeof window<"u"&&matchMedia("(pointer: coarse)").matches,Mv={vanity:{p:[7.5,1.68,-10.2],look:[7.6,1,-12.7]},garden:{p:[0,.88,-16],look:[0,.4,-22]},garage:{p:[-9,.88,-30],look:[-10,1,-35]},studio:{p:[.8,.88,-30],look:[.8,.3,-33]},flex:{p:[10,.88,-30],look:[8.5,1,-34]},courtyard:{p:[0,1.68,9.8],look:[0,1,-4]},library:{p:[-10.85,1.68,2.6],look:[-13,1,5.7]},living:{p:[11,1.68,8.3],look:[12.5,1.4,10.8]},mud:{p:[0,1.68,-8.9],look:[0,1.3,-13]},cats:{p:[-8.5,1.68,-10.3],look:[-11.3,1.3,-12]},bath:{p:[12.6,1.68,-10.5],look:[14.6,1.6,-12.5]},bedroom:{p:[1.5,5.6,-9.2],look:[5,4.9,-11.5]}};class Ev{constructor(e,t={}){Be(this,"renderer");Be(this,"scene",new uo);Be(this,"camera");Be(this,"controls");Be(this,"composer",null);Be(this,"ao",null);Be(this,"sky",new Us);Be(this,"sun",new u1("#fff1dc",3.2));Be(this,"hemi",new l1("#e5edff","#918575",1.5));Be(this,"roomEnv",null);Be(this,"skyEnv",null);Be(this,"pmrem");Be(this,"envRT",null);Be(this,"built",null);Be(this,"house",null);Be(this,"highlight",null);Be(this,"overlay");Be(this,"markers",new Map);Be(this,"joystick");Be(this,"dirty",!0);Be(this,"raf",0);Be(this,"clock",new Ih);Be(this,"keys",new Set);Be(this,"yaw",0);Be(this,"pitch",0);Be(this,"foot",0);Be(this,"move",{x:0,y:0});Be(this,"lookDrag",null);Be(this,"stickDrag",null);Be(this,"flight",null);Be(this,"resizeObs");Be(this,"skyTimer",0);Be(this,"mode","exterior");Be(this,"level","L0");Be(this,"hour",15.5);Be(this,"day",290);Be(this,"showNumbers",!0);Be(this,"markerKinds","all");Be(this,"focusedRoom",null);Be(this,"quality");Be(this,"settle",0);Be(this,"walkRoom",null);Be(this,"loop",()=>{this.raf=requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta());if(this.flight){const t=this.flight;t.t=Math.min(1,t.t+e/.9);const n=t.t<.5?2*t.t*t.t:1-Math.pow(-2*t.t+2,2)/2;this.camera.position.lerpVectors(t.from,t.to,n),this.controls.target.lerpVectors(t.tFrom,t.tTo,n),t.t>=1&&(this.flight=null),this.dirty=!0}this.mode==="walk"?this.stepWalk(e):this.controls.update(),this.built&&(this.mode==="walk"||this.settle>0)&&(this.settle-=e,this.built.animate(e,performance.now()),this.dirty=!0),this.dirty&&(this.dirty=!1,this.renderFrame())});this.container=e,this.opts=t,this.quality=t.quality??(Cc()?"fast":"high"),this.renderer=new Sg({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.quality==="high"?2:1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wc,this.renderer.toneMapping=xo,this.renderer.toneMappingExposure=1.02,this.renderer.outputColorSpace=wt,this.renderer.domElement.className="lab-canvas",e.appendChild(this.renderer.domElement),this.pmrem=new co(this.renderer),this.camera=new Vt(49,1,.1,600),this.camera.position.set(0,4.1,40),this.controls=new w1(this.camera,this.renderer.domElement),this.controls.target.set(0,2.9,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.48,this.controls.minDistance=4,this.controls.maxDistance=140,this.controls.addEventListener("change",()=>{this.dirty=!0}),this.sky.scale.setScalar(4e3);const n=this.sky.material.uniforms;n.turbidity.value=4,n.rayleigh.value=1.4,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82,this.scene.add(this.sky,this.hemi,this.sun,this.sun.target),this.sun.castShadow=!0;const s=this.quality==="high"?4096:2048;this.sun.shadow.mapSize.set(s,s);const r=this.sun.shadow.camera;r.left=-46,r.right=46,r.top=46,r.bottom=-46,r.near=1,r.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3,this.sun.target.position.set(0,0,-12),this.quality==="high"&&this.setupComposer(),this.overlay=document.createElement("div"),this.overlay.className="lab-markers",e.appendChild(this.overlay),this.joystick=document.createElement("div"),this.joystick.className="lab-stick",this.joystick.innerHTML='<div class="lab-stick-knob"></div>',e.appendChild(this.joystick),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e),this.resize(),this.bindWalk(),this.updateSun(!0),this.loop()}setupComposer(){const e=this.renderer.getDrawingBufferSize(new ce),t=new on(e.x,e.y,{type:Dn,samples:4});this.composer=new V1(this.renderer,t),this.composer.addPass(new W1(this.scene,this.camera)),this.ao=new hn(this.scene,this.camera,e.x,e.y),this.ao.blendIntensity=.9,this.ao.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:2,scale:1.1,samples:16,distanceFallOff:1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),this.composer.addPass(this.ao),this.composer.addPass(new Y1)}setQuality(e){e!==this.quality&&(this.quality=e,e==="high"&&!this.composer&&this.setupComposer(),e==="fast"&&this.composer&&(this.composer.dispose(),this.composer=null,this.ao=null),this.resize())}setHouse(e){this.house=e,this.built&&(this.scene.remove(this.built.root),this.built.dispose()),this.built=bv(e),this.scene.add(this.built.root),this.highlight=null,this.makeMarkers(),this.applyVisibility(),this.updateSun(!0),this.focusedRoom&&this.markRoom(this.focusedRoom),this.dirty=!0}setMode(e){const t=this.mode;this.mode=e,this.container.classList.toggle("walking",e==="walk"),this.camera.fov=e==="walk"?70:49,this.camera.updateProjectionMatrix(),e==="walk"?(this.controls.enabled=!1,t!=="walk"&&this.startWalk()):(this.controls.enabled=!0,document.pointerLockElement&&document.exitPointerLock(),(t==="walk"||t!==e)&&this.frameDefault()),this.applyVisibility(),this.dirty=!0}setLevel(e){this.level=e,this.applyVisibility(),this.dirty=!0}setTime(e,t){this.hour=e,t!==void 0&&(this.day=t),this.updateSun(!1)}setNumbers(e){this.showNumbers=e,this.dirty=!0}setMarkerKinds(e){this.markerKinds=e,this.dirty=!0}frameDefault(){if(this.mode==="exterior"){const e=Math.max(35,21/(Math.tan(24.5*Math.PI/180)*this.camera.aspect));this.flyTo(new k(0,4.1,e),new k(0,2.9,0))}else{const e=this.camera.aspect;this.flyTo(new k(38/e**.4,43/e**.4,44/e**.4),new k(0,0,-10))}}applyVisibility(){const e=this.built;if(!e)return;const t=this.mode==="cutaway";e.roofs.visible=!t,e.upper.visible=!t||this.level==="L1",e.openForWalking(this.mode==="walk"),this.settle=2.5}focusRoom(e){if(this.focusedRoom=e,this.markRoom(e),!e||!this.built){this.dirty=!0;return}const t=this.built.rooms.find(r=>r.id===e);if(!t)return;if(this.mode==="walk"){const r=Mv[e];r?(this.camera.position.set(...r.p),this.foot=r.p[1]-1.68,this.lookAt(r.look)):(this.foot=t.center.y,this.camera.position.set(t.center.x,t.center.y+1.68,t.center.z)),this.dirty=!0;return}this.mode==="exterior"&&(this.mode="cutaway"),this.level=t.level==="L1"?"L1":"L0",this.applyVisibility();const n=Math.max(9,Math.min(26,t.size*1.05)),s=t.center.clone().add(new k(0,.8,0));this.flyTo(s.clone().add(new k(n*.55,n*.95,n*.7)),s)}markRoom(e){if(!this.built||!this.house)return;this.highlight&&(this.built.root.remove(this.highlight),this.highlight.geometry.dispose(),this.highlight=null);const t=e?this.house.rooms.find(n=>n.id===e):null;t&&!t.outdoor&&this.mode!=="walk"&&(this.highlight=Sv(t,this.house,this.built.materials.highlight),this.highlight.renderOrder=5,this.built.root.add(this.highlight)),this.dirty=!0}flyTo(e,t){this.flight={from:this.camera.position.clone(),to:e,tFrom:this.controls.target.clone(),tTo:t,t:0},this.dirty=!0}setPose(e,t){this.flight=null,this.camera.position.set(...e),this.controls.target.set(...t),this.controls.update(),this.dirty=!0}updateSun(e){var h;const t=((h=this.house)==null?void 0:h.site.latitude)??32.78,{alt:n,az:s}=wv(t,this.day,this.hour),r=new k(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n));this.sky.material.uniforms.sunPosition.value.copy(r);const a=Math.max(0,Math.sin(n));this.sun.position.copy(this.sun.target.position).addScaledVector(r,120),this.sun.intensity=2.7*Math.min(1,a*2.2),this.sun.visible=n>-.02;const o=new je("#ffc58a").lerp(new je("#ffe0af"),Math.min(1,a*2.5));this.sun.color.copy(o),this.hemi.intensity=.15+1.35*Math.min(1,a*3);const l=1-Math.min(1,Math.max(0,(n+.06)/.2));if(this.renderer.toneMappingExposure=1.02+l*.2,this.built){for(const d of this.built.lights)d.visible=!0,d.intensity=(d.userData.base??15)*(1+.6*l);this.built.materials.glow.emissiveIntensity=2.4}this.dirty=!0,clearTimeout(this.skyTimer);const c=()=>{var u;this.envRT&&this.envRT.dispose();const d=new uo,f=new Us;f.scale.setScalar(4e3),Object.entries(this.sky.material.uniforms).forEach(([v,m])=>{f.material.uniforms[v].value=m.value.clone?m.value.clone():m.value}),d.add(f),this.envRT=this.pmrem.fromScene(d,0,.1,5e3),this.roomEnv||(this.roomEnv=this.pmrem.fromScene(new O1,.04).texture),this.scene.environment=this.roomEnv,this.scene.environmentIntensity=Math.max(.15,.65*Math.min(1,a*3+.2)),this.skyEnv=this.envRT.texture;for(const v of((u=this.built)==null?void 0:u.reflective)??[])v.envMap=this.skyEnv,v.needsUpdate=!0;const p=new je("#e4eaec").multiplyScalar(Math.min(1,a*3+.12));this.scene.fog=new No(p,60,260),f.geometry.dispose(),f.material.dispose(),this.dirty=!0};e?c():this.skyTimer=window.setTimeout(c,120)}makeMarkers(){var e;this.overlay.replaceChildren(),this.markers.clear();for(const t of((e=this.built)==null?void 0:e.features)??[]){const n=document.createElement("button");n.className=`lab-marker ${t.kind==="feature"?"":"detail"}`,n.textContent=t.number,n.title=`${t.number} · ${t.title}`,n.addEventListener("click",s=>{var r,a;s.stopPropagation(),(a=(r=this.opts).onFeature)==null||a.call(r,t.number)}),this.overlay.appendChild(n),this.markers.set(t.number,n)}}placeMarkers(){if(!this.built)return;const e=this.container.clientWidth,t=this.container.clientHeight,n=new k,s=this.camera.position;for(const r of this.built.features){const a=this.markers.get(r.number),o=this.mode==="exterior"?!1:this.mode==="cutaway"?r.level===this.level:!0,l=this.markerKinds==="all"||this.markerKinds==="features"==(r.kind==="feature");let c=this.showNumbers&&o&&l;this.focusedRoom&&this.mode!=="walk"&&(c=c&&r.room===this.focusedRoom),this.mode==="walk"&&(c=this.showNumbers&&l&&s.distanceTo(r.pos)<8&&Math.abs(r.pos.y-1.3-this.foot)<2.6),c&&(n.copy(r.pos),this.mode==="cutaway"&&this.level==="L0"&&(n.y=Math.min(n.y,2.6)),n.project(this.camera),c=n.z<1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05,c&&(a.style.transform=`translate(${(n.x+1)/2*e}px, ${(1-n.y)/2*t}px) translate(-50%, -50%)`)),a.style.display=c?"":"none"}}startWalk(){this.focusedRoom=null,this.markRoom(null),this.camera.position.set(0,1.68-.32,14),this.foot=this.built?this.built.floorAt(0,14,0):-.3,this.camera.position.y=this.foot+1.68,this.flight=null,this.lookAt([0,1.5,-7])}lookAt(e){const t=new k(...e).sub(this.camera.position);this.yaw=Math.atan2(-t.x,-t.z),this.pitch=Math.atan2(t.y,Math.hypot(t.x,t.z)),this.applyLook()}applyLook(){this.camera.quaternion.setFromEuler(new Kt(this.pitch,this.yaw,0,"YXZ")),this.dirty=!0}bindWalk(){const e=this.renderer.domElement,t=r=>{var a,o;this.mode!=="walk"||(o=(a=r.target)==null?void 0:a.closest)!=null&&o.call(a,"input,textarea,select")||(this.keys.add(r.key.toLowerCase()),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(r.key.toLowerCase())&&r.preventDefault())},n=r=>this.keys.delete(r.key.toLowerCase());window.addEventListener("keydown",t),window.addEventListener("keyup",n),e.addEventListener("click",()=>{this.mode==="walk"&&!Cc()&&e.requestPointerLock&&e.requestPointerLock()}),document.addEventListener("mousemove",r=>{this.mode!=="walk"||document.pointerLockElement!==e||(this.yaw-=r.movementX*.0024,this.pitch=Math.max(-1.2,Math.min(1.2,this.pitch-r.movementY*.0024)),this.applyLook())}),e.addEventListener("pointerdown",r=>{this.mode!=="walk"||r.pointerType==="mouse"||(this.lookDrag={id:r.pointerId,x:r.clientX,y:r.clientY})}),window.addEventListener("pointermove",r=>{if(this.lookDrag&&r.pointerId===this.lookDrag.id&&(this.yaw+=(r.clientX-this.lookDrag.x)*.005,this.pitch=Math.max(-1.2,Math.min(1.2,this.pitch+(r.clientY-this.lookDrag.y)*.004)),this.lookDrag.x=r.clientX,this.lookDrag.y=r.clientY,this.applyLook()),this.stickDrag&&r.pointerId===this.stickDrag.id){const a=r.clientX-this.stickDrag.x,o=r.clientY-this.stickDrag.y,l=Math.min(48,Math.hypot(a,o)),c=Math.atan2(o,a);this.move.x=Math.cos(c)*l/48,this.move.y=Math.sin(c)*l/48,this.joystick.firstChild.style.transform=`translate(${Math.cos(c)*l}px, ${Math.sin(c)*l}px)`}});const s=r=>{var a,o;((a=this.lookDrag)==null?void 0:a.id)===r.pointerId&&(this.lookDrag=null),((o=this.stickDrag)==null?void 0:o.id)===r.pointerId&&(this.stickDrag=null,this.move={x:0,y:0},this.joystick.firstChild.style.transform="")};window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),this.joystick.addEventListener("pointerdown",r=>{r.stopPropagation();const a=this.joystick.getBoundingClientRect();this.stickDrag={id:r.pointerId,x:a.left+a.width/2,y:a.top+a.height/2}})}stepWalk(e){var h,d;if(!this.built)return;const t=this.keys;let n=0,s=0;(t.has("w")||t.has("arrowup"))&&(s-=1),(t.has("s")||t.has("arrowdown"))&&(s+=1),(t.has("a")||t.has("arrowleft"))&&(n-=1),(t.has("d")||t.has("arrowright"))&&(n+=1),t.has("q")&&(this.yaw+=e*1.6,this.applyLook()),t.has("e")&&(this.yaw-=e*1.6,this.applyLook()),n+=this.move.x,s+=this.move.y;const r=Math.hypot(n,s),a=this.camera.position;if(r>.01){const f=(t.has("shift")?3.6:1.7)*Math.min(1,r),p=Math.sin(this.yaw),u=Math.cos(this.yaw),v=(n*u+s*p)/r,m=(-n*p+s*u)/r,g=a.x+v*f*e,S=a.z+m*f*e,x=this.built,_=(D,E)=>x.canWalk(D,E,this.foot)&&x.floorAt(D,E,this.foot)-this.foot<.6;_(g,S)?(a.x=g,a.z=S):_(g,a.z)?a.x=g:_(a.x,S)&&(a.z=S),this.dirty=!0}const o=this.built.floorAt(a.x,a.z,this.foot),l=mi.damp(this.foot,o,o>this.foot?14:9,e);Math.abs(l-this.foot)>1e-4&&(this.foot=l,this.dirty=!0),a.y=this.foot+1.68;const c=this.house?this.roomAt(a.x,a.z):null;c!==this.walkRoom&&(this.walkRoom=c,(d=(h=this.opts).onRoomChange)==null||d.call(h,c))}roomAt(e,t){var r;if(t<-14.3)return t<-28&&t>-38&&e>-14&&e<14?e<-4?"garage":e<6?"studio":"flex":"garden";if(this.foot>2.5)return"bedroom";const n="L0",s=this.house.rooms.filter(a=>a.level===n&&Tv([e,t],a.poly));return s.sort((a,o)=>Rc(a.poly)-Rc(o.poly)),((r=s[0])==null?void 0:r.id)??null}resize(){var n;const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);if(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.composer){const s=this.renderer.getDrawingBufferSize(new ce);this.composer.setSize(e,t),(n=this.ao)==null||n.setSize(s.x,s.y)}this.dirty=!0}renderFrame(){this.composer&&this.mode!=="walk"?this.composer.render():this.composer&&this.quality==="high"?this.composer.render():this.renderer.render(this.scene,this.camera),this.placeMarkers()}get ready(){return!!this.built&&!this.dirty}async exportGLB(){const{GLTFExporter:e}=await sl(async()=>{const{GLTFExporter:n}=await import("./GLTFExporter-lRl7qjKy.js");return{GLTFExporter:n}},__vite__mapDeps([0,1,2,3]),import.meta.url),t=await new e().parseAsync(this.exportRoot(!0),{binary:!0,onlyVisible:!0,maxTextureSize:1024});return new Blob([t],{type:"model/gltf-binary"})}async exportUSDZ(){const{USDZExporter:e}=await sl(async()=>{const{USDZExporter:n}=await import("./USDZExporter-FJ45dS60.js");return{USDZExporter:n}},__vite__mapDeps([4,1,2,3]),import.meta.url),t=await new e().parseAsync(this.exportRoot(!1),{quickLookCompatible:!0,maxTextureSize:1024});return new Blob([t],{type:"model/vnd.usdz+zip"})}exportRoot(e){const t=new Wt;return t.name="Labyrinthos",this.built&&(this.built.root.updateMatrixWorld(!0),this.built.root.traverse(n=>{const s=n;if(!s.isMesh||!n.visible)return;let r=n;for(;r;){if(!r.visible)return;r=r.parent}if(s.geometry.type==="PlaneGeometry"&&s.geometry.parameters.width>100||s.isInstancedMesh&&!e)return;const a=s.isInstancedMesh?s.clone():new Fe(s.geometry,s.material);a.applyMatrix4(s.matrixWorld),t.add(a)})),t}dispose(){var e,t;cancelAnimationFrame(this.raf),this.resizeObs.disconnect(),(e=this.built)==null||e.dispose(),(t=this.composer)==null||t.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.overlay.remove(),this.joystick.remove()}}function Tv(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){const[r,a]=e[n],[o,l]=e[s];a>i[1]!=l>i[1]&&i[0]<(o-r)*(i[1]-a)/(l-a)+r&&(t=!t)}return t}function Rc(i){let e=0;for(let t=0;t<i.length;t++){const[n,s]=i[t],[r,a]=i[(t+1)%i.length];e+=n*a-r*s}return Math.abs(e/2)}const Av=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Cv=[15,46,74,105,135,166,196,227,258,288,319,349],Rv=i=>{const e=Math.floor(i),t=Math.round((i-e)*60),n=e>=12?"pm":"am";return`${(e+11)%12+1}:${String(t).padStart(2,"0")} ${n}`};function Pv({route:i,preview:e,onEndPreview:t}){const n=Ln(),s=Pe.useRef(null),r=Pe.useRef(null),a=i.params,[o,l]=Pe.useState(a.get("mode")||"exterior"),[c,h]=Pe.useState(a.get("level")||"L0"),[d,f]=Pe.useState(Number(a.get("t")??15.5)),[p,u]=Pe.useState(Number(a.get("m")??9)),[v,m]=Pe.useState(a.get("kinds")||"features"),[g,S]=Pe.useState(a.has("numbers")?a.get("numbers")!=="0":!matchMedia("(pointer: coarse)").matches),[x,_]=Pe.useState(a.get("room")),[D,E]=Pe.useState(null),[T,w]=Pe.useState(null),[b,y]=Pe.useState(!1),[R,O]=Pe.useState(""),M=e&&a.get("preview")===e.id?e.house:n.house;Pe.useEffect(()=>{const F=new Ev(s.current,{onFeature:ee=>E(ee),onRoomChange:ee=>w(ee),quality:a.get("quality")||void 0});return r.current=F,window.__lab=F,()=>{F.dispose(),r.current=null}},[]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setHouse(M)},[M]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setMode(o)},[o]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setLevel(c)},[c]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setTime(d,Cv[p])},[d,p]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setNumbers(g)},[g]),Pe.useEffect(()=>{var F;(F=r.current)==null||F.setMarkerKinds(v)},[v]),Pe.useEffect(()=>{const F=r.current;if(F&&(F.focusRoom(x),x)){const ee=M.rooms.find(H=>H.id===x);ee&&o==="exterior"&&l("cutaway"),ee&&h(ee.level==="L1"?"L1":"L0")}},[x]);const U=D?M.features.find(F=>F.number===D):null,V=D?n.features.get(D):void 0,N=F=>{var ee;return((ee=M.rooms.find(H=>H.id===F))==null?void 0:ee.name)??""},B=e?n.proposals.find(F=>F.id===e.id):null,z=Pe.useMemo(()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,[]),$=async F=>{const ee=r.current;if(ee){O(F==="glb"?"Packing the model…":"Preparing AR…");try{const H=F==="glb"?await ee.exportGLB():await ee.exportUSDZ(),K=URL.createObjectURL(H),G=document.createElement("a");G.href=K,F==="usdz"&&z?(G.rel="ar",G.appendChild(document.createElement("img"))):G.download=`Labyrinthos.${F}`,document.body.appendChild(G),G.click(),G.remove(),setTimeout(()=>URL.revokeObjectURL(K),6e4)}catch(H){alert(H.message)}finally{O("")}}};return C.jsxs("div",{className:`lab-model mode-${o}`,children:[C.jsx("div",{className:"lab-stage",ref:s}),B&&M!==n.house&&C.jsxs("div",{className:"lab-preview-banner",children:[C.jsxs("span",{children:[C.jsx("b",{children:"Preview"})," · ",B.id," ",B.title,". Nothing is changed until you approve it."]}),C.jsx("button",{className:"lab-btn",onClick:()=>mn("proposals",B.id),children:"Back to the proposal"}),C.jsx("button",{className:"lab-btn ghost",onClick:()=>{t(),mn("model")},children:"End preview"})]}),C.jsxs("div",{className:"lab-hud top",children:[C.jsx("div",{className:"lab-seg",role:"tablist","aria-label":"View",children:["exterior","cutaway","walk"].map(F=>C.jsx("button",{role:"tab","aria-selected":o===F,onClick:()=>{l(F),F!=="cutaway"&&_(null)},children:F==="exterior"?"Exterior":F==="cutaway"?"Cutaway":"Walk"},F))}),o==="cutaway"&&C.jsxs("div",{className:"lab-seg small","aria-label":"Floor",children:[C.jsx("button",{"aria-selected":c==="L0",onClick:()=>h("L0"),children:"Ground floor"}),C.jsx("button",{"aria-selected":c==="L1",onClick:()=>h("L1"),children:"Upper floor"})]}),C.jsx("button",{className:`lab-chip-btn ${b?"on":""}`,onClick:()=>y(!b),children:"Rooms"})]}),C.jsxs("div",{className:`lab-hud rooms ${b?"open":""}`,children:[C.jsx("div",{className:"lab-eyebrow",children:"Go to a room"}),M.rooms.map(F=>C.jsxs("button",{className:x===F.id?"on":"",onClick:()=>{_(x===F.id?null:F.id),y(!1)},children:[F.name,F.level==="L1"&&C.jsx("small",{children:" · upstairs"})]},F.id))]}),C.jsxs("div",{className:"lab-hud right",children:[C.jsxs("label",{className:"lab-toggle",children:[C.jsx("input",{type:"checkbox",checked:g,onChange:F=>S(F.target.checked)})," Numbers",C.jsxs("select",{value:v,onChange:F=>m(F.target.value),"aria-label":"Which numbers",children:[C.jsx("option",{value:"all",children:"All"}),C.jsx("option",{value:"features",children:"Features"}),C.jsx("option",{value:"details",children:"Details & ideas"})]})]}),C.jsx("button",{className:"lab-chip-btn desktop-only",disabled:!!R,onClick:()=>$("glb"),children:"Download .glb"}),C.jsx("button",{className:"lab-chip-btn",disabled:!!R,onClick:()=>$("usdz"),children:z?"View in AR":"Download .usdz"}),R&&C.jsx("span",{className:"lab-muted small",children:R})]}),C.jsxs("div",{className:"lab-hud bottom",children:[C.jsxs("div",{className:"lab-sun",children:[C.jsx("span",{className:"lab-sun-icon","aria-hidden":!0,children:"☀"}),C.jsx("input",{type:"range",min:5.5,max:21,step:.25,value:d,onChange:F=>f(Number(F.target.value)),"aria-label":"Time of day"}),C.jsx("span",{className:"lab-sun-time",children:Rv(d)}),C.jsx("select",{value:p,onChange:F=>u(Number(F.target.value)),"aria-label":"Month",children:Av.map((F,ee)=>C.jsx("option",{value:ee,children:F},F))})]}),o==="walk"&&C.jsxs("div",{className:"lab-walk-hint",children:[T?C.jsx("b",{children:N(T)}):C.jsx("b",{children:"Outside"}),C.jsx("span",{className:"desktop-only",children:" · Click to look around, W A S D to walk, Shift to hurry, Esc to let go"}),C.jsx("span",{className:"touch-only",children:" · Drag to look, use the stick to walk"})]}),o!=="walk"&&x&&C.jsxs("div",{className:"lab-walk-hint",children:[C.jsx("b",{children:N(x)})," ",C.jsx("button",{className:"lab-link",onClick:()=>mn("rooms",x),children:"Open the room"})," ",C.jsx("button",{className:"lab-link",onClick:()=>_(null),children:"Show the whole house"})]})]}),U&&C.jsxs(Hc,{eyebrow:`${(U.kind??"feature")==="feature"?"Feature":"Detail"} ${U.number} · ${N(U.room)}`,title:U.title,onClose:()=>E(null),children:[(M.changes??[]).filter(F=>F.feature===U.number).map((F,ee)=>C.jsxs("p",{className:"lab-note",children:["Approved change: ",F.text]},ee)),V&&ft(V.meta.image)&&C.jsx(Gn,{path:ft(V.meta.image),className:"wide"}),V?C.jsx(Cn,{body:V.body.replace(/\n!\[\]\([^)]*\)\s*$/,"")}):C.jsx("p",{className:"lab-muted",children:"Added by an approved proposal; it has no note of its own yet."}),C.jsx("p",{children:C.jsxs("button",{className:"lab-link",onClick:()=>{E(null),mn("rooms",U.room)},children:["Open ",N(U.room)]})})]})]})}const Dv={walnut:"#e7d3bd",oak:"#f0e1c8",terrazzo:"#efe9df",tile:"#dbe6dc",concrete:"#e6e2db",stone:"#ece5d6",grass:"#dfe7cf"};function Lv({route:i,preview:e}){const t=Ln(),n=e&&i.params.get("preview")===e.id?e.house:t.house,[s,r]=Pe.useState(i.params.get("level")||"L0"),[a,o]=Pe.useState(i.params.get("site")==="1"),[l,c]=Pe.useState(!1),[h,d]=Pe.useState(!1),f=a?{x:-30,y:-44,w:60,h:72}:{x:-21,y:-19.5,w:42,h:36},[p,u]=Pe.useState(f),v=Pe.useRef(null),m=Pe.useRef(null),g=Pe.useRef(new Map),S=T=>{o(T),u(T?{x:-30,y:-44,w:60,h:72}:{x:-21,y:-19.5,w:42,h:36})},x=(T,w,b)=>u(y=>{const R=w??y.x+y.w/2,O=b??y.y+y.h/2,M=Math.max(6,Math.min(140,y.w*T)),U=y.h/y.w*M;return{x:R-(R-y.x)/y.w*M,y:O-(O-y.y)/y.h*U,w:M,h:U}}),_=T=>{const w=v.current.getBoundingClientRect(),b=Math.max(p.w/w.width,p.h/w.height),y=p.x+p.w/2-w.width*b/2,R=p.y+p.h/2-w.height*b/2;return{x:y+(T.clientX-w.left)*b,y:R+(T.clientY-w.top)*b,s:b}},D=Pe.useMemo(()=>Uv(n,s,a,l,h),[n,s,a,l,h]),E=()=>{const T=new Blob([v.current.outerHTML],{type:"image/svg+xml"}),w=document.createElement("a");w.href=URL.createObjectURL(T),w.download=`Labyrinthos plan (${s==="L0"?"ground floor":"upper floor"}).svg`,w.click()};return C.jsxs("div",{className:"lab-plan",children:[C.jsxs("div",{className:"lab-plan-bar",children:[C.jsxs("div",{className:"lab-seg small",children:[C.jsx("button",{"aria-selected":s==="L0",onClick:()=>r("L0"),children:"Ground floor"}),C.jsx("button",{"aria-selected":s==="L1",onClick:()=>r("L1"),children:"Upper floor"})]}),C.jsxs("div",{className:"lab-seg small",children:[C.jsx("button",{"aria-selected":!a,onClick:()=>S(!1),children:"House"}),C.jsx("button",{"aria-selected":a,onClick:()=>S(!0),children:"Whole site"})]}),n.items.length>0&&C.jsxs("label",{className:"lab-toggle",children:[C.jsx("input",{type:"checkbox",checked:h,onChange:T=>d(T.target.checked)})," Approved additions"]}),C.jsxs("label",{className:"lab-toggle",children:[C.jsx("input",{type:"checkbox",checked:l,onChange:T=>c(T.target.checked)})," Feature numbers"]}),C.jsx("span",{className:"lab-spacer"}),C.jsx("button",{className:"lab-chip-btn",onClick:()=>x(.8),"aria-label":"Zoom in",children:"+"}),C.jsx("button",{className:"lab-chip-btn",onClick:()=>x(1.25),"aria-label":"Zoom out",children:"−"}),C.jsx("button",{className:"lab-chip-btn",onClick:E,children:"Save as SVG"})]}),C.jsx("svg",{ref:v,className:"lab-plan-svg",xmlns:"http://www.w3.org/2000/svg",viewBox:`${p.x} ${p.y} ${p.w} ${p.h}`,preserveAspectRatio:"xMidYMid meet",onWheel:T=>{const w=_(T);x(T.deltaY>0?1.12:.89,w.x,w.y)},onPointerDown:T=>{var w,b;g.current.set(T.pointerId,{x:T.clientX,y:T.clientY}),m.current={x:T.clientX,y:T.clientY,v:p},(b=(w=T.target).setPointerCapture)==null||b.call(w,T.pointerId)},onPointerMove:T=>{const w=g.current;if(w.has(T.pointerId)&&w.size===2){const[O,M]=[...w.values()],U=Math.hypot(O.x-M.x,O.y-M.y);w.set(T.pointerId,{x:T.clientX,y:T.clientY});const[V,N]=[...w.values()],B=Math.hypot(V.x-N.x,V.y-N.y);U>0&&B>0&&x(U/B);return}if(!m.current)return;const b=v.current.getBoundingClientRect(),y=Math.max(p.w/b.width,p.h/b.height),R=m.current.v;u({...R,x:R.x-(T.clientX-m.current.x)*y,y:R.y-(T.clientY-m.current.y)*y})},onPointerUp:T=>{g.current.delete(T.pointerId),m.current=null},onPointerCancel:T=>{g.current.delete(T.pointerId),m.current=null},onClick:T=>{const w=T.target.closest("[data-room]");w&&!m.current&&mn("rooms",w.getAttribute("data-room"))},children:D}),C.jsxs("div",{className:"lab-plan-legend",children:[C.jsx("span",{children:"Metres. North is up; the street is at the bottom."}),e&&i.params.get("preview")===e.id&&C.jsxs("b",{children:[" · Previewing ",e.id,", not approved"]})]})]})}const Nv=i=>(Math.round(i*100)/100).toFixed(2),mo=i=>i.map(([e,t])=>`${e},${t}`).join(" ");function Pc(i){const e=Z1(i.a,i.b),t=(i.b[0]-i.a[0])/e,n=(i.b[1]-i.a[1])/e,s=Math.max(i.thickness,.06)/2,r=-n*s,a=t*s,o=mo([[i.a[0]+r,i.a[1]+a],[i.b[0]+r,i.b[1]+a],[i.b[0]-r,i.b[1]-a],[i.a[0]-r,i.a[1]-a]]),l=i.base??0,c=l+i.height;return i.kind==="door"?[C.jsx("line",{x1:i.a[0],y1:i.a[1],x2:i.b[0],y2:i.b[1],className:"pl-doorline"},i.id)]:i.kind==="curtain"?[C.jsx("polygon",{points:o,className:"pl-curtain"},i.id),C.jsx("line",{x1:i.a[0],y1:i.a[1],x2:i.b[0],y2:i.b[1],className:"pl-glass"},i.id+"g")]:l>1.2?[C.jsx("polygon",{points:o,className:"pl-head"},i.id)]:c<1.3?[C.jsx("polygon",{points:o,className:"pl-sill"},i.id),C.jsx("line",{x1:i.a[0],y1:i.a[1],x2:i.b[0],y2:i.b[1],className:"pl-glass"},i.id+"g")]:[C.jsx("polygon",{points:o,className:"pl-wall"},i.id)]}function Iv(i,e){const t=e.rooms.find(f=>f.id===i.room),{W:n,D:s,rotY:r}=zh(i,t),a=-r*180/Math.PI,[o,l]=i.pos,h=`pl-item ${(i.elevation??0)>1.8?"overhead":""} t-${i.type}`;if(["table-round","pit","ring-shelf","pendant","tree","carousel"].includes(i.type)){const f=i.size[0]/2;return i.type==="tree"?C.jsx("circle",{cx:o,cy:l,r:f,className:"pl-tree"},i.id):i.type==="pit"?C.jsxs("g",{children:[C.jsx("circle",{cx:o,cy:l,r:f,className:"pl-pit"}),C.jsx("circle",{cx:o,cy:l,r:f-.75,className:"pl-item"})]},i.id):i.type==="ring-shelf"?C.jsxs("g",{children:[C.jsx("circle",{cx:o,cy:l,r:f,className:"pl-item overhead"}),C.jsx("circle",{cx:o,cy:l,r:f-.38,className:"pl-item overhead"})]},i.id):C.jsx("circle",{cx:o,cy:l,r:f,className:h},i.id)}if(i.type==="platform-semi"||i.type==="stage-semi"){const f=n/2;return C.jsx("path",{transform:`translate(${o} ${l}) rotate(${a})`,d:`M ${-f} ${-s/2} A ${f} ${f} 0 0 0 ${f} ${-s/2} Z`,className:h},i.id)}return C.jsxs("g",{transform:`translate(${o} ${l}) rotate(${a})`,children:[C.jsx("rect",{x:-n/2,y:-s/2,width:n,height:s,className:h,rx:["sofa-square","bed","tub","car"].includes(i.type)?.12:.02}),i.type==="shelving"&&C.jsx("line",{x1:-n/2,y1:-s/2+s*.55,x2:n/2,y2:-s/2+s*.55,className:"pl-thin"}),i.type==="bed"&&C.jsx("rect",{x:-n/2+.08,y:-s/2+.08,width:n-.16,height:.4,className:"pl-thin"})]},i.id)}function cn(i,e,t,n,s=!0){const r=[];i[i.length-1]-i[0];for(let o=0;o<i.length;o++){const l=i[o];if(r.push(t?C.jsx("line",{x1:l-.25,y1:e+.25,x2:l+.25,y2:e-.25,className:"pl-dim"},`${n}t${o}`):C.jsx("line",{x1:e-.25,y1:l+.25,x2:e+.25,y2:l-.25,className:"pl-dim"},`${n}t${o}`)),o===0)continue;const c=i[o-1],h=(l+c)/2,d=Nv(l-c);r.push(t?C.jsx("line",{x1:c,y1:e,x2:l,y2:e,className:"pl-dim"},`${n}l${o}`):C.jsx("line",{x1:e,y1:c,x2:e,y2:l,className:"pl-dim"},`${n}l${o}`)),s&&l-c>1.4&&r.push(t?C.jsx("text",{x:h,y:e-.3,className:"pl-dimtext",children:d},`${n}x${o}`):C.jsx("text",{x:e-.3,y:h,className:"pl-dimtext",transform:`rotate(-90 ${e-.3} ${h})`,children:d},`${n}x${o}`))}return r}function Uv(i,e,t,n,s){const r=[],a=i.landscape;if(e==="L0"){r.push(C.jsx("rect",{x:-60,y:-70,width:120,height:140,className:"pl-lawn"},"lawn")),r.push(C.jsx("rect",{x:-60,y:a.street.y,width:120,height:a.street.width,className:"pl-street"},"street")),r.push(C.jsx("rect",{x:-60,y:a.street.y-a.street.sidewalk,width:120,height:a.street.sidewalk,className:"pl-path"},"walk"));for(const v of a.paths){const[m,g,S,x]=v.rect;r.push(C.jsx("rect",{x:m,y:g,width:S-m,height:x-g,className:"pl-path"},v.id))}for(const v of a.beds){const[m,g,S,x]=v.rect;r.push(C.jsx("rect",{x:m,y:g,width:S-m,height:x-g,className:"pl-bed"},v.id))}const[l,c,h,d]=a.courtyard.rect;r.push(C.jsx("rect",{x:l,y:c,width:h-l,height:d-c,className:"pl-court"},"court"));for(const v of a.pools){const m=v.side==="w"?-1:1,g=S=>m*S;r.push(C.jsx("path",{className:"pl-water",d:`M ${g(8.94)} -5.6 L ${g(8.94)} 10.2 C ${g(7.6)} 10.4 ${g(6.6)} 9.5 ${g(6.8)} 7.8 C ${g(7.25)} 5.9 ${g(6)} 4.6 ${g(6.7)} 2.6 C ${g(7.3)} 0.6 ${g(6.5)} -0.8 ${g(6.9)} -2.5 C ${g(7.1)} -4.3 ${g(7.8)} -5.6 ${g(8.94)} -5.6 Z`},v.id))}const f=a.labyrinth,[p,u]=f.center;for(let v=0;v<(f.rings??6);v++){const m=(v%2===0?0:Math.PI)+(f.gap??.23),g=(f.r0??1)+v*(f.step??.58),S=m+Math.PI*2-2*(f.gap??.23),x=(_,D)=>`${p+Math.cos(_)*D} ${u+Math.sin(_)*D}`;r.push(C.jsx("path",{className:"pl-labline",d:`M ${x(m,g)} A ${g} ${g} 0 1 1 ${x(S,g)}`},"ring"+v)),v<(f.rings??6)-1&&r.push(C.jsx("path",{className:"pl-labline",d:`M ${x(S,g)} L ${x(S,g+(f.step??.58))}`},"link"+v))}r.push(C.jsx("circle",{cx:p,cy:u,r:.45,className:"pl-labcentre"},"labc"))}const o=i.rooms.filter(l=>l.level===e&&(t||!["garden"].includes(l.id))&&!(l.outdoor&&e==="L1"));for(const l of o)l.id==="courtyard"||l.id==="garden"||r.push(C.jsx("polygon",{points:mo(l.poly),fill:Dv[l.floor]??"#eee",className:"pl-room","data-room":l.id},"r"+l.id));if(e==="L1"){for(const l of i.rooms.filter(c=>c.level==="L0"&&!c.outdoor))r.push(C.jsx("polygon",{points:mo(l.poly),className:"pl-below"},"below"+l.id));for(const l of i.slabs){const[c,h,d,f]=l.rect;r.push(C.jsx("rect",{x:c,y:h,width:d-c,height:f-h,className:"pl-balcony"},l.id))}}for(const l of i.stairs){const[c,h,d,f]=l.rect,p=l.direction.endsWith("x"),u=l.risers-1,v=[];for(let S=1;S<u;S++){const x=S/u;if(p){const _=c+(d-c)*x;v.push(C.jsx("line",{x1:_,y1:h,x2:_,y2:f,className:"pl-thin"},S))}else{const _=h+(f-h)*x;v.push(C.jsx("line",{x1:c,y1:_,x2:d,y2:_,className:"pl-thin"},S))}}const m=l.direction==="-y"?[(c+d)/2,f-.3]:l.direction==="+y"?[(c+d)/2,h+.3]:l.direction==="+x"?[c+.3,(h+f)/2]:[d-.3,(h+f)/2],g=l.direction==="-y"?[(c+d)/2,h+.4]:l.direction==="+y"?[(c+d)/2,f-.4]:l.direction==="+x"?[d-.4,(h+f)/2]:[c+.4,(h+f)/2];r.push(C.jsxs("g",{className:e==="L1"?"pl-dimmed":"",children:[C.jsx("rect",{x:c,y:h,width:d-c,height:f-h,className:"pl-stair"}),v,C.jsx("line",{x1:m[0],y1:m[1],x2:g[0],y2:g[1],className:"pl-arrow",markerEnd:"url(#arrow)"}),C.jsx("text",{x:m[0],y:m[1]+.55,className:"pl-small",children:"UP"})]},l.id))}if(s)for(const l of i.items.filter(c=>c.level===e))!t&&l.room==="garden"||r.push(Iv(l,i));if(e==="L0"&&t)for(const[l,c]of a.trees)r.push(C.jsx("circle",{cx:l,cy:c,r:2.75,className:"pl-tree"},`t${l},${c}`));for(const l of i.walls.filter(c=>c.level===e&&(c.base??0)<1))r.push(...Pc(l));if(e==="L0")for(const l of i.walls.filter(c=>(c.base??0)>=1))r.push(...Pc(l).map((c,h)=>C.jsx("g",{className:"pl-above",children:c},"above"+l.id+h)));for(const l of i.roofs){const c=(l.eave??l.top??0)>5;if(e==="L0"&&c||e==="L1"&&!c)continue;const[h,d,f,p]=l.rect;r.push(C.jsx("rect",{x:h,y:d,width:f-h,height:p-d,className:"pl-roofline"},"roof"+l.id)),l.type==="gable"&&l.ridgeX!==void 0&&r.push(C.jsx("line",{x1:l.ridgeX,y1:d,x2:l.ridgeX,y2:p,className:"pl-ridge"},"ridge"+l.id)),l.skylight&&e==="L1"&&r.push(C.jsx("circle",{cx:l.skylight.center[0],cy:l.skylight.center[1],r:l.skylight.radius,className:"pl-roofline"},"sky"+l.id))}for(const l of o){if(l.id==="garden"&&!t)continue;const c=l.id==="courtyard"?[0,-4.2]:l.id==="garden"?[0,-24.6]:kh(l.poly),[h,d,f,p]=ks(l.poly),u=Math.min(f-h,p-d)<3;r.push(C.jsxs("g",{className:`pl-label ${u?"small":""}`,"data-room":l.id,children:[C.jsx("text",{x:c[0],y:c[1]-(u?.1:.25),className:"pl-name",children:l.name}),!u&&C.jsx("text",{x:c[0],y:c[1]+.55,className:"pl-size",children:`${+(f-h).toFixed(2)} × ${+(p-d).toFixed(2)} m · ${Yo(qo(l.poly))}`})]},"lbl"+l.id))}if(n)for(const l of i.features.filter(c=>c.level===e))r.push(C.jsxs("g",{className:`pl-feature ${l.kind&&l.kind!=="feature"?"detail":""}`,children:[C.jsx("circle",{cx:l.pos[0],cy:l.pos[1],r:.42}),C.jsx("text",{x:l.pos[0],y:l.pos[1]+.16,children:l.number})]},"f"+l.number));return e==="L0"?(r.push(...cn([-16,-5,5,10.2,16],-16.2,!0,"dn")),r.push(...cn([-16,16],-17.6,!0,"dno")),r.push(...cn([-16,-9,9,16],13.6+.6,!0,"ds",!0)),r.push(...cn([-14,-10.2,-8,12],-18.2,!1,"dw")),r.push(...cn([-14,12],-19.6,!1,"dwo")),r.push(...cn([-14,-8,12],18.2,!1,"de")),t&&(r.push(...cn([-14,-4,6,14],-40.2,!0,"db")),r.push(...cn([-38,-28,-14],16.8,!1,"dbe")))):(r.push(...cn([-16,-2,16],-16.2,!0,"un")),r.push(...cn([-14,-11.8,-8,-6.4],18.2,!1,"ue"))),r.push(C.jsxs("g",{transform:`translate(${t?24:18.5} ${t?-38:-17})`,className:"pl-north",children:[C.jsx("circle",{r:.9}),C.jsx("path",{d:"M0 -0.7 L0.35 0.4 L0 0.15 L-0.35 0.4 Z"}),C.jsx("text",{y:-1.2,children:"N"})]},"north")),C.jsxs(C.Fragment,{children:[C.jsx("defs",{children:C.jsx("marker",{id:"arrow",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse",children:C.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#3b342e"})})}),r]})}function Ov({route:i}){const e=Ln(),{house:t}=e,n=i.id;return n?C.jsx(kv,{id:n}):C.jsxs("div",{className:"lab-page",children:[C.jsxs("header",{className:"lab-page-head",children:[C.jsxs("div",{className:"lab-eyebrow",children:[t.rooms.length," rooms · ",t.features.filter(s=>(s.kind??"feature")==="feature").length," features · ",t.features.filter(s=>(s.kind??"feature")!=="feature").length," details, studies and ideas"]}),C.jsx("h1",{children:"Rooms"})]}),C.jsx("div",{className:"lab-grid rooms",children:t.rooms.map(s=>{const r=e.rooms.get(s.id),a=ft(r==null?void 0:r.meta.cover),o=t.features.filter(c=>c.room===s.id&&(c.kind??"feature")==="feature").length,l=t.features.filter(c=>c.room===s.id&&(c.kind??"feature")!=="feature").length;return C.jsxs("a",{className:"lab-card room",href:`#/rooms/${s.id}`,children:[a?C.jsx(Gn,{path:a}):C.jsx("div",{className:"lab-img ph-pattern"}),C.jsxs("div",{className:"lab-card-body",children:[C.jsx("h3",{children:s.name}),C.jsxs("div",{className:"lab-meta",children:[s.outdoor?"Outside":s.level==="L1"?"Upstairs":"Ground floor"," · ",Fh(s)," · ",Yo(qo(s.poly)),o?` · ${o} features`:"",l?` · ${l} details`:""]}),r&&C.jsx("p",{children:(vo(r.body).get("")??"").split(`
`)[0]})]})]},s.id)})})]})}function kv({id:i}){const e=Ln(),t=vi(),{house:n}=e,s=n.rooms.find(w=>w.id===i),r=e.rooms.get(i),[a,o]=Pe.useState(!1),[l,c]=Pe.useState(""),[h,d]=Pe.useState(!1);if(!s)return C.jsx("div",{className:"lab-page",children:C.jsxs("p",{children:["No room called ",i,"."]})});const f=n.features.filter(w=>w.room===i),p=f.filter(w=>(w.kind??"feature")==="feature"),u=f.filter(w=>(w.kind??"feature")!=="feature"),v=(n.changes??[]).filter(w=>f.some(b=>b.number===w.feature)),[m,g]=Pe.useState(!1),S=n.items.filter(w=>w.room===i),x=r?vo(r.body):new Map,_=x.get("Notes")??"",D=e.proposals.filter(w=>w.rooms.includes(i)),E=p.map(w=>{var b;return ft((b=e.features.get(w.number))==null?void 0:b.meta.image)}).filter(Boolean),T=async()=>{if(r){d(!0);try{await t.saveNote(r.path,r.meta,Oc(r.body,"Notes",l),r.version),o(!1)}catch(w){alert(w.message)}finally{d(!1)}}};return C.jsxs("div",{className:"lab-page",children:[C.jsx("a",{className:"lab-back",href:"#/rooms",children:"← All rooms"}),C.jsxs("header",{className:"lab-page-head",children:[C.jsxs("div",{className:"lab-eyebrow",children:[s.outdoor?"Outside":s.level==="L1"?"Upstairs":"Ground floor"," · ",Fh(s)," · ",Yo(qo(s.poly)),s.ceiling?` · ${s.ceiling} m ceiling`:""]}),C.jsx("h1",{children:s.name}),r&&C.jsx("p",{className:"lab-lede",children:x.get("")}),C.jsxs("div",{className:"lab-actions",children:[C.jsx("button",{className:"lab-btn",onClick:()=>mn("model",void 0,{mode:"cutaway",room:i}),children:"Show in 3D"}),C.jsx("button",{className:"lab-btn ghost",onClick:()=>mn("plan",void 0,{level:s.level}),children:"Show on the plan"})]}),s.assumed&&C.jsxs("p",{className:"lab-note",children:["This room comes from proposal ",s.assumed,", which is waiting for your approval. ",C.jsx("a",{href:`#/proposals/${s.assumed}`,children:"Open it"})]})]}),E.length>0&&C.jsx("div",{className:"lab-strip",children:E.slice(0,8).map(w=>C.jsx(Gn,{path:w},w))}),C.jsxs("section",{className:"lab-section",children:[C.jsxs("div",{className:"lab-section-head",children:[C.jsx("h2",{children:"Notes"}),r&&!a&&C.jsx("button",{className:"lab-link",onClick:()=>{c(_),o(!0)},children:"Edit"})]}),a?C.jsxs("div",{className:"lab-edit",children:[C.jsx("textarea",{value:l,onChange:w=>c(w.target.value),rows:8,className:"lab-input",placeholder:"Anything about this room: what it is for, how it should feel, what to remember."}),C.jsxs("div",{className:"lab-actions",children:[C.jsx("button",{className:"lab-btn",disabled:h,onClick:T,children:h?"Saving…":"Save"}),C.jsx("button",{className:"lab-btn ghost",onClick:()=>o(!1),children:"Cancel"})]})]}):_?C.jsx(Cn,{body:_}):C.jsx("p",{className:"lab-muted",children:"No notes yet."})]}),C.jsxs("section",{className:"lab-section",children:[C.jsx("h2",{children:"Features"}),C.jsxs("div",{className:"lab-features",children:[p.map(w=>{const b=e.features.get(w.number);return C.jsxs("article",{className:"lab-feature",children:[b&&ft(b.meta.image)&&C.jsx(Gn,{path:ft(b.meta.image)}),C.jsxs("div",{children:[C.jsxs("div",{className:"lab-eyebrow",children:["Feature ",w.number]}),C.jsx("h3",{children:w.title}),b?C.jsx(Cn,{body:b.body}):C.jsx("p",{className:"lab-muted",children:"Added by an approved proposal."})]})]},w.number)}),!p.length&&C.jsx("p",{className:"lab-muted",children:"No numbered features in this room yet."})]})]}),C.jsxs("section",{className:"lab-section",children:[C.jsxs("div",{className:"lab-section-head",children:[C.jsx("h2",{children:"Details, studies and ideas"}),C.jsx("button",{className:"lab-link",onClick:()=>g(!0),children:"Add an idea"})]}),C.jsx("p",{className:"lab-muted",children:"Each one is placed in the house as a numbered detail. Anything that would change the house’s form is a proposal until you approve it."}),C.jsxs("div",{className:"lab-features",children:[u.map(w=>{const b=e.features.get(w.number);return C.jsxs("article",{className:"lab-feature detail",children:[b&&ft(b.meta.image)&&C.jsx(Gn,{path:ft(b.meta.image)}),C.jsxs("div",{children:[C.jsxs("div",{className:"lab-eyebrow",children:[Fv[w.kind??""]??"Detail"," ",w.number,b&&ft(b.meta.source)?` · ${ft(b.meta.source)}`:""]}),C.jsx("h3",{children:w.title}),b?C.jsx(Cn,{body:b.body.replace(/\n!\[\]\([^)]*\)\s*$/,"")}):null,b&&ft(b.meta.decision)&&C.jsx("p",{className:"lab-chip",children:ft(b.meta.decision)}),C.jsxs("p",{children:[C.jsx("button",{className:"lab-link",onClick:()=>mn("model",void 0,{mode:"walk",room:i}),children:"See it in 3D"})," · ",C.jsx("button",{className:"lab-link",onClick:async()=>{await t.proposeFromDetail(w.number),mn("proposals")},children:"Make it a proposal"})]})]})]},w.number)}),!u.length&&C.jsx("p",{className:"lab-muted",children:"None yet."})]})]}),v.length>0&&C.jsxs("section",{className:"lab-section",children:[C.jsx("h2",{children:"Approved changes still to model"}),v.map((w,b)=>C.jsxs("p",{className:"lab-note",children:["Feature ",w.feature,": ",w.text]},b))]}),D.length>0&&C.jsxs("section",{className:"lab-section",children:[C.jsx("h2",{children:"Proposals"}),D.map(w=>C.jsxs("a",{className:"lab-row",href:`#/proposals/${w.id}`,children:[C.jsx("span",{className:`lab-dot ${w.status}`}),w.id," ",w.title]},w.id))]}),m&&C.jsx(zv,{room:i,onClose:()=>g(!1)}),S.length>0&&C.jsxs("section",{className:"lab-section",children:[C.jsx("h2",{children:"In the plan"}),C.jsxs("table",{className:"lab-table",children:[C.jsx("thead",{children:C.jsxs("tr",{children:[C.jsx("th",{children:"Item"}),C.jsx("th",{children:"Kind"}),C.jsx("th",{children:"Size (m)"}),C.jsx("th",{children:"Material"})]})}),C.jsx("tbody",{children:S.map(w=>{var b;return C.jsxs("tr",{children:[C.jsx("td",{children:w.id}),C.jsx("td",{children:w.type.replace(/-/g," ")}),C.jsx("td",{children:w.size.map(y=>+y.toFixed(2)).join(" × ")}),C.jsx("td",{children:((b=n.materials[w.material])==null?void 0:b.name)??w.material})]},w.id)})})]})]})]})}const Fv={idea:"Idea",study:"Detail study",short:"Short",video:"From a video"};function zv({room:i,onClose:e}){const t=vi(),[n,s]=Pe.useState(""),[r,a]=Pe.useState(""),[o,l]=Pe.useState(null),[c,h]=Pe.useState(!1);return C.jsxs(Hc,{title:"Add an idea to this room",onClose:e,children:[C.jsxs("label",{className:"lab-field",children:["Title",C.jsx("input",{className:"lab-input",value:n,onChange:d=>s(d.target.value)})]}),C.jsxs("label",{className:"lab-field",children:["What is it?",C.jsx("textarea",{className:"lab-input",rows:6,value:r,onChange:d=>a(d.target.value)})]}),C.jsxs("label",{className:"lab-field",children:["A picture (optional)",C.jsx("input",{type:"file",accept:"image/*",onChange:d=>{var f;return l(((f=d.target.files)==null?void 0:f[0])??null)}})]}),C.jsx("div",{className:"lab-actions",children:C.jsx("button",{className:"lab-btn",disabled:!n.trim()||c,onClick:async()=>{h(!0);try{await t.addDetail(n.trim(),r,i,o??void 0),e()}catch(d){alert(d.message)}finally{h(!1)}},children:c?"Saving…":"Place it in the room"})})]})}function Bv({route:i,onPreview:e}){const t=Ln(),[n,s]=Pe.useState("proposed"),r=t.proposals,a=r.filter(c=>n==="all"||(n==="proposed"?c.status==="proposed":c.status!=="proposed")),o=i.id?r.find(c=>c.id===i.id):null,l=r.filter(c=>c.status==="proposed").length;return C.jsxs("div",{className:`lab-inbox ${o?"has-detail":""}`,children:[C.jsxs("div",{className:"lab-inbox-list",children:[C.jsxs("header",{className:"lab-page-head compact",children:[C.jsxs("div",{className:"lab-eyebrow",children:[l," waiting for you"]}),C.jsx("h1",{children:"Proposals"}),C.jsx("p",{className:"lab-muted",children:"The plan changes only when you approve a proposal. Each one says exactly what it would change."}),C.jsxs("div",{className:"lab-seg small",children:[C.jsx("button",{"aria-selected":n==="proposed",onClick:()=>s("proposed"),children:"Waiting"}),C.jsx("button",{"aria-selected":n==="decided",onClick:()=>s("decided"),children:"Decided"}),C.jsx("button",{"aria-selected":n==="all",onClick:()=>s("all"),children:"All"})]})]}),a.map(c=>C.jsxs("a",{href:`#/proposals/${encodeURIComponent(c.id)}`,className:`lab-inbox-row ${(o==null?void 0:o.id)===c.id?"on":""}`,children:[C.jsx("span",{className:`lab-dot ${c.status}`}),C.jsxs("span",{className:"lab-inbox-text",children:[C.jsx("b",{children:c.title}),C.jsxs("small",{children:[c.id," · ",c.source,c.ops.length?` · ${c.ops.length} change${c.ops.length===1?"":"s"}`:""]})]})]},c.id)),!a.length&&C.jsx("p",{className:"lab-muted pad",children:"Nothing here."})]}),C.jsx("div",{className:"lab-inbox-detail",children:o?C.jsx(Hv,{p:o,onPreview:e},o.id):C.jsx("div",{className:"lab-empty small",children:C.jsx("p",{children:"Choose a proposal to read it."})})})]})}function Hv({p:i,onPreview:e}){const t=Ln(),n=vi(),[s,r]=Pe.useState(""),[a,o]=Pe.useState(null),[l,c]=Pe.useState("");let h=i.diffError??"",d=null;if(!h&&i.status==="proposed")try{d=Ic(t.house,i.ops)}catch(u){h=u.message}const f=async u=>{o(u),c("");try{await n.decide(i,u,s),r("")}catch(v){c(v.message)}finally{o(null)}},p=i.rooms.map(u=>{var v;return((v=t.house.rooms.find(m=>m.id===u))==null?void 0:v.name)??u});return C.jsxs("article",{className:"lab-proposal",children:[C.jsx("a",{className:"lab-back mobile-only",href:"#/proposals",children:"← All proposals"}),C.jsxs("div",{className:"lab-eyebrow",children:[i.id," · ",vu[i.status],i.decided?` ${i.decided}`:"",i.created?` · proposed ${i.created}`:""]}),C.jsx("h1",{children:i.title}),p.length>0&&C.jsx("div",{className:"lab-chips",children:p.map((u,v)=>C.jsx("a",{className:"lab-chip",href:`#/rooms/${i.rooms[v]}`,children:u},u))}),i.images.length>0&&C.jsx("div",{className:"lab-strip",children:i.images.map(u=>C.jsx(Gn,{path:u},u))}),C.jsx("h3",{children:"Summary"}),C.jsx(Cn,{body:i.summary}),i.rationale&&C.jsxs(C.Fragment,{children:[C.jsx("h3",{children:"Why"}),C.jsx(Cn,{body:i.rationale})]}),C.jsx("h3",{children:"What changes in the plan"}),i.ops.length?C.jsx("ul",{className:"lab-diff",children:i.ops.map((u,v)=>C.jsxs("li",{className:`op-${u.op}`,children:[C.jsx("code",{children:u.op})," ",Qh(u)]},v))}):C.jsxs("p",{className:"lab-muted",children:["Nothing in the plan; approving records the decision",i.id.startsWith("A")?" and marks the assumption confirmed":"","."]}),h&&C.jsxs("p",{className:"lab-error",children:["This change no longer fits the plan: ",h]}),C.jsxs("details",{className:"lab-raw",children:[C.jsx("summary",{children:"Exact plan diff"}),C.jsx("pre",{children:JSON.stringify(i.ops,null,1)})]}),C.jsx("h3",{children:"Source"}),C.jsx(Cn,{body:i.sourceText||i.source}),i.status!=="proposed"&&i.decision&&C.jsxs(C.Fragment,{children:[C.jsx("h3",{children:"Decision"}),C.jsx(Cn,{body:i.decision})]}),i.status==="proposed"&&C.jsxs("div",{className:"lab-decide",children:[d&&i.ops.length>0&&C.jsx("button",{className:"lab-btn ghost",onClick:()=>e(i.id,d),children:"Preview in 3D"}),C.jsx("textarea",{className:"lab-input",rows:2,placeholder:"A note to keep with your decision (optional)",value:s,onChange:u=>r(u.target.value)}),C.jsxs("div",{className:"lab-actions",children:[C.jsx("button",{className:"lab-btn approve",disabled:!!a||!!h,onClick:()=>f("approved"),children:a==="approved"?"Approving…":"Approve"}),C.jsx("button",{className:"lab-btn decline",disabled:!!a,onClick:()=>f("declined"),children:a==="declined"?"Declining…":"Decline"})]}),l&&C.jsx("p",{className:"lab-error",children:l})]})]})}const Dc=i=>i.slice(i.lastIndexOf("/")+1).replace(/\.[^.]+$/,"");function Vv(){const i=Ln(),e=vi(),[t,n]=Pe.useState(null),[s,r]=Pe.useState(!1),a=new Map;for(const h of i.images){const d=h.path.split("/")[1]??"Images";a.has(d)||a.set(d,[]),a.get(d).push(h.path)}const o=["Plans","Uploads","Illustrations","Studies","References"],l=i.images.map(h=>h.path),c=t?l.indexOf(t):-1;return C.jsxs("div",{className:"lab-page",children:[C.jsxs("header",{className:"lab-page-head",children:[C.jsxs("div",{className:"lab-eyebrow",children:[i.images.length," images"]}),C.jsx("h1",{children:"Images"}),C.jsxs("label",{className:"lab-btn file",children:[s?"Adding…":"Add images",C.jsx("input",{type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:async h=>{const d=[...h.target.files??[]];if(d.length){r(!0);try{for(const f of d)await e.uploadImage(f);await e.sync()}catch(f){alert(f.message)}finally{r(!1)}}}})]})]}),[...a.entries()].sort((h,d)=>o.indexOf(h[0])-o.indexOf(d[0])).map(([h,d])=>C.jsxs("section",{className:"lab-section",children:[C.jsxs("h2",{children:[h," ",C.jsx("small",{className:"lab-muted",children:d.length})]}),C.jsx("div",{className:"lab-gallery",children:d.map(f=>C.jsxs("figure",{onClick:()=>n(f),children:[C.jsx(Gn,{path:f}),C.jsx("figcaption",{children:Dc(f)})]},f))})]},h)),t&&C.jsxs("div",{className:"lab-lightbox",onClick:()=>n(null),children:[C.jsx(Gn,{path:t}),C.jsxs("div",{className:"lab-lightbox-bar",onClick:h=>h.stopPropagation(),children:[C.jsx("button",{className:"lab-chip-btn",disabled:c<=0,onClick:()=>n(l[c-1]),children:"‹"}),C.jsx("span",{children:Dc(t)}),C.jsx("button",{className:"lab-chip-btn",disabled:c>=l.length-1,onClick:()=>n(l[c+1]),children:"›"}),C.jsx("button",{className:"lab-chip-btn",onClick:()=>n(null),children:"Close"})]})]})]})}function Wv(){var n;const i=Ln(),e=(((n=i.log)==null?void 0:n.body)??"").replace(/^# Design Log\s*/,""),t=i.proposals.filter(s=>s.status!=="proposed").length;return C.jsxs("div",{className:"lab-page narrow",children:[C.jsxs("header",{className:"lab-page-head",children:[C.jsxs("div",{className:"lab-eyebrow",children:[t," decisions so far"]}),C.jsx("h1",{children:"Design log"})]}),C.jsx("div",{className:"lab-log",children:C.jsx(Cn,{body:e||"Nothing has been recorded yet."})})]})}const Bh=[["model","Model"],["plan","Plan"],["rooms","Rooms"],["proposals","Proposals"],["images","Images"],["log","Design log"]];function Lc(){const i=location.hash.replace(/^#\/?/,""),[e,t]=i.split("?"),[n,...s]=e.split("/");return{tab:Bh.some(([r])=>r===n)?n:"model",id:s.length?decodeURIComponent(s.join("/")):void 0,params:new URLSearchParams(t??"")}}const mn=(i,e,t)=>{const n=t?"?"+new URLSearchParams(t).toString():"";location.hash=`#/${i}${e?"/"+encodeURIComponent(e):""}${n}`};function Gv(){const i=Pe.useMemo(()=>new du(gu()),[]);return C.jsx(Bc.Provider,{value:i,children:C.jsx(jv,{store:i})})}function jv({store:i}){const e=Ln(),[t,n]=Pe.useState(Lc()),[s,r]=Pe.useState({kind:"idle"}),[a,o]=Pe.useState(""),[l,c]=Pe.useState(Nc()||Xh()),[h,d]=Pe.useState(null);Pe.useEffect(()=>{const v=()=>n(Lc());return window.addEventListener("hashchange",v),()=>window.removeEventListener("hashchange",v)},[]),Pe.useEffect(()=>$h(c),[]);const f=Pe.useCallback(async()=>{r({kind:"syncing"});try{await i.sync(o),r({kind:"synced",at:new Date,devices:1})}catch(v){r({kind:"error",message:Yh(v)})}finally{o("")}},[i]);Pe.useEffect(()=>{i.loadCached().finally(()=>{l&&f()})},[i,l,f]);const p=(e==null?void 0:e.proposals.filter(v=>v.status==="proposed").length)??0,u=t.tab;return C.jsxs("div",{className:`lab-app tab-${u}`,children:[C.jsxs("header",{className:"lab-top",children:[C.jsxs("a",{className:"lab-brand",href:"#/model",children:[C.jsx(hl,{}),C.jsxs("span",{children:[C.jsx("b",{children:"Labyrinthos"}),C.jsx("i",{children:"a house as a map of the psyche"})]})]}),C.jsx("nav",{className:"lab-nav","aria-label":"Sections",children:Bh.map(([v,m])=>C.jsxs("a",{href:`#/${v}`,"aria-current":u===v?"page":void 0,children:[m,v==="proposals"&&p>0&&C.jsx("span",{className:"lab-badge",children:p})]},v))}),C.jsx("div",{className:"lab-sync",children:a?C.jsx("span",{className:"lab-muted",children:a}):C.jsx(Zh,{state:s,onSync:f})})]}),C.jsx("main",{className:"lab-main",children:e?C.jsxs(C.Fragment,{children:[u==="model"&&C.jsx(Pv,{route:t,preview:h,onEndPreview:()=>d(null)}),u==="plan"&&C.jsx(Lv,{route:t,preview:h}),u==="rooms"&&C.jsx(Ov,{route:t}),u==="proposals"&&C.jsx(Bv,{route:t,onPreview:(v,m)=>{d({id:v,house:m}),mn("model",void 0,{preview:v})}}),u==="images"&&C.jsx(Vv,{}),u==="log"&&C.jsx(Wv,{})]}):C.jsxs("div",{className:"lab-empty",children:[C.jsx(hl,{size:72}),C.jsx("h1",{children:"Labyrinthos"}),C.jsx("p",{children:"The plan, rooms, ideas and proposals for the house live in the Labyrinthos folder in Google Drive."}),s.kind==="error"&&C.jsx("p",{className:"lab-error",children:s.message}),!l&&C.jsx("p",{className:"lab-muted",children:"Connect Google Drive above to open it."}),l&&s.kind==="syncing"&&C.jsx("p",{className:"lab-muted",children:"Opening the folder…"})]})})]})}qh(document.getElementById("root")).render(C.jsx(Gv,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});export{an as B,je as C,Mt as D,Zv as I,dn as L,nt as M,Wn as N,ot as P,Yn as Q,_o as R,ch as S,k as V,Jv as a,mi as b,Zt as c,uo as d,wt as e,Ot as f,ku as g,Vs as h,zr as i,li as j,oi as k,gn as l,Oa as m,Kv as n};
