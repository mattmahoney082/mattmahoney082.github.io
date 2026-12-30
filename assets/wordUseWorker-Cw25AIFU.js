var re=Object.defineProperty;var le=(m,p,y)=>p in m?re(m,p,{enumerable:!0,configurable:!0,writable:!0,value:y}):m[p]=y;var u=(m,p,y)=>le(m,typeof p!="symbol"?p+"":p,y);(function(){"use strict";function m(o){return o.normalize("NFC").toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').split(/\s+/).filter(Boolean).join(" ")}function p(o){return m(o).normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC")}function y(o){const e=o.replace(/^#+/,"");return m(e.replace(/[^\p{L}\p{N}]/gu," "))}const v=o=>m((o.split("/").pop()??o).replace(/\.md$/i,"")),k=o=>o.map(y).filter(Boolean).join("#"),g=class g{constructor(e){u(this,"to",new Map);for(const[s,n]of Object.entries(e)){if(typeof n!="string"||!n.trim())continue;const a=T(s.replace(/^\[\[|\]\]$/g,"")),t=v(a.target);if(!t)continue;let r=this.to.get(t);r||this.to.set(t,r=new Map),r.set(k(a.headings),T(n.replace(/^\[\[|\]\]$/g,"")))}}static read(e){if(!e)return g.none;try{return new g(JSON.parse(e).redirects??{})}catch{return g.none}}follow(e){const s=e.isEmbed||!e.target?void 0:this.to.get(v(e.target));if(!s)return e;let n;for(let a=0;!n&&a<e.headings.length;a++)n=s.get(k(e.headings.slice(a)));return n??(n=s.get("")),n?{target:n.target,headings:n.headings,alias:e.alias,isEmbed:!1,range:e.range}:e}};u(g,"none",new g({}));let S=g;function T(o,e=!1,s){let n=o,a;const t=n.indexOf("\\|")>=0?n.indexOf("\\|"):n.indexOf("|");t>=0&&(a=n.slice(t+(n[t]==="\\"?2:1)).trim(),n=n.slice(0,t));const r=n.split("#");return{target:r[0].trim(),headings:r.slice(1).map(i=>i.trim()).filter(Boolean),alias:a||void 0,isEmbed:e,range:s}}function F(o){let e=o.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g,"$1").replace(/\[\[([^\]]*)\]\]/g,"$1").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1");for(const s of["**","__","=="])e=e.split(s).join("");return e.replace(/\|/g," ").trim()}var E=`# id|parent|name|about
me||My life and family|Everything of mine, on the same line as everything else.
me.miles|me|Milestones|Firsts, moves, turns and endings.
me.fam|me|Family|The people I come from.
me.school|me|School and college|Classes, teachers and degrees.
me.work|me|Teaching and work|Jobs, classrooms and projects.
me.faith|me|Church and faith|Parishes, services and questions.
me.travel|me|Travels|Every place, on the days I was there.
me.visits|me|Museums and exhibitions visited|What was seen, gathered by the day and the building.
me.journal|me|Journals|What I wrote on the day.
me.writing|me|Essays and writing|Essays, episodes, manuscripts and applications.
me.art|me|Art I made|My own work, by when it was made.
me.canon|me|Books, films and shows finished|On the day I finished them.
me.things|me|Things I own|Books, films, records, games and art on my shelves, by when they were made.
sur||Surrealism|The movement, its people and what came of it.
sur.move|sur|The Surrealist movement|From the first manifesto to the last meetings.
sur.varo|sur|Remedios Varo|Her life, her work and her circle.
sur.dali|sur|Salvador Dalí|His life, his work and his showmanship.
sur.women|sur|Women Surrealists|Nobody's muse.
sur.mex|sur|The Mexico City circle|Exiles who made a second capital of Surrealism.
sur.after|sur|Surrealism's afterlives|Where it turned up once it was supposed to be over.
inw||Psychocentrism|Work that starts from the inner life, inside and outside the movements.
inw.root|inw|Romantic and Symbolist forerunners|The night side of the 19th century and before.
inw.art|inw|Psychocentric art|Pictures of the inside of a mind.
inw.anim|inw|Psychocentric animation|Drawings that dream.
inw.film|inw|Psychocentric film and TV|Screens turned inward.
inw.music|inw|Psychocentric music|Records that stay inside someone's head.
inw.books|inw|Psychocentric books|Stories where the mind is the place.
inw.out|inw|Outsider art|Made outside the schools, the market and sometimes the walls.
art||Art history|Every region, from the first marks on rock.
art.anc|art|Prehistoric and ancient|Up to about 500.
art.med|art|Medieval|From about 500 to 1400.
art.ren|art|Renaissance and Mannerism|From about 1400 to 1600.
art.bar|art|Baroque to Neoclassical|From about 1600 to 1800.
art.c19|art|The 19th century|From Romanticism to the first photographs and after.
art.mod|art|Modern art|From about 1900 to 1960.
art.con|art|Contemporary art|From about 1960 to now.
art.arch|art|Architecture|Buildings, gardens and cities.
art.photo|art|Photography|Pictures made with light.
art.mus|art|Museums and collecting|Who kept what, where, and who was let in.
art.form|art|Form and technique|Line, color, material and how a thing is made.
art.africa|art|Africa|Art from every part of the continent.
art.wasia|art|West Asia|From the first cities to now.
art.casia|art|Central Asia|Steppe, oasis and mountain.
art.sasia|art|South Asia|From the Indus to now.
art.easia|art|East Asia|China, Korea, Japan and their neighbors.
art.seasia|art|Southeast Asia|Mainland and islands.
art.oceania|art|Oceania|Australia, Aotearoa and the Pacific.
art.europe|art|Europe|From the ice age to now.
art.namerica|art|North America|First peoples, colonies and countries.
art.latam|art|Latin America and the Caribbean|From the first potters to now.
ani||Animation and puppetry|Things that move because someone moved them.
ani.dis|ani|Walt Disney and his studio|The man, the shorts, the features and the parks.
ani.fle|ani|Fleischer Studios|Ink, jazz and rotoscope in New York.
ani.war|ani|Warner Bros. cartoons|Looney Tunes and the people who drew them.
ani.hen|ani|Jim Henson and the Muppets|Felt, foam and a great deal of kindness.
ani.stop|ani|Stop motion|One small move at a time.
ani.tv|ani|Television animation|Saturday mornings and after dark.
ani.jap|ani|Japanese animation|From paper cutouts to the great studios.
ani.pix|ani|Computer animation|Drawn by number.
scr||Film and television|What was on the screen, large and small.
scr.film|scr|Film|Films and the people who made them.
scr.tv|scr|Television|Programs, broadcasts and series.
scr.adapt|scr|Adaptations and retellings|From book to film to stage and back.
scr.fairy|scr|Fairy tales and fantasy on screen|Once upon a time, projected.
stg||Theater and musicals|Told in a room with people in it.
stg.play|stg|Plays|Written to be spoken aloud.
stg.mus|stg|Musicals|Written to break into song.
mus||Music|Songs, scores and records.
mus.rock|mus|Rock and pop|Bands, singers and albums.
mus.class|mus|Classical and opera|Concert halls and opera houses.
mus.folk|mus|Folk, country and blues|Handed down, then recorded.
mus.jazz|mus|Jazz|Made up on the spot, and written down after.
gam||Games and play|What people do when nothing makes them.
gam.vid|gam|Video games|Arcades, consoles and computers.
gam.tab|gam|Board, card and pencil games|Played across a table.
gam.toy|gam|Toys and play|Things made for playing with, and playgrounds.
lit||Literature|Written to be read.
lit.novel|lit|Novels and stories|Long and short fiction.
lit.child|lit|Children's books|Read aloud, and under the covers.
lit.poem|lit|Poetry|Verse and song on the page.
lit.fairy|lit|Fairy tales|Told, collected and rewritten.
lit.comic|lit|Comics|Stories in panels.
lit.rhet|lit|Rhetoric and language|Persuading, naming and telling.
psy||Psychology and the mind|What people have believed about the mind, and done about it.
psy.unc|psy|The unconscious and depth psychology|Freud, Jung and what lies under.
psy.beh|psy|Behaviorism|The mind left out of the experiment.
psy.dev|psy|Development and childhood|How a person comes to be one.
psy.trauma|psy|Trauma and care|Harm to minds, and help.
psy.dec|psy|Judgment and decisions|How people weigh things up, and get them wrong.
nd||Neurodiversity and disability|Minds and bodies called other, and what they made and won.
nd.aut|nd|Autism|The word, the science and the people.
nd.rights|nd|Disability rights|Sit-ins, laws and the people behind them.
nd.inst|nd|Institutions and eugenics|What was done to people, and who stopped it.
nd.deaf|nd|Deaf history|Sign, the schools and the people who kept both.
nd.blind|nd|Blind history|Raised letters, guide dogs and work.
nd.arts|nd|Neurodivergent artists|Art from other kinds of mind.
phi||Philosophy|Arguments that are still going.
phi.aes|phi|Aesthetics|What makes a thing beautiful, and who gets to say.
phi.soc|phi|Society and sociology|How people live together, and what holds them apart.
rel||Religion and the church|What people have held holy.
rel.epis|rel|Anglican and Episcopal|From Canterbury to here.
rel.bible|rel|Bible and early church|The books, and the first people to gather round them.
rel.world|rel|World religions|Many ways of keeping faith.
myt||Myth, folklore and symbols|Old stories and shapes put to new work.
myt.lab|myt|The labyrinth|One path, many turns: from a scribe at Pylos to the floor of Chartres and a girl in a film.
myt.spiral|myt|The spiral|Shells, tombs, jetties and time that comes round again a little further on.
myt.mask|myt|Masks|Faces worn, danced, stolen and seen through.
myt.dream|myt|Dreams|Visions, sleepers and nights that would not stay quiet.
myt.grot|myt|The grotesque|What grows in the buried rooms, and returns whenever calm stops being believable.
myt.greek|myt|Greek and Roman myth|Gods, heroes and their afterlives.
myt.folk|myt|Folklore|Told by everybody and owned by nobody.
his||History and public memory|What happened, and how it is remembered.
his.black|his|Black history|From the Middle Passage to now.
his.women|his|Women's history|Votes, work and names put back.
his.queer|his|Queer history|Lives, laws and riots.
his.war|his|War and genocide|What was destroyed, and who remembers.
his.indig|his|Native and Indigenous history|Land, treaties and survival.
his.labor|his|Labor and civil rights|Strikes, marches and laws.
his.asian|his|Asian and Pacific American history|Gold mountains, exclusion and staying.
his.jewish|his|Jewish history|Arrivals, expulsions and keeping the days.
his.latino|his|Latino history|Borders that moved, and the people who did not.
his.irish|his|Irish history|Famine, crossings and home rule.
dal||Dallas and Texas|The city, and the state around it.
dal.deep|dal|Deep Ellum|Freedmen's town, blues street, punk street.
dal.schools|dal|Dallas schools|Who was taught, where, and with whom.
dal.build|dal|Dallas buildings|Put up, pulled down and saved.
dal.tex|dal|Texas|Beyond the city limits.
ore||Oregon and Salem|The Willamette Valley and the rest of the state.
edu||Education|How people have been taught.
edu.sped|edu|Special education|From asylum schools to the law that opened the door.
edu.early|edu|Early childhood|Kindergarten, blocks and play.
edu.read|edu|Reading and curriculum|What is taught, and how reading is learned.
edu.org|edu|Careers and organizations|How work is found, shared out and run.
sci||Science and technology|What was found out, and what was built.
sci.life|sci|Life and evolution|Living things, their history and their code.
sci.comp|sci|Computers and the internet|Machines that count, and then talk.
sci.space|sci|Space|The sky, and going there.
sty||Threads across time|Questions that cut across every other thread.
sty.copy|sty|Copying and revival|Copies, returns and second lives, and why a copy is not always the lesser thing.
sty.loot|sty|Taken and returned|What was carried off, and what has come home.
sty.women|sty|Women|Artists, writers, scholars and patrons.
`;const P=`me|My life and family
me.miles|Milestones
me.fam|Family
me.school|School and college
me.work|Teaching and work
me.faith|Church and faith
me.travel|Travels
me.visits|Museums and exhibitions visited
me.journal|Journals
me.writing|Essays and writing
me.art|Art I made
me.canon|Books, films and shows finished
me.things|Things I own
sur|Surrealism
sur.move|The Surrealist movement
sur.varo|Remedios Varo
sur.dali|Salvador Dalí
sur.women|Women Surrealists
sur.mex|The Mexico City circle
sur.after|Surrealism's afterlives
inw|Psychocentrism
inw.root|Romantic and Symbolist forerunners
inw.art|Psychocentric art
inw.anim|Psychocentric animation
inw.film|Psychocentric film and TV
inw.music|Psychocentric music
inw.books|Psychocentric books
inw.out|Outsider art
art|Art history
art.anc|Prehistoric and ancient
art.med|Medieval
art.ren|Renaissance and Mannerism
art.bar|Baroque to Neoclassical
art.c19|The 19th century
art.mod|Modern art
art.con|Contemporary art
art.form|Form and technique
art.arch|Architecture
art.photo|Photography
art.mus|Museums and collecting
art.africa|Africa
art.wasia|West Asia
art.casia|Central Asia
art.sasia|South Asia
art.easia|East Asia
art.seasia|Southeast Asia
art.oceania|Oceania
art.europe|Europe
art.namerica|North America
art.latam|Latin America and the Caribbean
ani|Animation and puppetry
ani.dis|Walt Disney and his studio
ani.fle|Fleischer Studios
ani.war|Warner Bros. cartoons
ani.hen|Jim Henson and the Muppets
ani.stop|Stop motion
ani.tv|Television animation
ani.jap|Japanese animation
ani.pix|Computer animation
scr|Film and television
scr.film|Film
scr.tv|Television
scr.adapt|Adaptations and retellings
scr.fairy|Fairy tales and fantasy on screen
stg|Theater and musicals
stg.play|Plays
stg.mus|Musicals
mus|Music
mus.rock|Rock and pop
mus.class|Classical and opera
mus.folk|Folk, country and blues
mus.jazz|Jazz
gam|Games and play
gam.vid|Video games
gam.tab|Board, card and pencil games
gam.toy|Toys and play
lit|Literature
lit.novel|Novels and stories
lit.child|Children's books
lit.poem|Poetry
lit.fairy|Fairy tales
lit.comic|Comics
lit.rhet|Rhetoric and language
psy|Psychology and the mind
psy.unc|The unconscious and depth psychology
psy.beh|Behaviorism
psy.dev|Development and childhood
psy.trauma|Trauma and care
psy.dec|Judgment and decisions
nd|Neurodiversity and disability
nd.aut|Autism
nd.rights|Disability rights
nd.inst|Institutions and eugenics
nd.arts|Neurodivergent artists
phi|Philosophy
phi.soc|Society and sociology
phi.aes|Aesthetics
rel|Religion and the church
rel.epis|Anglican and Episcopal
rel.bible|Bible and early church
rel.world|World religions
myt|Myth, folklore and symbols
myt.lab|The labyrinth
myt.spiral|The spiral
myt.mask|Masks
myt.dream|Dreams
myt.grot|The grotesque
myt.greek|Greek and Roman myth
myt.folk|Folklore
his|History and public memory
his.black|Black history
his.women|Women's history
his.queer|Queer history
his.war|War and genocide
his.indig|Native and Indigenous history
his.labor|Labor and civil rights
dal|Dallas and Texas
dal.deep|Deep Ellum
dal.schools|Dallas schools
dal.build|Dallas buildings
dal.tex|Texas
ore|Oregon and Salem
edu|Education
edu.sped|Special education
edu.early|Early childhood
edu.read|Reading and curriculum
edu.org|Careers and organizations
sci|Science and technology
sci.life|Life and evolution
sci.comp|Computers and the internet
sci.space|Space
sty|Threads across time
sty.copy|Copying and revival
sty.loot|Taken and returned
sty.women|Women`,D=Object.values(Object.assign({"../../timeline/threads.txt":E}))[0];function O(){const o=new Map(P.split(`
`).map(s=>s.split("|")));for(const s of(D??"").split(`
`)){const[n,,a]=s.split("|");n&&!n.startsWith("#")&&a&&o.set(n.trim(),a.trim())}const e=[...o].map(([s,n])=>s.includes(".")?{id:s,name:n,parent:s.split(".")[0]}:{id:s,name:n});return e.filter(s=>!s.parent).flatMap(s=>[s,...e.filter(n=>n.parent===s.id)])}const $=O();new Map($.map(o=>[o.id,o]));function R(o){return p(o).replace(/^[^\p{L}\p{N}]+/u,"").replace(/^(the|a|an) (?=\S)/,"")}const _=new Set(["mores","news","means","goods","arms","customs","manners","letters","minutes","others","always","perhaps"]);function B(o){const e=o.trim(),s=[e];return/[a-z]$/.test(e)?/[^aeiou]ies$/.test(e)&&e.length>5?s.push(e.slice(0,-3)+"y"):/(x|ch|sh|ss)es$/.test(e)?s.push(e.slice(0,-2)):/[^siu]s$/.test(e)&&e.length>4?_.has(e.toLowerCase())||s.push(e.slice(0,-1)):/[^aeiou]y$/.test(e)?s.push(e.slice(0,-1)+"ies"):/(x|ch|sh|s)$/.test(e)?s.push(e+"es"):s.push(e+"s"):/^[A-Z]{2,6}$/.test(e)&&s.push(e+"s"),s}new TextEncoder;const j=(o,e)=>e===2?o%4===0&&o%100!==0||o%400===0?29:28:[4,6,9,11].includes(e)?30:31;function M(o,e,s){return e>=1&&e<=12&&s>=1&&s<=j(o,e)?{year:o,month:e,day:s}:void 0}function A({year:o,month:e,day:s}){const n=e<=2?o-1:o,a=Math.floor(n/400),t=n-a*400,r=Math.floor((153*(e+(e>2?-3:9))+2)/5)+s-1;return a*146097+t*365+Math.floor(t/4)-Math.floor(t/100)+r-719468}function I(o){const e=/^([0-9]{4})-([0-9]{1,2})\.([0-9]{1,2})/.exec(o),s=e&&M(+e[1],+e[2],+e[3]);if(!e||!s)return;const n=o.slice(e[0].length),a=/^-([0-9]{4})-([0-9]{1,2})\.([0-9]{1,2})/.exec(n),t=a&&M(+a[1],+a[2],+a[3]);return a&&t&&A(s)<=A(t)?/^[0-9]/.test(n.slice(a[0].length))?void 0:[s,t]:/^[0-9]/.test(n)?void 0:[s,s]}const z=40,H=o=>`${String(o.year).padStart(4,"0")}-${String(o.month).padStart(2,"0")}-${String(o.day).padStart(2,"0")}`;function w(o){let e=o.toLowerCase();return/[^\x00-\x7f]/.test(e)&&(e=e.normalize("NFD").replace(new RegExp("\\p{M}+","gu"),"").replace(/[\u2018\u2019\u02bc]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2010\u2011]/g,"-").replace(/[\u00ad\u200b-\u200d\ufeff]/g,"").replace(/[^\x00-\x7f\p{L}\p{N}]/gu," ")),e.replace(/[\x00-\x20]+/g," ")}const x=/[\p{L}\p{N}_]/u;function J(o){const e=/^---\r?\n(?:[^]*?\n)??---(?:\r?\n|$)/.exec(o),s=e?o.slice(e[0].length):o,n=[];let a=!1,t=0,r=0,i={level:0};for(const l of s.matchAll(/^(?:```|(#{1,6}) (.*))/gm)){if(!l[1]){a=!a;continue}const d=l[2].trim();if(a||!d)continue;n.push({...i,text:s.slice(t,l.index)}),t=l.index;const h=l[1].length,c=/\d\.\d/.test(d)?I(F(d)):void 0,f=c?H(c[0]):i.day&&h>r?i.day:void 0;c&&(r=h),i={heading:d,level:h,day:f}}return n.push({...i,text:s.slice(t)}),n}class q{constructor(e){u(this,"byWord",new Map);e.forEach((s,n)=>{var i;const a=w(s).replace(/^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu,""),t=(i=/^[\p{L}\p{N}_]+/u.exec(a))==null?void 0:i[0];if(!t)return;const r=this.byWord.get(t);r?r.push({i:n,s:a}):this.byWord.set(t,[{i:n,s:a}])})}hits(e,s){const n=new Map;if(!this.byWord.size)return[];this.look(w(e),t=>{const r=n.get(t);r?r.count++:n.set(t,{term:t,count:1})});const a=new Set;for(const t of J(s))this.look(w(t.text),r=>{var l,d;let i=n.get(r);i?i.count++:n.set(r,i={term:r,count:1}),a.has(r)||(a.add(r),t.heading!==void 0&&(i.heading=t.heading)),t.day&&!((l=i.days)!=null&&l.includes(t.day))&&(((d=i.days)==null?void 0:d.length)??0)<z&&(i.days??(i.days=[])).push(t.day)});return[...n.values()].sort((t,r)=>t.term-r.term)}uses(e){const s=new Map;if(!this.byWord.size)return s;const n=w(e);let a=0;for(const t of n.matchAll(/[\p{L}\p{N}_]+/gu)){const r=t.index<a?void 0:this.byWord.get(t[0]);if(!r)continue;let i;for(const l of r){if(i&&l.s.length<=i.s.length||!n.startsWith(l.s,t.index))continue;const d=n.codePointAt(t.index+l.s.length);(d===void 0||!x.test(String.fromCodePoint(d)))&&(i=l)}i&&(s.set(i.i,(s.get(i.i)??0)+1),a=t.index+i.s.length)}return s}look(e,s){for(const n of e.matchAll(/[\p{L}\p{N}_]+/gu)){const a=this.byWord.get(n[0]);if(a)for(const t of a){if(!e.startsWith(t.s,n.index))continue;const r=e.codePointAt(n.index+t.s.length);(r===void 0||!x.test(String.fromCodePoint(r)))&&s(t.i)}}}}const V=/^[A-Z]{2,6}s?$/,L=/\[\[([^\]|]*)(?:\\?\|([^\]]*))?\]\]/g,K=/^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|spring|summer|autumn|fall|winter)s?\b/,G="(?:of|the|and|for|de|del|la|le|du|von|van|&)",W="\\p{Lu}[\\p{L}\\p{N}]*(?:['’.-][\\p{L}\\p{N}]+)*",Y=new RegExp(`(?<![\\p{L}\\p{N}'’])${W}(?:(?: ${G}){0,2} ${W}){1,4}`,"gu"),Q=new RegExp("(?<=[\\p{Ll},;] )\\p{Lu}\\p{Ll}{3,}(?:-\\p{L}+)?(?![\\p{L}\\p{N}'’]| \\p{Lu})","gu"),U=new RegExp("(?<![*_\\p{L}\\p{N}])(\\*\\*|\\*|__|_)(?=\\S)([^*_\\n]{3,48}?\\S)\\1(?![*_\\p{L}\\p{N}])","gu"),Z=new RegExp("(?<=^|[\\s(])#([\\p{L}][\\p{L}\\p{N}_/-]{2,})","gu"),N=new Set("a an the this that these those his her its my our your their i we you he she it they what when where which who why how if in on at to for from with by as but and or so not no yes all some many most more one two three each every both after before while since because though although then there here also just only even see chapter section part figure page pages".split(" "));function b(o){const e=R(o).replace(/[^\p{L}\p{N}]+/gu," ").trim();return e.length>4?e.replace(/([^aeiou])ies$/,"$1y").replace(/([^siu])s$/,"$1"):e}const X=o=>o.replace(/[\\]/g,"").replace(/['’]s$/u,"").replace(/[\s.,;:!?()"“”]+$/u,"").replace(/^["“”(\s]+/u,"").trim();class C{constructor(e){u(this,"scan");u(this,"owner",[]);u(this,"capitals");u(this,"byCapital",new Map);u(this,"byStem",new Map);this.words=e;const s=[],n=[];e.forEach((a,t)=>{this.byStem.has(a.stem)||this.byStem.set(a.stem,t);for(const r of a.forms)V.test(r)?(n.push(r),this.byCapital.has(r)||this.byCapital.set(r,t)):(s.push(r),this.owner.push(t))}),this.scan=new q(s),n.length&&(this.capitals=new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...new Set(n)].sort((a,t)=>t.length-a.length).join("|")})(?![\\p{L}\\p{N}])`,"gu"))}read(e){const s=new Map,n=(t,r=1)=>s.set(t,(s.get(t)??0)+r),a=e.text.includes("[[")?e.text.replace(L,(t,r,i)=>{var h;const l=(h=/^encyclopedia[/#](.+)$/i.exec(r.trim()))==null?void 0:h[1],d=l===void 0?void 0:this.byStem.get(m(l.replace(/\.md$/i,"")));return d!==void 0?(n(d)," "):r.startsWith("#")?" ":i??r.split("/").pop().replace(/^.*#/,"")}):e.text;for(const[t,r]of this.scan.uses(a))n(this.owner[t],r);if(this.capitals)for(const t of a.matchAll(this.capitals))n(this.byCapital.get(t[0]));return[...s].map(([t,r])=>[this.words[t].id,r])}}function ee(o){const{tags:e}=o,s=o.text.replace(L,(i,l,d)=>l.startsWith("#")?" ":d??l.split("/").pop().replace(/^.*#/,"")),n=new Set(s.match(new RegExp("(?<![\\p{L}\\p{N}#/])\\p{Ll}[\\p{L}'’-]*","gu"))),a=new Map,t=(i,l)=>{let d=X(i);if(l==="name")for(;N.has(d.split(" ")[0].toLowerCase())&&d.includes(" ");)d=d.slice(d.indexOf(" ")+1);if(d.length<4||d.length>48||!new RegExp("\\p{L}{3}","u").test(d)||K.test(d.toLowerCase())||N.has(d.toLowerCase())||/\d{4}|https?:|[[\]{}|=<>]/.test(d)||l==="set"&&d.split(" ").length>4||!d.includes(" ")&&l!=="set"&&n.has(d.toLowerCase())!==(l==="tag"))return;const h=b(d);if(h.length<4)return;let c=a.get(h);c||a.set(h,c={shown:new Map,count:0,how:new Set}),c.shown.set(d,(c.shown.get(d)??0)+1),c.count++,c.how.add(l)};for(const i of e)t(i.replace(/[-_/]/g," "),"tag");let r=!1;for(const i of s.split(`
`)){if(/^\s*(```|~~~)/.test(i)){r=!r;continue}if(r||i.length<4||i.length>6e3||/^\s*(#{1,6} |\||!\[|<|\[\^)/.test(i))continue;const l=i.replace(/https?:\/\/\S+|<[^>]+>|\[\^[^\]]+\]/g," ");for(const c of l.matchAll(U))t(c[2],"set");for(const c of l.matchAll(Z))t(c[1].replace(/[-_/]/g," "),"tag");const h=l.replace(/[*_=~`]+/g,"").replace(Y,c=>(t(c,"name"),`
`));for(const c of h.matchAll(Q))t(c[0],"name")}return[...a].map(([i,l])=>({key:i,shown:[...l.shown].sort((d,h)=>h[1]-d[1]||(d[0]<h[0]?-1:1))[0][0],count:l.count,how:[...l.how]}))}function te(o){const e=new Map;for(const[s,n]of o)for(const[a,t]of n.words){let r=e.get(a);r||e.set(a,r={count:0,notes:[]}),r.count+=t,r.notes.push([s,t])}for(const s of e.values())s.notes.sort((n,a)=>a[1]-n[1]||(n[0]<a[0]?-1:1));return e}const ne=3,se=5;function ae(o,e,s,n=400){const a=new Set;for(const l of e)for(const d of[l.title,...l.aliases])for(const h of B(d))a.add(b(h));for(const l of s)a.add(b(l));const t=new Map;for(const[l,d]of o)for(const h of d.marked){if(a.has(h.key))continue;let c=t.get(h.key);c||t.set(h.key,c={shown:new Map,count:0,notes:[],how:new Set}),c.shown.set(h.shown,(c.shown.get(h.shown)??0)+h.count),c.count+=h.count,c.notes.push([l,h.count]),h.how.forEach(f=>c.how.add(f))}const r=[];for(const[l,d]of t){if(d.notes.length<ne||d.count<se)continue;const h=[...d.shown].sort((c,f)=>f[1]-c[1]||(c[0]<f[0]?-1:1))[0][0];r.push({key:l,shown:h,count:d.count,notes:d.notes.sort((c,f)=>f[1]-c[1]).map(([c])=>c),how:["name","set","tag"].filter(c=>d.how.has(c))})}const i=l=>l.notes.length*3+Math.min(l.count,l.notes.length*4)+(l.how.length-1)*10;return r.sort((l,d)=>i(d)-i(l)||(l.key<d.key?-1:1)).slice(0,n)}class oe{constructor(){u(this,"notes",new Map);u(this,"found",new Map);u(this,"use",new C([]))}*read(e){for(const i of e.gone)this.notes.delete(i),this.found.delete(i);for(const i of e.notes)this.notes.set(i.id,i);e.words&&(this.use=new C(e.words));const s=new Set(e.notes.map(i=>i.id)),n=e.words?[...this.notes.values()]:e.notes,a=n.reduce((i,l)=>i+l.text.length,1);let t=0,r=0;for(const i of n){const l=s.has(i.id)?void 0:this.found.get(i.id);this.found.set(i.id,{words:this.use.read(i),marked:(l==null?void 0:l.marked)??ee(i)}),t+=i.text.length,t-r>4e5&&(r=t,yield t/a)}return{uses:[...te(this.found)],missing:ae(this.found,e.have,e.known)}}}const ie=new oe;self.onmessage=o=>{const{n:e,ask:s}=o.data;try{const n=ie.read(s);for(;;){const a=n.next();if(a.done){self.postMessage({n:e,reading:a.value});return}self.postMessage({n:e,share:a.value})}}catch(n){self.postMessage({n:e,error:n.message})}}})();
