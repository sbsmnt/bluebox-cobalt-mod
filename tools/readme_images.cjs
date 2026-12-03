const fs=require('fs'),path=require('path'),vm=require('vm');
// Regenerates the README images in assets/readme/ from the patcher page's own
// v1.3 diagrams and device-screen previews: node tools/readme_images.cjs
const root=path.resolve(__dirname,'..'),out=path.join(root,'assets','readme');fs.mkdirSync(out,{recursive:true});
const html=fs.readFileSync(path.join(root,'patch_bluebox.html'),'utf8'),manifest=JSON.parse(fs.readFileSync(path.join(root,'patch_manifest.json')));
const ids=[...new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]))];
const elements=Object.fromEntries(ids.map(id=>[id,{id,files:[],checked:false,hidden:true,disabled:false,value:'',textContent:'',innerHTML:'',attrs:{},setAttribute(k,v){this.attrs[k]=v;},style:{props:{},setProperty(k,v){this.props[k]=v;}}}]));
for(const f of manifest.theme.fields)elements[f.key].value=elements[f.key+'Hex'].value=f.default;
elements.previewDepth.value='rgb888';
const ctx={document:{getElementById:id=>elements[id]},URL,Blob,atob};ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(html.match(/<script>([\s\S]*)<\/script>/)[1],ctx);
const run=s=>vm.runInContext(s,ctx);
// CSS
const vars=Object.fromEntries([...html.match(/:root\{([^}]*)\}/)[1].matchAll(/--([a-z0-9]+):([^;]+)/g)].map(m=>[m[1],m[2]]));
let css=html.split('\n').filter(l=>/^\.(gflow|gnode|gwire|grank|gnote)/.test(l)).join('\n');
css=css.replace(/var\(--([a-z0-9]+)\)/g,(_,k)=>vars[k]).replace(/@keyframes[^{]*\{[^}]*\{[^}]*\}\}/g,'').replace(/@media\([^)]*\)\{[^}]*\{[^}]*\}\}/g,'').replace(/animation:[^;}]+;?/g,'');
css=css.replace(/\.gflow\{[^}]*\}/,'.gflow{font:600 14px system-ui,-apple-system,"Segoe UI",sans-serif}');
function wrap(svg,name){const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);const W=+m[1],H=+m[2],p=16;
 const inner=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
 const s=`<svg xmlns="http://www.w3.org/2000/svg" class="gflow" width="${W+2*p}" height="${H+2*p}" viewBox="${-p} ${-p} ${W+2*p} ${H+2*p}"><style>${css}</style><rect x="${-p}" y="${-p}" width="${W+2*p}" height="${H+2*p}" rx="12" fill="${vars.bg}"/>${inner}</svg>`;
 fs.writeFileSync(path.join(out,name+'.svg'),s);}
const set=o=>run('Object.assign(FS,'+JSON.stringify(o)+')');
wrap(run('fchain(3)'),'chain');
set({spec:0,sm:0});wrap(run('specChain(SPEC[0][0],SPEC[0][4])'),'spectral-chain');
wrap(run('stasisPlot()'),'stasis');
set({spec:2,sh:0,sp:0});wrap(run('spiralPlot()'),'spiral');
set({type:4,grp:2,chord:0});wrap(run("insPlot('CHRD')"),'insert-chrd');
set({eng:1,src:0});wrap(run('synthFlow()'),'synth');
set({bands:0,p4:1,kill:[0,0,0,0]});wrap(run('djBands()'),'dj');
set({l:3,r:1,play:1,mono:0});wrap(run('clockTimeline()'),'clock');
// device screens in a theme
function screenRow(theme,views,b=10,g=24){const t=JSON.parse(fs.readFileSync(path.join(root,'themes',theme+'.json'))).colors;run('applyTheme('+JSON.stringify(t)+')');
 const sw=320,sh=240;let body='';views.forEach((v,i)=>{run('setView('+JSON.stringify(v)+')');const x=i*(sw+2*b+g);
  body+=`<rect x="${x}" y="0" width="${sw+2*b}" height="${sh+2*b}" rx="12" fill="#2a3440"/><svg x="${x+b}" y="${b}" width="${sw}" height="${sh}" viewBox="0 0 320 240" font-family="monospace" font-weight="700">${elements.blueboxScreen.innerHTML}</svg>`;});
 return {body,W:views.length*(sw+2*b)+(views.length-1)*g,H:sh+2*b};}
function screens(theme,views,name){const t=JSON.parse(fs.readFileSync(path.join(root,'themes',theme+'.json'))).colors;run('applyTheme('+JSON.stringify(t)+')');
 const sw=320,sh=240,g=24,b=10,n=views.length,W=n*(sw+2*b)+(n-1)*g;let body='';
 views.forEach((v,i)=>{run('setView('+JSON.stringify(v)+')');const x=i*(sw+2*b+g);
  body+=`<rect x="${x}" y="0" width="${sw+2*b}" height="${sh+2*b}" rx="12" fill="#2a3440"/><svg x="${x+b}" y="${b}" width="${sw}" height="${sh}" viewBox="0 0 320 240" font-family="monospace" font-weight="700">${elements.blueboxScreen.innerHTML}</svg>`;});
 fs.writeFileSync(path.join(out,name+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${sh+2*b}" viewBox="0 0 ${W} ${sh+2*b}">${body}</svg>`);}
screens('synthwave',['mixer','eq','mainmenu'],'screens-synthwave');
// hero banner. The wordmark is "cobalt" set in F500 Ang-ular (NR74W's remake
// of The Designers Republic's font), converted to outlines so no font is needed.
const WORDMARK='M0 0V-640H768V-512H128V-128H768V0ZM960 -128H1472V-512H960ZM832 0V-640H1600V0ZM1792 -128H2308L1814 -512H1792ZM1664 0V-800H1792V-689L2432 -192V0ZM2620 -128H3136V-512H3114ZM2496 0V-192L2908 -512H2496V-640H3264V0ZM3328 0V-800H3456V-128H3584V0ZM3648 0V-800H3776V-640H4416V-512H3776V-128H4416V0Z',WM_W=4416,WM_S=0.12;
{const r=screenRow('spectral',['mixer','track','fx1']),W=1200,sc=0.92,sw=r.W*sc,H=220+r.H*sc+48;
 const hero=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e141b"/><stop offset="1" stop-color="#1a1530"/></linearGradient>
<linearGradient id="word" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b93bb"/><stop offset="1" stop-color="#9455fa"/></linearGradient></defs>
<rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
<g transform="translate(${(W-WM_W*WM_S)/2},132) scale(${WM_S})"><path fill="url(#word)" d="${WORDMARK}"/></g>
<text x="${W/2}" y="176" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="22" fill="#9fb0c3">Firmware mod for the 1010music bluebox desktop · v1.3</text>
<g transform="translate(${(W-sw)/2},212) scale(${sc})">${r.body}</g></svg>`;
 fs.writeFileSync(path.join(out,'hero.svg'),hero);}
console.log('README images written to',out);
