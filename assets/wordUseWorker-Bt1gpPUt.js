var xe=Object.defineProperty;var Te=(y,p,w)=>p in y?xe(y,p,{enumerable:!0,configurable:!0,writable:!0,value:w}):y[p]=w;var u=(y,p,w)=>Te(y,typeof p!="symbol"?p+"":p,w);(function(){"use strict";var p={callouts:[{id:"note",title:"Note",aliases:[],icon:{set:"lucide",name:"pencil"},light:"#3936FB",dark:"#99AFFD",folds:!1,group:"Everyday"},{id:"info",title:"Info",aliases:["information"],icon:{set:"lucide",name:"info"},light:"#096385",dark:"#57BDED",folds:!1,group:"Everyday"},{id:"tip",title:"Tip",aliases:["hint"],icon:{set:"lucide",name:"lightbulb"},light:"#02685D",dark:"#23C4B1",folds:!1,group:"Everyday"},{id:"important",title:"Important",aliases:[],icon:{set:"lucide",name:"circle-exclamation-point"},light:"#B5051C",dark:"#FE928A",folds:!1,group:"Everyday",quiet:!0},{id:"todo",title:"To do",aliases:["to-do","task"],icon:{set:"lucide",name:"square-check"},light:"#195DA8",dark:"#7CB6FE",folds:!1,group:"Everyday"},{id:"done",title:"Done",aliases:["success","check","completed"],icon:{set:"lucide",name:"circle-check"},light:"#066A37",dark:"#6FC28A",folds:!1,group:"Everyday"},{id:"question",title:"Question",aliases:["help","faq"],icon:{set:"lucide",name:"circle-question-mark"},light:"#875005",dark:"#FA9704",folds:!0,group:"Everyday",quiet:!0},{id:"warning",title:"Warning",aliases:["caution","attention","failure","fail","missing","danger","error","bug"],icon:{set:"lucide",name:"triangle-exclamation-point"},light:"#875005",dark:"#FA9704",folds:!1,group:"Everyday"},{id:"quote",title:"Quote",aliases:["cite","quotation"],icon:{set:"lucide",name:"quote"},light:"#635D50",dark:"#B9B2A3",folds:!1,group:"Everyday",quiet:!0},{id:"example",title:"Example",aliases:[],icon:{set:"lucide",name:"list"},light:"#762DD4",dark:"#BEA4FE",folds:!0,group:"Everyday",quiet:!0},{id:"summary",title:"Summary",aliases:["abstract","tldr","overview"],icon:{set:"lucide",name:"clipboard-list"},light:"#02685D",dark:"#23C4B1",folds:!1,group:"Everyday"},{id:"thesis",title:"Thesis",aliases:["claim"],icon:{set:"lucide",name:"scroll-text"},light:"#3936FB",dark:"#99AFFD",folds:!1,group:"Scholarship"},{id:"argument",title:"Argument",aliases:["reason"],icon:{set:"lucide",name:"messages-square"},light:"#195DA8",dark:"#7CB6FE",folds:!1,group:"Scholarship"},{id:"counterargument",title:"Counterargument",aliases:["counter","objection","rebuttal"],icon:{set:"lucide",name:"scale"},light:"#B5051C",dark:"#FE928A",folds:!1,group:"Scholarship"},{id:"evidence",title:"Evidence",aliases:["proof"],icon:{set:"lucide",name:"search-check"},light:"#066A37",dark:"#6FC28A",folds:!1,group:"Scholarship"},{id:"source",title:"Source",aliases:["reference","citation"],icon:{set:"lucide",name:"library"},light:"#924718",dark:"#F19D70",folds:!1,group:"Scholarship"},{id:"definition",title:"Definition",aliases:["define"],icon:{set:"lucide",name:"book-a"},light:"#4E4BC4",dark:"#A4ADFE",folds:!1,group:"Scholarship"},{id:"term",title:"Term",aliases:["word","vocabulary"],icon:{set:"lucide",name:"whole-word"},light:"#983285",dark:"#F98CE0",folds:!1,group:"Scholarship"},{id:"method",title:"Method",aliases:["methodology","approach"],icon:{set:"lucide",name:"compass"},light:"#02685D",dark:"#23C4B1",folds:!1,group:"Scholarship"},{id:"connection",title:"Connection",aliases:["link","see-also"],icon:{set:"lucide",name:"waypoints"},light:"#AB0274",dark:"#FE8CC8",folds:!1,group:"Scholarship"},{id:"open-question",title:"Open question",aliases:["unresolved"],icon:{set:"lucide",name:"telescope"},light:"#875005",dark:"#FA9704",folds:!1,group:"Scholarship"},{id:"reading-note",title:"Reading note",aliases:["reading","annotation"],icon:{set:"lucide",name:"book-open-text"},light:"#785800",dark:"#D5AB56",folds:!1,group:"Scholarship"},{id:"translation",title:"Translation",aliases:[],icon:{set:"lucide",name:"languages"},light:"#096385",dark:"#57BDED",folds:!0,group:"Scholarship",quiet:!0},{id:"caption",title:"Caption",aliases:[],icon:{set:"lucide",name:"captions"},light:"#635D50",dark:"#B9B2A3",folds:!1,group:"Scholarship",quiet:!0,special:"caption"},{id:"bibliography",title:"Bibliography",aliases:["works-cited"],icon:{set:"lucide",name:"book-bookmark"},light:"#785800",dark:"#D5AB56",folds:!0,group:"Scholarship",quiet:!0,special:"bibliography"},{id:"artwork",title:"Artwork",aliases:["art","painting"],icon:{set:"lucide",name:"frame"},light:"#785800",dark:"#D5AB56",folds:!1,group:"Art and myth"},{id:"symbol",title:"Symbol",aliases:["symbolism"],icon:{set:"lucide",name:"shapes"},light:"#762DD4",dark:"#BEA4FE",folds:!1,group:"Art and myth"},{id:"myth",title:"Myth",aliases:["mythology","legend"],icon:{set:"lucide",name:"amphora"},light:"#924718",dark:"#F19D70",folds:!1,group:"Art and myth"},{id:"iconography",title:"Iconography",aliases:["icon"],icon:{set:"lucide",name:"eye"},light:"#983285",dark:"#F98CE0",folds:!1,group:"Art and myth"},{id:"museum-visit",title:"Museum visit",aliases:["museum","exhibition"],icon:{set:"lucide",name:"landmark"},light:"#195DA8",dark:"#7CB6FE",folds:!1,group:"Art and myth"},{id:"music",title:"Music",aliases:["song","album","listening"],icon:{set:"lucide",name:"eighth-notes"},light:"#AB0274",dark:"#FE8CC8",folds:!1,group:"Art and myth"},{id:"film",title:"Film",aliases:["movie","series"],icon:{set:"lucide",name:"clapperboard"},light:"#B5051C",dark:"#FE928A",folds:!1,group:"Art and myth"},{id:"memory",title:"Memory",aliases:["remember"],icon:{set:"lucide",name:"hourglass"},light:"#785800",dark:"#D5AB56",folds:!1,group:"Life"},{id:"dream",title:"Dream",aliases:[],icon:{set:"lucide",name:"moon-star"},light:"#4E4BC4",dark:"#A4ADFE",folds:!1,group:"Life"},{id:"gratitude",title:"Gratitude",aliases:["grateful","thanks"],icon:{set:"lucide",name:"hand-heart"},light:"#AB0274",dark:"#FE8CC8",folds:!1,group:"Life"},{id:"affirmation",title:"Affirmation",aliases:[],icon:{set:"lucide",name:"sun"},light:"#745906",dark:"#FBC304",folds:!1,group:"Life"},{id:"prayer",title:"Prayer",aliases:[],icon:{set:"lucide",name:"flame-kindling"},light:"#762DD4",dark:"#BEA4FE",folds:!1,group:"Life"},{id:"person",title:"Person",aliases:["people"],icon:{set:"lucide",name:"user-round"},light:"#02685D",dark:"#23C4B1",folds:!1,group:"Life"},{id:"place",title:"Place",aliases:["location"],icon:{set:"lucide",name:"map-pin"},light:"#066A37",dark:"#6FC28A",folds:!1,group:"Life"},{id:"date",title:"Date",aliases:["event","day"],icon:{set:"lucide",name:"calendar-days"},light:"#195DA8",dark:"#7CB6FE",folds:!1,group:"Life"},{id:"milestone",title:"Milestone",aliases:[],icon:{set:"lucide",name:"flag"},light:"#875005",dark:"#FA9704",folds:!1,group:"Life"},{id:"idea",title:"Idea",aliases:["ideas"],icon:{set:"lucide",name:"sparkles"},light:"#745906",dark:"#FBC304",folds:!1,group:"Making and teaching"},{id:"draft",title:"Draft",aliases:[],icon:{set:"lucide",name:"scissors"},light:"#635D50",dark:"#B9B2A3",folds:!0,group:"Making and teaching",quiet:!0},{id:"feedback",title:"Feedback",aliases:["comment"],icon:{set:"lucide",name:"message-square-text"},light:"#AB0274",dark:"#FE8CC8",folds:!0,group:"Making and teaching",quiet:!0},{id:"answer",title:"Answer",aliases:[],icon:{set:"lucide",name:"message-circle-check"},light:"#066A37",dark:"#6FC28A",folds:!0,group:"Making and teaching",quiet:!0},{id:"activity",title:"Activity",aliases:["exercise"],icon:{set:"lucide",name:"puzzle"},light:"#875005",dark:"#FA9704",folds:!1,group:"Making and teaching"},{id:"materials",title:"Materials",aliases:["supplies"],icon:{set:"lucide",name:"package-open"},light:"#924718",dark:"#F19D70",folds:!1,group:"Making and teaching"},{id:"lesson",title:"Lesson",aliases:["lesson-plan"],icon:{set:"lucide",name:"graduation-cap"},light:"#195DA8",dark:"#7CB6FE",folds:!1,group:"Making and teaching"},{id:"decision",title:"Decision",aliases:["decided"],icon:{set:"lucide",name:"signpost"},light:"#4E6504",dark:"#A0BD5E",folds:!1,group:"Making and teaching"},{id:"toc",title:"Toc",aliases:[],icon:{set:"lucide",name:"list-tree"},light:"#635D50",dark:"#B9B2A3",folds:!0,quiet:!0,special:"toc",offered:!1}]};const w="Mine",E=p.callouts.map(t=>({...t,group:t.group??""})),I=new Map(E.map(t=>[t.id,t])),f=t=>t.trim().toLowerCase().replace(/\s+/g,"-"),C=t=>{const e=t.trim().replace(/[-\s]+/g," ").toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)};function F(t){const e=t.indexOf("|");return e<0?{type:t.trim(),words:""}:{type:t.slice(0,e).replace(/\\$/,"").trim(),words:t.slice(e+1)}}class _{constructor(e=[]){u(this,"all");u(this,"byName",new Map);this.mine=e;const n=new Map(e.map(a=>[a.id,a])),s=E.map(a=>{const o=n.get(a.id);return o?{...o,group:a.group,quiet:a.quiet,special:a.special,offered:a.offered}:a}),r=e.filter(a=>!I.has(a.id)).map(a=>({...a,group:a.group||w}));this.all=[...s,...r];const i=(a,o)=>{const l=f(a);l&&!this.byName.has(l)&&this.byName.set(l,o)};for(const a of r)i(a.id,a);for(const a of s)i(a.id,a);for(const a of[...r,...s])for(const o of a.aliases)i(o,a)}find(e){return this.byName.get(f(e))}namesOf(e){return[...new Set([e.id,...e.aliases.map(f)])].filter(n=>this.byName.get(n)===e)}label(e,n=!1){const s=this.find(e);return s?f(e)===s.id?s.title:C(e):n?C(e):e.trim()}get offered(){return this.all.filter(e=>!e.hidden&&e.offered!==!1)}matching(e,n=60){const s=f(e);return this.offered.flatMap((i,a)=>{const o=[i.id,f(i.title),...i.aliases.map(f)],l=o.findIndex(c=>c.startsWith(s)),d=l<0?o.findIndex(c=>c.includes(s)):-1;return l<0&&d<0?[]:[{callout:i,as:l>1?o[l]:i.id,rank:(l<0?2e3:l>1?1e3:0)+a}]}).sort((i,a)=>i.rank-a.rank).slice(0,n).map(({callout:i,as:a})=>({callout:i,as:a}))}}let k=new _;const b=t=>t.replace(/[^\n]/g," ");function j(t){let e=t.replace(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g,b).replace(/<!--[\s\S]*?(?:-->|$)/g,b).replace(/%%[\s\S]*?(?:%%|$)/g,b);return e.includes("[[")&&(e=e.replace(/\[\[[^\n]*?\]\](?!\])/g,b).replace(/\[\[[^\n]*/g,b)),e.includes("$")&&(e=e.replace(/\$(?![\s$])(?:[^$\n]*[^\s$])?\$(?!\d)/g,b)),e}const z=(t,e)=>{let n=0;for(;e-n>0&&t[e-n-1]==="\\";)n++;return n%2===1};function M(t,e,n){if(!t.startsWith("[!",n)||z(t,n)||t[n-1]==="[")return;const s=t.indexOf("]",n+2);if(s<0)return;const r=t.slice(n+2,s);if(/[[\n\r]/.test(r)||r!==e.slice(n+2,s)||t[s+1]==="(")return;const{type:i,words:a}=F(r);return i?{to:s+1,type:i,words:a}:void 0}function H(t,e=0,n=t.length){if(t.indexOf("[!",e)<0)return[];const s=j(t),r=[];let i=s.indexOf("[!",e);for(;i>=0&&i<n;){const a=M(s,t,i);if(!a||a.to>n){i=s.indexOf("[!",i+2);continue}let o=a.to,l;if(s[o]==="{"){let d=0,c=o;for(;c<n&&s[c]!==`
`;c++)if(s[c]==="{")d++;else if(s[c]==="}"&&--d===0)break;if(d!==0||s[c]!=="}"){i=s.indexOf("[!",o);continue}l=[o+1,c],o=c+1}r.push({from:i,to:o,type:a.type,words:a.words,...l?{text:l}:{}}),i=s.indexOf("[!",o)}return r}function x(t){if(!t.startsWith("[!"))return;const e=M(t,t,0);return e&&{type:e.type,words:e.words,to:e.to+(/[ \t]/.test(t[e.to]??"")?1:0)}}function J(t){const e=/^( *)\[!([^\][\n]+)\]([-+]?)(\s*)/.exec(t);if(!e)return;const{type:n,words:s}=F(e[2]);if(!(!n||t[e[1].length+e[2].length+3]==="("))return{type:n,words:s,fold:e[3]||void 0,title:t.slice(e[0].length).trim(),close:e[1].length+e[2].length+3,to:e[0].length}}const V={special:void 0,quiet:!1};function G(t,e,n){if(e)return e;const s=k.find(t)??V;return n||!s.quiet&&!s.special?k.label(t,!0):void 0}function K(t){if(!t.includes("[!"))return t;const e=t.replace(/^#+[ \t]+/,""),n=x(e);return U(n?e.slice(n.to).trim()||k.label(n.type):e)}function U(t,e=n=>n){if(!t.includes("[!"))return t;const s=t.split(`
`).map(a=>{var h,m;if(!a.includes("[!"))return a;const o=(h=/^\s*(?:>\s?)+/.exec(a))==null?void 0:h[0],l=o!==void 0?J(a.slice(o.length)):void 0;if(l)return o+(G(l.type,l.title||void 0,!!l.fold)??"");const d=(m=/^#{1,6}[ \t]+/.exec(a))==null?void 0:m[0],c=d!==void 0?x(a.slice(d.length)):void 0;return c?d+(a.slice(d.length+c.to).trim()||k.label(c.type)):a}).join(`
`);let r="",i=0;for(const a of H(s))r+=s.slice(i,a.from)+e(a.text?s.slice(...a.text):k.label(a.type)),i=a.to;return r+s.slice(i)}function v(t){return t.normalize("NFC").toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').split(/\s+/).filter(Boolean).join(" ")}function Q(t){return v(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC")}function Y(t){const e=t.replace(/^#+/,"");return v(e.replace(/[^\p{L}\p{N}]/gu," "))}Object.values({websites:["website","tool"],guides:["guide","program"],documents:["handout","template","document"]}).flat();const T=t=>v((t.split("/").pop()??t).replace(/\.md$/i,"")),D=t=>t.map(Y).filter(Boolean).join("#"),g=class g{constructor(e){u(this,"to",new Map);for(const[n,s]of Object.entries(e)){if(typeof s!="string"||!s.trim())continue;const r=B(n.replace(/^\[\[|\]\]$/g,"")),i=T(r.target);if(!i)continue;let a=this.to.get(i);a||this.to.set(i,a=new Map),a.set(D(r.headings),B(s.replace(/^\[\[|\]\]$/g,"")))}}static read(e){if(!e)return g.none;try{return new g(JSON.parse(e).redirects??{})}catch{return g.none}}follow(e){const n=e.isEmbed||!e.target?void 0:this.to.get(T(e.target));if(!n)return e;let s;for(let r=0;!s&&r<e.headings.length;r++)s=n.get(D(e.headings.slice(r)));return s??(s=n.get("")),s?{target:s.target,headings:s.headings,alias:e.alias,isEmbed:!1,range:e.range}:e}};u(g,"none",new g({}));let L=g;function B(t,e=!1,n){let s=t,r;const i=s.indexOf("\\|")>=0?s.indexOf("\\|"):s.indexOf("|");i>=0&&(r=s.slice(i+(s[i]==="\\"?2:1)).trim(),s=s.slice(0,i));const a=s.split("#");return{target:a[0].trim(),headings:a.slice(1).map(o=>o.trim()).filter(Boolean),alias:r||void 0,isEmbed:e,range:n}}function Z(t){let e=K(t).replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g,"$1").replace(/\[\[([^\]]*)\]\]/g,"$1").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1");for(const n of["**","__","=="])e=e.split(n).join("");return e.replace(/\|/g," ").trim()}var X=`# id|parent|name|about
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
`;const ee=`me|My life and family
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
sty.women|Women`,te=Object.values(Object.assign({"../../timeline/threads.txt":X}))[0];function se(){const t=new Map(ee.split(`
`).map(n=>n.split("|")));for(const n of(te??"").split(`
`)){const[s,,r]=n.split("|");s&&!s.startsWith("#")&&r&&t.set(s.trim(),r.trim())}const e=[...t].map(([n,s])=>n.includes(".")?{id:n,name:s,parent:n.split(".")[0]}:{id:n,name:s});return e.filter(n=>!n.parent).flatMap(n=>[n,...e.filter(s=>s.parent===n.id)])}const ae=se();new Map(ae.map(t=>[t.id,t]));function ne(t){return Q(t).replace(/^[^\p{L}\p{N}]+/u,"").replace(/^(the|a|an) (?=\S)/,"")}const ie=new Set(["mores","news","means","goods","arms","customs","manners","letters","minutes","others","always","perhaps"]);function oe(t){const e=t.trim(),n=[e];return/[a-z]$/.test(e)?/[^aeiou]ies$/.test(e)&&e.length>5?n.push(e.slice(0,-3)+"y"):/(x|ch|sh|ss)es$/.test(e)?n.push(e.slice(0,-2)):/[^siu]s$/.test(e)&&e.length>4?ie.has(e.toLowerCase())||n.push(e.slice(0,-1)):/[^aeiou]y$/.test(e)?n.push(e.slice(0,-1)+"ies"):/(x|ch|sh|s)$/.test(e)?n.push(e+"es"):n.push(e+"s"):/^[A-Z]{2,6}$/.test(e)&&n.push(e+"s"),n}new TextEncoder;const re=(t,e)=>e===2?t%4===0&&t%100!==0||t%400===0?29:28:[4,6,9,11].includes(e)?30:31;function W(t,e,n){return e>=1&&e<=12&&n>=1&&n<=re(t,e)?{year:t,month:e,day:n}:void 0}function N({year:t,month:e,day:n}){const s=e<=2?t-1:t,r=Math.floor(s/400),i=s-r*400,a=Math.floor((153*(e+(e>2?-3:9))+2)/5)+n-1;return r*146097+i*365+Math.floor(i/4)-Math.floor(i/100)+a-719468}function le(t){const e=/^([0-9]{4})-([0-9]{1,2})\.([0-9]{1,2})/.exec(t),n=e&&W(+e[1],+e[2],+e[3]);if(!e||!n)return;const s=t.slice(e[0].length),r=/^-([0-9]{4})-([0-9]{1,2})\.([0-9]{1,2})/.exec(s),i=r&&W(+r[1],+r[2],+r[3]);return r&&i&&N(n)<=N(i)?/^[0-9]/.test(s.slice(r[0].length))?void 0:[n,i]:/^[0-9]/.test(s)?void 0:[n,n]}const de=40,ce=t=>`${String(t.year).padStart(4,"0")}-${String(t.month).padStart(2,"0")}-${String(t.day).padStart(2,"0")}`;function A(t){let e=(t.includes("[!")?t.replace(/\[![^\][\n]+\](?!\()/g," "):t).toLowerCase();return/[^\x00-\x7f]/.test(e)&&(e=e.normalize("NFD").replace(new RegExp("\\p{M}+","gu"),"").replace(/[\u2018\u2019\u02bc]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2010\u2011]/g,"-").replace(/[\u00ad\u200b-\u200d\ufeff]/g,"").replace(/[^\x00-\x7f\p{L}\p{N}]/gu," ")),e.replace(/[\x00-\x20]+/g," ")}const P=/[\p{L}\p{N}_]/u;function he(t){const e=/^---\r?\n(?:[^]*?\n)??---(?:\r?\n|$)/.exec(t),n=e?t.slice(e[0].length):t,s=[];let r=!1,i=0,a=0,o={level:0};for(const l of n.matchAll(/^(?:```|(#{1,6}) (.*))/gm)){if(!l[1]){r=!r;continue}const d=l[2].trim();if(r||!d)continue;s.push({...o,text:n.slice(i,l.index)}),i=l.index;const c=l[1].length,h=/\d\.\d/.test(d)?le(Z(d)):void 0,m=h?ce(h[0]):o.day&&c>a?o.day:void 0;h&&(a=c),o={heading:d,level:c,day:m}}return s.push({...o,text:n.slice(i)}),s}class ue{constructor(e){u(this,"byWord",new Map);e.forEach((n,s)=>{var o;const r=A(n).replace(/^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu,""),i=(o=/^[\p{L}\p{N}_]+/u.exec(r))==null?void 0:o[0];if(!i)return;const a=this.byWord.get(i);a?a.push({i:s,s:r}):this.byWord.set(i,[{i:s,s:r}])})}hits(e,n){const s=new Map;if(!this.byWord.size)return[];this.look(A(e),i=>{const a=s.get(i);a?a.count++:s.set(i,{term:i,count:1})});const r=new Set;for(const i of he(n))this.look(A(i.text),a=>{var l,d;let o=s.get(a);o?o.count++:s.set(a,o={term:a,count:1}),r.has(a)||(r.add(a),i.heading!==void 0&&(o.heading=i.heading)),i.day&&!((l=o.days)!=null&&l.includes(i.day))&&(((d=o.days)==null?void 0:d.length)??0)<de&&(o.days??(o.days=[])).push(i.day)});return[...s.values()].sort((i,a)=>i.term-a.term)}uses(e){const n=new Map;if(!this.byWord.size)return n;const s=A(e);let r=0;for(const i of s.matchAll(/[\p{L}\p{N}_]+/gu)){const a=i.index<r?void 0:this.byWord.get(i[0]);if(!a)continue;let o;for(const l of a){if(o&&l.s.length<=o.s.length||!s.startsWith(l.s,i.index))continue;const d=s.codePointAt(i.index+l.s.length);(d===void 0||!P.test(String.fromCodePoint(d)))&&(o=l)}o&&(n.set(o.i,(n.get(o.i)??0)+1),r=i.index+o.s.length)}return n}look(e,n){for(const s of e.matchAll(/[\p{L}\p{N}_]+/gu)){const r=this.byWord.get(s[0]);if(r)for(const i of r){if(!e.startsWith(i.s,s.index))continue;const a=e.codePointAt(s.index+i.s.length);(a===void 0||!P.test(String.fromCodePoint(a)))&&n(i.i)}}}}const me=/^[A-Z]{2,6}s?$/,O=/\[\[([^\]|]*)(?:\\?\|([^\]]*))?\]\]/g,pe=/^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|spring|summer|autumn|fall|winter)s?\b/,fe="(?:of|the|and|for|de|del|la|le|du|von|van|&)",$="\\p{Lu}[\\p{L}\\p{N}]*(?:['’.-][\\p{L}\\p{N}]+)*",ge=new RegExp(`(?<![\\p{L}\\p{N}'’])${$}(?:(?: ${fe}){0,2} ${$}){1,4}`,"gu"),ye=new RegExp("(?<=[\\p{Ll},;] )\\p{Lu}\\p{Ll}{3,}(?:-\\p{L}+)?(?![\\p{L}\\p{N}'’]| \\p{Lu})","gu"),we=new RegExp("(?<![*_\\p{L}\\p{N}])(\\*\\*|\\*|__|_)(?=\\S)([^*_\\n]{3,48}?\\S)\\1(?![*_\\p{L}\\p{N}])","gu"),be=new RegExp("(?<=^|[\\s(])#([\\p{L}][\\p{L}\\p{N}_/-]{2,})","gu"),q=new Set("a an the this that these those his her its my our your their i we you he she it they what when where which who why how if in on at to for from with by as but and or so not no yes all some many most more one two three each every both after before while since because though although then there here also just only even see chapter section part figure page pages".split(" "));function S(t){const e=ne(t).replace(/[^\p{L}\p{N}]+/gu," ").trim();return e.length>4?e.replace(/([^aeiou])ies$/,"$1y").replace(/([^siu])s$/,"$1"):e}const ke=t=>t.replace(/[\\]/g,"").replace(/['’]s$/u,"").replace(/[\s.,;:!?()"“”]+$/u,"").replace(/^["“”(\s]+/u,"").trim();class R{constructor(e){u(this,"scan");u(this,"owner",[]);u(this,"capitals");u(this,"byCapital",new Map);u(this,"byStem",new Map);this.words=e;const n=[],s=[];e.forEach((r,i)=>{this.byStem.has(r.stem)||this.byStem.set(r.stem,i);for(const a of r.forms)me.test(a)?(s.push(a),this.byCapital.has(a)||this.byCapital.set(a,i)):(n.push(a),this.owner.push(i))}),this.scan=new ue(n),s.length&&(this.capitals=new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...new Set(s)].sort((r,i)=>i.length-r.length).join("|")})(?![\\p{L}\\p{N}])`,"gu"))}read(e){const n=new Map,s=(i,a=1)=>n.set(i,(n.get(i)??0)+a),r=e.text.includes("[[")?e.text.replace(O,(i,a,o)=>{var c;const l=(c=/^encyclopedia[/#](.+)$/i.exec(a.trim()))==null?void 0:c[1],d=l===void 0?void 0:this.byStem.get(v(l.replace(/\.md$/i,"")));return d!==void 0?(s(d)," "):a.startsWith("#")?" ":o??a.split("/").pop().replace(/^.*#/,"")}):e.text;for(const[i,a]of this.scan.uses(r))s(this.owner[i],a);if(this.capitals)for(const i of r.matchAll(this.capitals))s(this.byCapital.get(i[0]));return[...n].map(([i,a])=>[this.words[i].id,a])}}function ve(t){const{tags:e}=t,n=t.text.replace(O,(o,l,d)=>l.startsWith("#")?" ":d??l.split("/").pop().replace(/^.*#/,"")),s=new Set(n.match(new RegExp("(?<![\\p{L}\\p{N}#/])\\p{Ll}[\\p{L}'’-]*","gu"))),r=new Map,i=(o,l)=>{let d=ke(o);if(l==="name")for(;q.has(d.split(" ")[0].toLowerCase())&&d.includes(" ");)d=d.slice(d.indexOf(" ")+1);if(d.length<4||d.length>48||!new RegExp("\\p{L}{3}","u").test(d)||pe.test(d.toLowerCase())||q.has(d.toLowerCase())||/\d{4}|https?:|[[\]{}|=<>]/.test(d)||l==="set"&&d.split(" ").length>4||!d.includes(" ")&&l!=="set"&&s.has(d.toLowerCase())!==(l==="tag"))return;const c=S(d);if(c.length<4)return;let h=r.get(c);h||r.set(c,h={shown:new Map,count:0,how:new Set}),h.shown.set(d,(h.shown.get(d)??0)+1),h.count++,h.how.add(l)};for(const o of e)i(o.replace(/[-_/]/g," "),"tag");let a=!1;for(const o of n.split(`
`)){if(/^\s*(```|~~~)/.test(o)){a=!a;continue}if(a||o.length<4||o.length>6e3||/^\s*(#{1,6} |\||!\[|<|\[\^)/.test(o))continue;const l=o.replace(/https?:\/\/\S+|<[^>]+>|\[\^[^\]]+\]/g," ");for(const h of l.matchAll(we))i(h[2],"set");for(const h of l.matchAll(be))i(h[1].replace(/[-_/]/g," "),"tag");const c=l.replace(/[*_=~`]+/g,"").replace(ge,h=>(i(h,"name"),`
`));for(const h of c.matchAll(ye))i(h[0],"name")}return[...r].map(([o,l])=>({key:o,shown:[...l.shown].sort((d,c)=>c[1]-d[1]||(d[0]<c[0]?-1:1))[0][0],count:l.count,how:[...l.how]}))}function Ae(t){const e=new Map;for(const[n,s]of t)for(const[r,i]of s.words){let a=e.get(r);a||e.set(r,a={count:0,notes:[]}),a.count+=i,a.notes.push([n,i])}for(const n of e.values())n.notes.sort((s,r)=>r[1]-s[1]||(s[0]<r[0]?-1:1));return e}const Se=3,Ee=5;function Ce(t,e,n,s=400){const r=new Set;for(const l of e)for(const d of[l.title,...l.aliases])for(const c of oe(d))r.add(S(c));for(const l of n)r.add(S(l));const i=new Map;for(const[l,d]of t)for(const c of d.marked){if(r.has(c.key))continue;let h=i.get(c.key);h||i.set(c.key,h={shown:new Map,count:0,notes:[],how:new Set}),h.shown.set(c.shown,(h.shown.get(c.shown)??0)+c.count),h.count+=c.count,h.notes.push([l,c.count]),c.how.forEach(m=>h.how.add(m))}const a=[];for(const[l,d]of i){if(d.notes.length<Se||d.count<Ee)continue;const c=[...d.shown].sort((h,m)=>m[1]-h[1]||(h[0]<m[0]?-1:1))[0][0];a.push({key:l,shown:c,count:d.count,notes:d.notes.sort((h,m)=>m[1]-h[1]).map(([h])=>h),how:["name","set","tag"].filter(h=>d.how.has(h))})}const o=l=>l.notes.length*3+Math.min(l.count,l.notes.length*4)+(l.how.length-1)*10;return a.sort((l,d)=>o(d)-o(l)||(l.key<d.key?-1:1)).slice(0,s)}class Fe{constructor(){u(this,"notes",new Map);u(this,"found",new Map);u(this,"use",new R([]))}*read(e){for(const o of e.gone)this.notes.delete(o),this.found.delete(o);for(const o of e.notes)this.notes.set(o.id,o);e.words&&(this.use=new R(e.words));const n=new Set(e.notes.map(o=>o.id)),s=e.words?[...this.notes.values()]:e.notes,r=s.reduce((o,l)=>o+l.text.length,1);let i=0,a=0;for(const o of s){const l=n.has(o.id)?void 0:this.found.get(o.id);this.found.set(o.id,{words:this.use.read(o),marked:(l==null?void 0:l.marked)??ve(o)}),i+=o.text.length,i-a>4e5&&(a=i,yield i/r)}return{uses:[...Ae(this.found)],missing:Ce(this.found,e.have,e.known)}}}const Me=new Fe;self.onmessage=t=>{const{n:e,ask:n}=t.data;try{const s=Me.read(n);for(;;){const r=s.next();if(r.done){self.postMessage({n:e,reading:r.value});return}self.postMessage({n:e,share:r.value})}}catch(s){self.postMessage({n:e,error:s.message})}}})();
