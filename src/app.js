const A=DATA.areas,T=B.filter(b=>b.scope),J=B.filter(b=>b.shared).length;
const byField=id=>A.find(a=>a.id===id), fieldIndex=id=>A.findIndex(a=>a.id===id);
const palette=['#414bdf','#7150df','#933dd7','#b531ad','#be2d76','#c23956','#d44328','#bb581a','#977015','#747d0a','#44821c','#22823b','#07835e','#058278','#007f8e','#117ca3','#106dc1','#2754c4','#5140ce','#8539bf','#b33183','#ce4338'];
const tint=a=>`--accent:${palette[fieldIndex(a.id)]};--fc:var(--accent);--bg:var(--paper)`;
const ic=(d,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const arrow=ic('M4 12h16m-6-6 6 6-6 6'),ext=ic('M5 19 19 5M6 5h13v13',16),back=ic('M20 12H4m6-6-6 6 6 6'),right=ic('m9 6 6 6-6 6'),left=ic('m15 6-6 6 6 6'),plus=ic('M5 12h14M12 5v14'),glass=ic('M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0m-2 5 6 6',19),branch=ic('M3 3h6v6H3zM15 15h6v6h-6zM6 9v6q0 3 3 3h6M15 3h6v6h-6zM9 6h6',15);
const logo=`<a class="logo" href="#/" aria-label="Experts’ First Exam home"><svg width="35" height="32" viewBox="0 0 35 32" aria-hidden="true"><path fill="var(--blue)" d="M7 2h27l-6 7H1zm0 10h23l-6 7H1zm0 10h27l-6 7H1z"/></svg>EFE</a>`;
const nav=[['domains','Domains'],['taxonomy','Taxonomies'],['how','How it works'],['leaderboard','Leaderboard']];
const root=document.querySelector('#root'),$=x=>document.querySelector(x),$$=x=>[...document.querySelectorAll(x)];
const relatedTaxonomy={tender:'arch',cost:'arch'};
const relatedDomains=b=>B.filter(x=>relatedTaxonomy[x.slug]===b.slug);
const dlink=b=>'#/d/'+b.slug, tlink=b=>'#/taxonomy/'+b.slug;
const kind=b=>b.shared?'<span class="joint">Joint</span>':'Core';
const btn=(url,label,cls='',icon=arrow)=>`<a class="btn ${cls}" href="${url}" ${url.startsWith('https:')?'target="_blank" rel="noopener"':''}>${label}${icon}</a>`;
const mono=v=>`<div class="kicker">${v}</div>`;
function frame(content,active){
 return `<header><div class="wrap bar">${logo}<nav id="nav">${nav.map(([url,l])=>`<a href="#/${url}" ${url===active?'aria-current="page"':''}>${l}</a>`).join('')}</nav>
 <div class="actions"><button class="icon theme" data-do="theme" aria-label="Toggle dark mode">${ic('M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',19)}${ic('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1')}</button>${btn('#/contribute','Contribute','ink',ext)}<button class="icon menu" data-do="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">${ic('M3 6h18M3 12h18M3 18h18',22)}</button></div></div></header>
 <main class="wrap" id="content" tabindex="-1">${content}</main>
 <footer><div class="wrap"><div>${logo}<p>Experts’ First Exam</p></div><div><b>Contact</b>${[CONFIG.orgEmail,CONFIG.contactEmail].map(e=>`<a href="mailto:${e}">${e}</a>`).join('')}</div><div><b>Resources</b>${[['Paper',CONFIG.paperUrl],['GitHub',CONFIG.githubUrl]].map(([l,u])=>u?`<a href="${esc(u)}">${l}</a>`:`<span>${l} · Coming soon</span>`).join('')}</div><div><b>Get involved</b><a href="#/contribute">Contribute ${ext}</a><a href="#/how">Scoring guide</a></div></div></footer>`
}
let field=0;
function fieldControl(){
 const a=A[field];
 return `<button data-do="prev" aria-label="Previous field" class="icon">${left}</button><a href="#/domains/${a.id}" aria-live="polite"><i style="background:${palette[field]}"></i>${esc(a.name)} ${ext}</a><button data-do="next" aria-label="Next field" class="icon">${right}</button>`
}
function home(){
 return `<section class="hero"><div class="copy">${mono('AI agent benchmark')}<h1>Experts’<br>First Exam<span>.</span></h1>
 <p>Can AI agents do the work of human experts? We test them on real tasks, from chip design to medical imaging.</p>
 <div class="buttons">${btn('#/domains','Explore domains','primary')}${btn('#/how','How it works','secondary','')}</div></div>
 <div class="figure"><div class="plot"><canvas aria-hidden="true"></canvas><div id="nodes"></div><div id="peek" hidden></div></div>
 <div class="control">${fieldControl()}</div></div></section>
 <section class="stats" aria-label="Benchmark overview">${[[B.length,'Domains'],[NA,'Fields'],[B.length-J,'Core domains'],[J,'Joint domains']].map(([v,l])=>`<div><strong>${v}</strong>${l}</div>`).join('')}</section>
 <section class="section"><div class="row"><h2>Explore by field</h2><a class="link" href="#/domains">All domains ${arrow}</a></div>
 <div class="fields">${A.map((a,i)=>`<a href="#/domains/${a.id}" style="${tint(a)}" class="field"><div class="art">${art(a.id)}</div><span class="number">${pad(i+1)}</span>${ext}<h3>${esc(a.name)}</h3><small>${inArea(a.id).length} domain${inArea(a.id).length===1?'':'s'}</small></a>`).join('')}</div></section>
 <section class="section split"><div>${mono('Evaluation')}<h2>How a task is scored</h2><p>Experts check whether the agent finished the job and use a weighted rubric to give credit for each step.</p>${btn('#/how','See the method','secondary')}</div>
 <div>${mono('Leaderboard')}<h2>First results in ${CONFIG.releaseTarget}</h2><p>We plan to release scores for ${DATA.stats.modelsTarget} models and agents across all ${NA} fields.</p>${btn('#/leaderboard','View release plan','secondary')}</div></section>`
}
// A family of tilted elliptical sections wrapped around a three-dimensional loop.
// Each perimeter dot is a link to one domain, grouped by its field.
function draw(){
 const canvas=$('canvas');if(!canvas)return;
 const ctx=canvas.getContext('2d'),size=1100,pi=Math.PI,turn=pi*2;
 canvas.width=canvas.height=size;
 ctx.translate(size/2,size/2);ctx.scale(size/480,size/480);
 const dark=document.documentElement.dataset.theme==='dark';
 const rgb=[[51,74,239],[40,155,248],[20,197,202],[55,180,128],[226,194,53],[255,126,43],[249,64,76],[212,61,168],[138,63,236],[78,53,232]];
 function color(t){
  const q=((t/turn+1.56)%1)*rgb.length,k=Math.floor(q),v=q-k;
  return 'rgb('+rgb[k].map((c,i)=>Math.round(c*(1-v)+rgb[(k+1)%rgb.length][i]*v)).join(',')+')';
 }
 // Project the contours and shade the layer behind each stroke.
 const sections=[];
 for(let i=0;i<320;i++){
  const u=i*turn/320,twist=u*1.5+.37+field*Math.PI/NA,theta=u-.20;
  const path=new Path2D();
  for(let j=0;j<=96;j++){
   const a=turn*j/96,x=76*Math.cos(a),z=40*Math.sin(a);
   const r=132+x*Math.cos(twist)-z*Math.sin(twist)+10*Math.sin(3*u);
   const h=x*Math.sin(twist)+z*Math.cos(twist)+49*Math.cos(3*u+.45);
   const X=r*Math.cos(theta),Y=r*Math.sin(theta)*.8+h*.6;
   const xr=X*.93+Y*.37,yr=-X*.37+Y*.93;
   path.lineTo(xr,yr);
  }
  path.closePath();sections.push([path,u,Math.sin(theta)+.44*Math.cos(3*u+.45)]);
 }
 sections.sort((a,b)=>a[2]-b[2]);
 for(const [p,u] of sections){
  ctx.globalAlpha=dark ? .055 : .075;ctx.fillStyle=dark?'#11131c':'#fff';ctx.fill(p);
  ctx.globalAlpha=dark ? .91 : .93;ctx.strokeStyle=color(u);ctx.lineWidth=1.05;ctx.stroke(p);
 }
}
function paintNodes(){
 const nodes=$('#nodes');if(!nodes)return;
 let n=0;
 nodes.innerHTML=A.map((a,i)=>inArea(a.id).map(b=>{
  const a1=(n++ +.8*i)/(B.length+.8*A.length)*Math.PI*2;
  return `<a href="${dlink(b)}" aria-label="${esc(b.name)}" data-node="${b.slug}" tabindex="${i===field?0:-1}" class="node ${i===field?'hot':''}" style="left:${50+48*Math.sin(a1)}%;top:${50-48*Math.cos(a1)}%;--dot:${palette[i]}"></a>`
 }).join('')).join('');
}
function setField(delta){
 field=(field+delta+NA)%NA;
 draw();const anchor=$('.control a'),tmp=document.createElement('div');tmp.innerHTML=fieldControl();anchor.replaceWith(tmp.querySelector('a'));
 $$('.node').forEach(el=>{el.tabIndex=el.classList.toggle('hot',BY[el.dataset.node].area===A[field].id)?0:-1});
}
function bindPlot(){
 if(!$('.plot'))return;
 draw();paintNodes();
 const plot=$('.plot'),tip=$('#peek');
 let start=null,moved=false;
 plot.onpointerdown=e=>{start=e.clientX;moved=false};
 plot.onpointermove=e=>{if(start!==null&&Math.abs(e.clientX-start)>40){moved=true;setField(e.clientX>start?-1:1);start=e.clientX;tip.hidden=true}};
 plot.onpointerleave=plot.onpointerup=plot.onpointercancel=()=>{start=null};
 plot.onclick=e=>{if(moved){e.preventDefault();moved=false}};
 for(const el of $$('.node')){
  const b=BY[el.dataset.node];el.onmouseenter=el.onfocus=()=>{tip.innerHTML=`<b>${esc(b.name)}</b>${esc(b.example)}`;tip.hidden=false};
  el.onmouseleave=el.onblur=()=>tip.hidden=true;
  el.ondragstart=()=>false;
 }
}
const search=(placeholder,val='')=>`<label class="search">${glass}<input type="search" aria-label="${placeholder}" placeholder="${placeholder}" value="${esc(val)}" autocomplete="off"></label>`;
const navBack=(url,l)=>`<a href="${url}" class="back">${back}${l}</a>`;
const taxonomyNote=`<div class="taxonomy-note" role="note">${ic('M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18M12 11v5m0-9v.5',17)}<span><strong>Up to 30%</strong> of each domain’s taxonomy is shown.</span></div>`;
const intro=(l,title,body,note='')=>`<div class="intro">${mono(l)}<h1>${title}</h1><p>${body}</p>${note}</div>`;
const listingState={};
let filters,onlyTax;
const norm=x=>x.toLowerCase().trim().replace(/\s+/g,' ');
const matches=(text,q)=>norm(text).includes(norm(q));
// Keep the previous directory term searchable after the imaging split.
const imagingAlias=b=>['MED','MIF'].includes(b.code)?'Medical Imaging':'';
function directory(t,id){
 onlyTax=t;
 filters=listingState[location.hash]??={query:'',area:byField(id)?id:'',type:'All'};
 const f=filters;
 return intro('Benchmark directory',t?'Taxonomies':'Domains',t?`Browse by field or search for a domain or topic.`:`Explore ${B.length} domains across ${NA} fields. The EFE team builds core domains and works with partners on joint domains.`,t?taxonomyNote:'')+
 `<div class="filters">${search(t?'Search domains or topics':'Search domains, fields or tasks',f.query)}
 <select aria-label="Field" class="fsel"><option value="">All fields</option>${A.filter(a=>!t||T.some(b=>b.area===a.id)).map(a=>`<option value="${a.id}" ${a.id===f.area?'selected':''}>${esc(a.name)}</option>`).join('')}</select>
 ${t?'':`<div class="toggle">${['All','Core','Joint'].map(k=>`<button data-do="kind" aria-pressed="${k===f.type}">${k}</button>`).join('')}</div>`}</div>
 <div id="gridwrap" aria-live="polite">${grid()}</div>`
}
function grid(){
 const t=onlyTax,all=t?T:B,f=filters;
 const visible=all.filter(b=>(!f.area||b.area===f.area)&&(t||f.type==='All'||f.type===(b.shared?'Joint':'Core'))&&matches([b.name,b.code,imagingAlias(b),byField(b.area).name,...(t?relatedDomains(b).flatMap(x=>[x.name,x.code]):[]),t?b.scope:b.example,...(t?b.taxonomy.flatMap(g=>[g.direction,...g.categories]):[])].join(' '),f.query));
 return `<div class="result">${t?`${visible.length} ${visible.length===1?'taxonomy':'taxonomies'}`:`${visible.length} of ${all.length} domains`} ${f.area||f.type!=='All'||f.query?'<button data-do="reset" class="link">Clear filters</button>':''}</div>`+
 (visible.length?A.map(a=>{
 const bs=visible.filter(b=>b.area===a.id);
 return bs.length?`<section class="group" style="${tint(a)}"><h2><i></i>${esc(a.name)} <small>${bs.length}</small></h2><div class="cards">${bs.map(b=>`<article><a class="bcard" href="${t?tlink(b):dlink(b)}"><div><span class="code">${b.code}</span>${!t&&b.shared?kind(b):''}${ext}</div><h3 class="nm">${esc(b.name)}</h3><p>${esc(t?b.scope:b.example)}</p></a>
 ${!t&&b.scope?`<a class="meta" aria-label="${esc(b.name)} taxonomy" href="${tlink(b)}">${branch} Taxonomy ${right}</a>`:''}</article>`).join('')}</div></section>`:''
 }).join(''):'<div class="empty">No matches. Try another term or clear the filters.</div>')
}
function redraw(){
 const top=$('.filters').getBoundingClientRect().top;if(top<=$('header').offsetHeight)window.scrollTo(0,$('.intro').offsetHeight);
 $('#gridwrap').innerHTML=grid();
 $$('.toggle button').forEach(e=>e.setAttribute('aria-pressed',String(e.textContent===filters.type)));
}
function paging(b,all,link){
 const i=all.indexOf(b),n=all.length;
 const item=d=>all[(i+d+n)%n];
 return `<div class="paging"><a href="${link(item(-1))}">${back}${esc(item(-1).name)}</a><a href="${link(item(1))}">${esc(item(1).name)}${arrow}</a></div>`
}
function heading(b,t){
 const a=byField(b.area);
 return `<div class="intro domain" style="${tint(a)}"><div class="art">${art(b.area)}</div>
 ${navBack(t?'#/taxonomy':'#/domains',t?'All taxonomies':'All domains')}
 <div class="ident"><span class="code">${b.code}</span><a href="#/domains/${a.id}">${esc(a.name)}</a>${t?'':kind(b)}</div>
 <h1>${esc(b.name)}</h1>${t||b.description||b.taxonomy.length?`<p>${esc(t?b.scope:b.description||b.scope)}</p>`:''}${t?taxonomyNote:''}</div>`
}
function detail(b){
 const has=!!b.scope,related=BY[relatedTaxonomy[b.slug]];
 return heading(b,false)+`<div class="duo"><section class="sample">${mono('Illustrative task')}<h2>${esc(b.example)}</h2><a href="#/how" class="link">How scoring works ${arrow}</a></section>
 <section class="sample">${mono('Taxonomy')}${has||related?taxonomyNote:''}
 ${has?`<h2>${b.taxonomy.length?'Topics':'Domain scope'}</h2><p>${b.taxonomy.length?b.taxonomy.slice(0,3).map(g=>esc(g.direction)).join(' · '):esc(b.scope)}</p>${btn(tlink(b),'View taxonomy','primary')}`
 :related?`<h2>Construction workflows</h2><p>Cost estimates form part of a contractor’s bid. The construction taxonomy groups the work by deliverable.</p>${btn(tlink(related),'View related taxonomy','primary')}`
 :`<h2>In development</h2><p>We’re looking for experts to help define the scope of this domain.</p>${btn('#/contribute','Get involved','secondary')}`}</section></div>
 <div class="notice"><div><b>Paper</b><span>In preparation</span></div><div><b>Team and contributors</b><span>To be announced</span></div>${btn('#/contribute','Propose a task','ink',ext)}</div>`+paging(b,B,dlink)
}
let currentTax;
function taxonomy(b){
 const others=relatedDomains(b);
 const links=others.length?`<div class="buttons related">${others.map(x=>btn(dlink(x),esc(x.name),'secondary',arrow)).join('')}</div>`:'';
 if(!b.taxonomy.length)return heading(b,true)+`<section class="sample">${mono('Illustrative task')}<h2>${esc(b.example)}</h2>${btn(dlink(b),'Domain overview','secondary')}</section>`+paging(b,T,tlink);
 currentTax=b;
 return heading(b,true)+links+`<div class="row taxhead"><h2>Taxonomy</h2><a class="link" href="${dlink(b)}">Domain overview ${arrow}</a></div>
 <div class="filters taxfilter">${search('Search topics')}<button data-do="expand" class="btn secondary">Expand all</button><button data-do="print" class="icon" aria-label="Print taxonomy" title="Print taxonomy">${ic('M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zm11-3h1')}</button></div>
 <div id="branches">${branches(b,'')}</div>`+paging(b,T,tlink)
}
function branches(b,q){
 return b.taxonomy.map(({direction,categories},i)=>{
 const cs=matches(direction,q)?categories:categories.filter(c=>matches(c,q));
 if(!cs.length)return '';
 return `<details ${i===0||q?'open':''}><summary><span class="number">${pad(i+1)}</span><h3>${esc(direction)}</h3>${plus}</summary>
 <ul>${cs.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></details>`
 }).join('')||'<div class="empty">No matching topics.</div>'
}
const checklist=()=>`<section class="section"><h2>What makes a good task</h2><ul class="rules">${DATA.rules.map(x=>`<li>${ic('m5 12 5 5 9-10')}${esc(x)}</li>`).join('')}</ul></section>`;
const box=(title,body,l='')=>`<section class="sample">${l?mono(l):''}<h2>${title}</h2><p>${body}</p></section>`;
function how(){
 return intro('How it works','Scoring expert work','Agents receive the files, tools and context an expert would use. Experts define the stages of the task and check the result at each stage.')+
 `<div class="duo">${box('Pass rate','The percentage of tasks the agent completes successfully. Each task gets a pass or a fail.','01 / Completion')}${box('Rubric score','A score from 0 to 100 based on at least 30 weighted criteria. Each criterion gives credit for part of the work.','02 / Quality')}</div>
 <section class="section"><h2>Comparable results</h2><p>Every score includes public and private tasks. Public tasks show how the evaluation works. Keeping other tasks private reduces the chance of training on them. Each result identifies the benchmark version.</p></section>`+checklist()+btn('#/contribute','Propose a task','primary')
}
function release(){
 return intro('Leaderboard','First results planned for '+CONFIG.releaseTarget,`The first release will compare ${DATA.stats.modelsTarget} models and agents across ${A.length} fields.`)+`<div class="duo">${box('Pass rate','How often each agent completes the entire task.','01 / Completion')}${box('Rubric score','How much of the work each agent gets right, including partial progress.','02 / Quality')}</div><div class="buttons">${btn('#/how','How scoring works','primary')}${btn('#/domains','Explore domains','secondary','')}</div>`
}
function contribute(){
 return intro('Contribute','Help build EFE','Share a task from your profession or partner with the EFE team to develop a domain.')+
 `<div class="duo"><section class="sample">${mono('About 5 minutes')}<h2>Propose a task</h2><p>Describe work that today’s AI struggles with. Leave out confidential information about clients, employers and patients.</p>${btn(esc(CONFIG.googleFormUrl),'Open proposal form','primary',ext)}</section>
 <section class="sample">${mono('Experts and teams')}<h2>Lead a domain</h2><p>Tell us about your field and the work you do. You can also email a task proposal if you can’t use Google Forms.</p>${btn(mailto('EFE domain partnership'),'Email us','secondary',ext)}</section></div>
 <section class="section"><h2>What happens next</h2><p>We review each proposal and reply by email. If it fits, we’ll work with you on the inputs, steps and scoring rubric. With your permission, we’ll credit you on the site and in the papers.</p></section>`+checklist()
}
function render(){
 currentTax=null;
 let [,route,slug,extra]=location.hash.split('/');
 let page,title,active=route;
 if(route==='benchmarks')active=route='domains';
 if(route==='results')active=route='leaderboard';
 let b=Object.hasOwn(BY,slug)?BY[slug]:null;
 if(!route)page=home();
 else if((route==='domains'||route==='taxonomy')&&(!slug||route==='domains'&&byField(slug))){
  page=directory(route==='taxonomy',slug);title=route==='domains'?'Domains':'Taxonomies'
 }else if((route==='d'||route==='b')&&b){page=detail(b);title=b.name;active='domains'}
 else if(route==='taxonomy'&&b&&relatedTaxonomy[b.slug]){
  const owner=BY[relatedTaxonomy[b.slug]];
  page=taxonomy(owner);title=owner.name+' taxonomy'
 }else if(route==='taxonomy'&&b?.scope){page=taxonomy(b);title=b.name+' taxonomy'}
 else if(route==='how'){page=how();title='How it works'}
 else if(route==='leaderboard'){page=release();title='Leaderboard'}
 else if(route==='contribute'){page=contribute();title='Contribute'}
 if(!page||extra){page=intro('404','Page not found','This page is unavailable.')+btn('#/domains','All domains','primary');title='Page not found'}
 document.title=(title?title+' · ':'')+'Experts’ First Exam';
 root.innerHTML=frame(page,active);
 bindPlot();updateExpand();
}
function updateExpand(){
 const el=$('[data-do="expand"]');if(!el)return;
 const ds=$$('details');el.disabled=!ds.length;el.textContent=ds.length&&ds.every(d=>d.open)?'Collapse all':'Expand all';
}
document.addEventListener('toggle',updateExpand,true);
document.addEventListener('input',e=>{
 if(e.target.type!=='search')return;
 if(currentTax){$('#branches').innerHTML=branches(currentTax,e.target.value);updateExpand()}
 else{filters.query=e.target.value;redraw()}
});
document.addEventListener('change',e=>{if(e.target.matches('.fsel')){filters.area=e.target.value;redraw()}});
const theme=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('efe-theme',t)}catch{}draw()};
function menu(open){$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
function clearFilters(){filters.query='';filters.type='All';filters.area='';$('.fsel').value='';$('input').value='';redraw()}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]'),a=e.target.closest('a');
 if(el?.dataset.do!=='menu')menu(false);
 if(a&&a.classList.contains('skip')){e.preventDefault();$('#content').focus();return}
 if(a?.hash?.startsWith('#/')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();history.replaceState({y:scrollY},'');
  delete listingState[a.hash];history.pushState({},'',a.hash);render();scrollTo(0,0);$('#content').focus({preventScroll:true});return
 }
 switch(el?.dataset.do){
  case 'menu':menu(!$('nav').classList.contains('open'));break;
  case 'theme':theme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;
  case 'kind':filters.type=el.textContent;redraw();break;
  case 'reset':clearFilters();break;
  case 'prev':setField(-1);break;
  case 'next':setField(1);break;
  case 'print':window.print();break;
  case 'expand':{const show=el.textContent==='Expand all';$$('details').forEach(d=>d.open=show);updateExpand();break}
 }
});
let printHTML;
window.addEventListener('beforeprint',()=>{if(currentTax){printHTML=$('#branches').innerHTML;$('#branches').innerHTML=branches(currentTax,'');$$('details').forEach(d=>d.open=true)}});
window.addEventListener('afterprint',()=>{if(currentTax&&printHTML)$('#branches').innerHTML=printHTML});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>{render();scrollTo(0,history.state?.y||0)});
try{document.documentElement.dataset.theme=localStorage.getItem('efe-theme')||'light'}catch{}
render();
