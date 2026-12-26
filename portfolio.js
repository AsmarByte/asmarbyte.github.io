const $=(s,base=document)=>base.querySelector(s), $$=(s,base=document)=>Array.from(base.querySelectorAll(s));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const git='https://github.com/AsmarByte/';
const out=(url,label,cls='pill small hollow')=>'<a href="'+url+'" class="'+cls+'" target="_blank" rel="noopener">'+label+'</a>';
const skills=[
 ['Security operations','I correlate logs, investigate unusual activity and document the evidence behind a response decision.',['IBM QRadar','Wazuh','ELK Stack','TheHive','Cortex','MISP']],
 ['Network defense','I separate services into network zones and check that their access policies match the design.',['Wireshark','FortiGate','VLANs','OSPF','VMware ESXi','Windows Server']],
 ['AI & software security','I design permission checks for AI agents and build tools that make repeat investigations easier.',['NeMo Guardrails','RBAC','Python','Rust','Docker','Linux']],
 ['Forensics & research','I trace evidence through an investigation and simulate how network defenses perform under changing traffic.',['MITRE ATT&CK','VirusTotal','PCAP analysis','SUMO','ns-3','TraCI']]
];
$('#skill-list').innerHTML=skills.map(([title,body,tools],i)=>'<div class="skill"><button aria-expanded="'+(i===0)+'" aria-controls="panel-'+i+'">'+title+'</button><div id="panel-'+i+'" '+(i?'hidden':'')+'><p>'+body+'</p><div class="tags">'+tools.map(t=>'<span>'+t+'</span>').join('')+'</div></div></div>').join('');
let selection=0;
$$('.skill button').forEach((btn,i)=>btn.onclick=()=>{
  selection=i;const open=btn.getAttribute('aria-expanded')==='true';
  $$('.skill button').forEach((other,j)=>{other.setAttribute('aria-expanded',i===j&&!open);other.nextElementSibling.hidden=i!==j||open});
  drawCloud(performance.now())
});
const projects=[
 {title:'SOC lab',type:'Security operations',bg:'#20173e',dark:true,repo:'corelia-blue-team-internship',
  brief:'I connected monitoring, threat intelligence and case management so an analyst can follow an alert from the first event to a documented decision.',
  tech:'Wazuh, ELK Stack, TheHive, Cortex, MISP',
  focus:'How does an analyst decide which alerts deserve a case?',
  story:'I built a lab that collects and correlates events in Wazuh and the ELK Stack. I connected TheHive and Cortex to support investigations, with MISP supplying threat intelligence. The public case studies also cover the VMware infrastructure I worked on at CORELIA.',
  takeaway:'A security alert needs context. The useful handoff is a record of what happened, which evidence supports it and what an analyst should check next.',
  demo:'Illustrative incident',question:'An unusual sign-in',choices:['Detect','Investigate','Document']},
 {title:'AI Security Gateway',type:'Innovera Company',bg:'#e2dbfb',dark:false,
  brief:'I designed a gateway that checks which actions an AI assistant can perform in a learning platform, based on the person making the request.',
  tech:'NVIDIA NeMo Guardrails, role-based access control',
  focus:'Can a teaching assistant use the right tools without exposing other students’ data?',
  story:'I designed the gateway to check permissions before an agent acts, then inspect its response before returning it. I integrated NVIDIA NeMo Guardrails to apply policy to agent behavior. The role examples on this page use fictional records.',
  takeaway:'The team’s demo build passed 106 tests. My work centered on role permissions, policy enforcement and inspecting what entered and left the assistant.',
  demo:'Illustrative permission check',question:'Who’s asking the assistant?',choices:['Student','Instructor','Admin']},
 {title:'Digital V3',type:'Digital forensics',bg:'#161525',dark:true,repo:'Digital_V3',
  brief:'I built a prototype for tracking digital evidence. It records each handoff and gives reviewers a way to check whether the file has changed.',
  tech:'Python, Flask, SQLAlchemy, JWT',
  focus:'How can reviewers follow an evidence file from intake to handoff?',
  story:'I combined file hashing, metadata review, permission checks and audit records. The prototype connects each action to the file and the person responsible for it.',
  takeaway:'The result is an educational chain-of-custody workflow. This walkthrough uses a fictional file and does not collect or upload any data.',
  demo:'Sample chain of custody',question:'Evidence record',choices:['Intake','Review','Handoff']},
 {title:'VANET Defense',type:'Published research',bg:'#e4e6fb',dark:false,repo:'vanet-ddos-defense-lab',doi:'https://doi.org/10.1109/NILES68063.2025.11231899',
  brief:'My co-authors and I tested how connected vehicles could keep exchanging messages when a surge of malicious traffic disrupted the network.',
  tech:'C++, SUMO, ns-3, TraCI',
  focus:'What happens to vehicle communication when one route becomes overloaded?',
  story:'We linked vehicle movement in SUMO with network simulation in ns-3 through TraCI. Our layered defense combined intrusion prevention, trust scoring and traffic limits. The interactive route is a simplified illustration of the research.',
  takeaway:'In the simulated scenarios, the system detected attacks in under a second and the false positive rate was below 0.1%. We reported the results at NILES 2025.',
  demo:'Route illustration',question:'Vehicle communication',choices:['Normal','Congested','Rerouted']}
];
const row=(k,v,cls='')=>'<div class="drow"><span>'+k+'</span><span class="'+cls+'">'+v+'</span></div>';
function example(i,n){
 if(i===0){
  const heights=[12,29,17,20,27,19,14,28,19,31,21,28,20,32,45,84,66,95,76,88,65,51,72,37,29,16,31,29,15,20,17,24,18,18,12,14,22,15,21,26,11,15];
  return '<div class="wave" aria-hidden="true">'+heights.map((h,j)=>'<i class="'+((n===0?j>13&&j<24:n===1?j<25:true)?'lit':'')+'" style="height:'+h+'%"></i>').join('')+'</div>'+row(['09:41 · Wazuh','09:44 · Cortex','09:52 · TheHive'][n],['New alert','Context added','Case opened'][n])+'<p class="note">'+['Several failed sign-ins were followed by a successful login from an unfamiliar device.','The device and location differ from the usual pattern. The analyst checks whether the employee is travelling.','The employee does not recognize the sign-in. The analyst attaches the event history and escalates the case.'][n]+'</p>'
 }
 if(i===1){
  return ['Review my own progress','Read class submissions','Change course permissions'].map((label,j)=>row(label,n>=j?'Allowed':'Restricted',n<j?'deny':'')).join('')+'<p class="note">'+['A student can view their own work. Other submissions stay private.','The instructor can review work in the class they teach.','In this example the course administrator can also manage permissions.'][n]+'</p>'
 }
 if(i===2){
  return '<div class="evidence">'+icon('doc')+'<div><strong>workstation-04.log</strong><br>Evidence ID · EV-024</div></div>'+row('Custodian',['Collector','Examiner','Case lead'][n])+row('File integrity',['Hash recorded','Match verified','Match verified'][n])+'<p class="note">'+['The collector records the source, time and file hash.','The examiner checks the original hash before reviewing a copy.','The case lead accepts custody. The activity log retains the previous owners.'][n]+'</p>'
 }
 const route=n===2?'M24 81H94Q109 81 116 63L129 37Q137 20 154 20H261Q277 20 286 36L300 64Q308 81 322 81H391':'M24 81H391';
 return '<svg class="road" viewBox="0 0 416 120" aria-hidden="true"><g stroke="#c4c1de" stroke-width="26" fill="none"><path style="stroke-width:24" d="M24 81H391M94 81Q109 81 116 63L129 37Q137 20 154 20H261Q277 20 286 36L300 64Q308 81 322 81"/></g><path d="'+route+'" stroke="'+(n===1?'#c44060':'#6947d9')+'" class="signals" style="stroke-width:5"/><g fill="#2e2354">'+[24,391].map(x=>'<circle cx="'+x+'" cy="81" r="10"/>').join('')+'</g><g fill="#ea5879">'+(n?[160,194,228,262].map(x=>'<rect x="'+x+'" y="72" width="26" height="18" rx="5"/>').join(''):'')+'</g></svg>'+row('Route',['Direct','Disrupted','Alternate'][n])+'<p class="note">'+['Messages travel directly between the two vehicles.','Heavy traffic interrupts the direct route. Messages can be delayed or lost.','An alternate route carries the messages around the congested segment.'][n]+'</p>'
}
const visuals=[
  [['soc-dashboard','Wazuh dashboards','Wazuh event counts, alerts and compliance dashboard'],['soc-flow','SOC lab architecture','Wazuh lab architecture from the CORELIA internship']],
  [['gateway','AI Security Gateway · Concept illustration','A shield between an incoming request and an AI model']],
  [['forensics','Digital V3 · Concept illustration','A fingerprint and a chain of custody on an evidence folder']],
  [['vanet-chart','Vehicle trust scores','Results of the VANET trust scoring experiment'],['vanet-simulation','SUMO simulation','Roads and alternate vehicle routes in the SUMO simulation']]
];
const dialog=$('dialog'),gallery=$('#gallery');
function demoMarkup(p,i){
  return '<div class="demo"><small>'+p.demo+'</small><h4>'+p.question+'</h4><div class="demo-tabs" role="group" aria-label="'+p.question+'">'+p.choices.map((c,k)=>'<button aria-pressed="'+(k===0)+'">'+c+'</button>').join('')+'</div><div class="result" aria-live="polite">'+example(i,0)+'</div></div>';
}
function story(i){
  const p=projects[i];
  $('#story').innerHTML='<div class="kicker">'+p.type+'</div><h2 id="case-title">'+p.title+'</h2><h4>'+p.focus+'</h4><p>'+p.story+'</p>'+demoMarkup(p,i)+'<h4>Outcome</h4><p>'+p.takeaway+'</p><small>'+p.tech+'</small><div class="links">'+(p.doi?out(p.doi,'Read paper','pill small'):'')+(p.repo?out(git+p.repo,icon('git')+'GitHub'):'<a class="pill small" href="#contact">Discuss this project</a>')+'</div>';
  const tabs=$$('.demo-tabs button',dialog);
  tabs.forEach((button,n)=>button.onclick=()=>{
    tabs.forEach(b=>b.setAttribute('aria-pressed',b===button));
    const result=$('.result',dialog);result.innerHTML=example(i,n);
    if(!reduceMotion.matches)result.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:280})
  });
  dialog.showModal();dialog.scrollTop=0
}
for(const modal of [dialog,gallery]){
  $('.close',modal).onclick=()=>modal.close();
  modal.onclick=e=>{if(e.target===modal||e.target.getAttribute('href')==='#contact')modal.close()};
}
function zoom(i){
  const media=visuals[i],photo=$('img',gallery),controls=$('.switch-image',gallery);
  function view(n){
    const [name,caption,alt]=media[n];
    photo.src=''+name+'.png';photo.alt=alt;
    photo.parentElement.href=photo.src;
    $('#image-title').textContent=caption;
    $$('button',controls).forEach((b,k)=>b.setAttribute('aria-pressed',n===k));
  }
  controls.innerHTML=media.length<2?'':media.map((v,k)=>'<button>'+v[1]+'</button>').join('');
  $$('button',controls).forEach((b,k)=>b.onclick=()=>view(k));
  gallery.onkeydown=e=>{
    if(media.length===2&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
      const n=$$('button',controls).findIndex(b=>b.getAttribute('aria-pressed')==='false');
      view(n);$$('button',controls)[n].focus()
    }
  };
  view(0);gallery.showModal();gallery.scrollTop=0
}
function picture(i){
  const [name,title,alt]=visuals[i][0];
  const img='<img src="'+name+'.png" loading="lazy" decoding="async" alt="'+alt+'">';
  const frame=i===0||i===3?'<span class="screen"><span class="chrome" aria-hidden="true"><i></i><i></i><i></i></span>'+img+'</span>':img;
  return '<button class="project-photo photo-'+i+'" aria-label="Enlarge '+title+'" aria-haspopup="dialog">'+
    frame+'<span class="magnify" aria-hidden="true">'+icon('expand')+'</span></button>'
}
$('#cases').innerHTML=projects.map((p,i)=>'<article class="case '+(p.dark?'deep case-dark':'case-light')+'" style="--card:'+p.bg+'"><div class="pair"><h3>'+p.title+'</h3><span>'+p.type+'</span></div><div class="case-body"><div class="details"><p>'+p.brief+'</p><small>'+p.tech+'</small><div class="links"><button class="pill small read" aria-label="Explore '+p.title+'" aria-haspopup="dialog">Explore project</button>'+(p.repo?out(git+p.repo,icon('git')+'GitHub'):'')+'</div></div>'+picture(i)+'</div></article>').join('');
$$('.case').forEach((el,i)=>{
  $('.read',el).onclick=()=>story(i);
  $('.project-photo',el).onclick=()=>zoom(i)
});
const catalog=[
 ['Digital V3','Forensics','Digital evidence intake, audit records and chain of custody.','Digital_V3'],
 ['Container security','Cloud security','A platform for reviewing container image risks, built with Trivy, FastAPI, React and PostgreSQL.','container-vuln-scanner'],
 ['VANET defense lab','Research','A SUMO and ns-3 prototype for studying traffic disruption and rerouting.','vanet-ddos-defense-lab'],
 ['Zero Trust LAN','Networking','A Cisco Packet Tracer network with segmented VLANs and access controls.','zero-trust-lan-lab'],
 ['Firewall policy compiler','Networking','A Python project that translates YAML policies into firewall rules for a Docker lab.','firewall-policy-compiler-lab'],
 ['CORELIA Blue Team','SOC operations','Sanitized case studies on monitoring integration and VMware ESXi infrastructure.','corelia-blue-team-internship'],
 ['Mind Your Click','Education','An online game that teaches children safer digital habits through interactive missions.','MYC-Mind_Your_Click'],
 ['WebSec230100126','Coursework','PHP coursework from my web security studies.','WebSec230100126'],
 ['AsmarByte','Profile','My GitHub profile and public security portfolio.','AsmarByte'],
 ['Insider Eye','Graduation project · In progress','My team and I are developing a Rust endpoint agent to help organizations detect insider risk across Windows and Linux.',''],
 ['AI Security Gateway','AI security','Role-based controls and response inspection for an AI learning assistant.','',1],
 ['SurfaceScope','University project','A team project that organizes public exposure records into a prioritized remediation report.',''],
 ['IPv4 subnet calculator','Computer organization','An 8085 assembly project that calculates network and broadcast addresses and checks if two hosts share a subnet.',''],
 ['Segmented VMware lab','Infrastructure','I deployed VMware ESXi across two servers and built a network with 20 VLANs, routing, DNS and DHCP.',''],
 ['SUITS','Web application','A menswear rental workflow with reservation tracking and QR codes for order collection.',''],
 ['SecureShop','Project management','A project plan for an e-commerce platform, including order tracking, payment and fraud detection.',''],
 ['WebSec-Project','Coursework fork','PHP coursework forked from Mohamed-3Amrr.','WebSec-Project'],
 ['websec','Coursework fork','A university PHP repository forked from sutengtech.','websec'],
 ['Cypher-Rat-v5','Archived fork','Archived third-party repository.',''],
 ['Cypher-Rat-v3.5-Update-7-24','Archived fork','Archived third-party repository.','']
];
const categories=['All projects','GitHub','Beyond GitHub','Forks'];
let filter=0,expanded=false;
$('.filters').innerHTML=categories.map((name,i)=>'<button aria-pressed="'+(i===0)+'">'+name+'</button>').join('');
function renderCatalog(){
 const items=catalog.filter((x,i)=>[i<16,i<9,i>=9&&i<16,i>=16][filter]);
 const many=filter===0&&items.length>6;
 $('#repo-list').innerHTML=items.slice(0,many&&!expanded?6:items.length).map(([name,tag,desc,slug,details])=>'<article class="repo"><div><h3>'+name+'</h3><small>'+tag+'</small></div><p>'+desc+'</p>'+(slug?out(git+slug,icon('git')+'Repo'):(details?'<button class="pill small hollow read-ai">Details</button>':''))+'</article>').join('');
 if($('.read-ai'))$('.read-ai').onclick=()=>story(1);
 $('#more').hidden=!many;$('#more').textContent=expanded?'Show fewer':'Show all '+items.length+' projects';
}
$$('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;expanded=false;$$('.filters button').forEach(el=>el.setAttribute('aria-pressed',b===el));renderCatalog()});
$('#more').onclick=()=>{expanded=!expanded;renderCatalog();if(!expanded)$('.archive').scrollIntoView()};renderCatalog();
const historyEntries=[
 ['Jul – Dec 2026','Digital Egypt Pioneers Initiative','Incident Response Trainee · SOC track','I reviewed SIEM logs for indicators of compromise and turned my findings into incident reports that documented evidence and response decisions.'],
 ['Sep 2026','Innovera Company','AI Security Intern','I designed a security gateway for an AI learning platform and integrated NVIDIA NeMo Guardrails to limit what an agent could do with each user’s permissions.'],
 ['Aug – Oct 2025','CORELIA · Paris, France','SOC Trainee','I worked alongside an international SOC team, correlating events in IBM QRadar and prioritizing alerts for investigation.'],
 ['Feb – Apr 2025','CORELIA · Egypt','SOC Trainee','I analyzed LockBit behavior, mapped findings to MITRE ATT&CK and reviewed network captures in Wireshark. I also built a Python workflow to enrich suspicious IP addresses with VirusTotal data.'],
 ['Aug – Sep 2024','MCV','IT Infrastructure & Networking Intern','I configured Active Directory, DNS and DHCP on Windows Server, managed virtual machines with VMware vCenter and practiced VLAN configuration and routing.']
];
$('#career').innerHTML=historyEntries.map(([when,org,role,desc])=>'<article class="reveal"><time>'+when+'</time><div><h3>'+org+'</h3><h4>'+role+'</h4><p>'+desc+'</p></div></article>').join('');


// Project navigation, page preferences and recruiter contact options.
const bar=$('.bar'),header=$('header'),burger=$('.burger'),theme=$('.theme');
const pages=$$('main section[id]'),dots=$$('nav a'),pager=$('.pager');
let page=0,refresh=false;
function syncTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 theme.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' mode');
 theme.innerHTML=icon(dark?'sun':'moon');
 $('meta[name=theme-color]').content=dark?'#0e0b1b':'#f3f1fc'
}
theme.onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark';
 document.documentElement.dataset.theme=dark?'dark':'light';
 try{localStorage.setItem('ae-theme',dark?'dark':'light')}catch(e){}
 syncTheme();
};
syncTheme();
function menu(v){bar.classList.toggle('open',v);burger.setAttribute('aria-expanded',v);burger.setAttribute('aria-label',v?'Close menu':'Open menu')}
burger.onclick=()=>menu(!bar.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const word=$('.work-word'),cards=$$('.case');
function track(){
 refresh=false;
 const h=innerHeight,rects=pages.map(el=>el.getBoundingClientRect());
 const findPage=offset=>Math.max(0,rects.findLastIndex(r=>r.top<=offset));
 page=findPage(h*.35);
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-6)page=pages.length-1;
 const onDark=i=>!!pages[i].closest('.deep');
 const topPage=findPage(98);
 header.classList.toggle('in-dark',onDark(topPage));pager.classList.toggle('in-dark',onDark(findPage(h*.52)));
 header.classList.toggle('scrolled',scrollY>44);
 $('.prev').hidden=page===0;$('.next').hidden=page===pages.length-1;
 dots.forEach(a=>{
   const active=a.hash==='#'+pages[page].id;
   a.classList.toggle('active',active);
   if(active){a.setAttribute('aria-current','location');}else a.removeAttribute('aria-current');
 });
 if(reduceMotion.matches)return;
 const w=word.getBoundingClientRect();
 if(w.top<h+100&&w.bottom>-100)word.firstElementChild.style.transform='scale('+Math.max(.63,Math.min(1,1-(w.top/h-.23)*.55))+')';
 if(innerWidth>1080)cards.forEach((el,i)=>{
   const next=cards[i+1];
   if(!next)return;
   const a=next.getBoundingClientRect(),f=Math.max(0,Math.min(1,1-(a.top-110)/h));
   el.style.transform='scale('+(1-f*.048)+') translateY('+(-f*13)+'px)'
 });else cards.forEach(el=>el.style.transform='')
}
function schedule(){if(!refresh){refresh=true;requestAnimationFrame(track)}}
$('.prev').onclick=()=>pages[Math.max(0,page-1)].scrollIntoView();
$('.next').onclick=()=>pages[Math.min(page+1,pages.length-1)].scrollIntoView();
document.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.fonts.ready.then(track);track();
if('IntersectionObserver' in window){
 const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');appear.unobserve(e.target)}}),{rootMargin:'0px 0px 40px 0px'});
 document.body.classList.add('ready');$$('.reveal').forEach(el=>appear.observe(el));
}
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit'});
function tick(){$('#clock').textContent=clock.format(new Date())+' local time'}tick();setInterval(tick,30000);
const address=$('.address').textContent;
let copyTimer;
$('#copy').onclick=async()=>{
 const text=$('#copy span');
 try{await navigator.clipboard.writeText(address);text.textContent='Email copied';$('#copy use').setAttribute('href','#check')}
 catch(e){const sel=window.getSelection(),r=document.createRange();r.selectNodeContents($('.address'));sel.removeAllRanges();sel.addRange(r);text.textContent='Email selected'}
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>{text.textContent='Copy email';$('#copy use').setAttribute('href','#copy-glyph')},3000)
};
$('#message').onsubmit=e=>{
 e.preventDefault();
 const d=new FormData(e.target),visitor=d.get('visitor').trim(),topic=d.get('topic'),detail=d.get('detail').trim();
 if(!visitor){e.target.elements.visitor.focus();return}
 const body='Hi Ahmed,\n\nI’m '+visitor+'. I’d like to talk about '+topic+'.'+(detail?'\n\n'+detail:'')+'\n\nBest,\n'+visitor;
 const subject=topic[0].toUpperCase()+topic.slice(1)+' with '+visitor;
 location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 $('#mail-status').textContent='If your mail app didn’t open, copy my email address.'
};
// Depth-sorted point clouds for the four skill categories.
const art=$('#particles'),ctx=art.getContext('2d');
const points=[[],[],[],[]];
const tau=Math.PI*2;
for(let i=0;i<140;i++){
 const a=i/140*tau,sin=Math.sin(a),cos=Math.cos(a);
 for(let j=1;j<=16;j++){
  let u=j/16;
  const q=i/140*8,l=Math.floor(q),t=q-l,shape=[[0,-.93],[.45,-.77],[.79,-.65],[.72,.25],[0,1],[-.72,.25],[-.79,-.65],[-.45,-.77],[0,-.93]];const sx=shape[l][0]*(1-t)+shape[l+1][0]*t+(l===3?.115:l===4?-.115:0)*Math.sin(t*Math.PI),sy=shape[l][1]*(1-t)+shape[l+1][1]*t;
  points[0].push([sx*u,sy*u,.28*Math.sqrt(1-u*u),j===16||j===15]);
  points[1].push([cos*Math.sin(Math.PI*u),Math.cos(Math.PI*u),sin*Math.sin(Math.PI*u),i%10===0]);
  const xx=2*u-1,yy=2*i/140-1;
  if(j%3===1||i%4===0){
   for(let k of [-.62,.62])points[2].push([xx*.62,k,yy*.62,Math.abs(xx)===1||i%16===0],[k,xx*.62,yy*.62,j%5===0],[yy*.62,xx*.62,k,j%5===0])
  }
  const phi=4*a+Math.PI*u;
  points[3].push([(0.69+.24*Math.cos(phi))*cos,(0.69+.24*Math.cos(phi))*sin,.35*Math.sin(3*a)+.25*Math.sin(phi),j%5===0]);
 }
}
for(let k=0;k<=120;k++){
 let f=k/120;let px=f<.34?-.30+f*.65:-.08+(f-.34)*.64,py=f<.34?.0+f*.65:.22-(f-.34)*.67;
 points[0].push([px,py,.36,2])
}
let ax=0,ay=0,spin=0,artPlaying=false,artRaf,artTime=-100;
function drawCloud(ms){
 if(ms-artTime<35)return;
 artTime=ms;
 const size=art.width;if(!size)return;
 const angle=(reduceMotion.matches?0:ms*.00033),yaw=(selection===0?.42*Math.sin(angle):angle)+ax,pitch=(selection===0?-.08:Math.sin(angle*.82)*.34-.26)+ay;
 ctx.clearRect(0,0,size,size);ctx.fillStyle='#c8b1ff';
 const cos=Math.cos(yaw),sin=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch);
 const sorted=points[selection].map(([x,y,z,b])=>{
  const a=x*cos-z*sin,d=x*sin+z*cos,depth=y*s+d*c;
  const scale=size*.377/(1-depth*.25);
  return [size/2+a*scale,size/2+(y*c-d*s)*scale,depth,b]
 }).sort((a,b)=>a[2]-b[2]);
 for(const [x,y,z,b] of sorted){
  ctx.globalAlpha=b===2?1:Math.max(.12,Math.min(.98,(b?.78:.38)+z*.35));
  const w=size*(b===2?.01:b?.0055:.0032)*(1+z*.36);
  ctx.fillStyle=b===2?'#fff':b?'#d1bdff':'#9e7bf8';ctx.fillRect(x,y,w,w);
 }
}
function runArt(t){if(!artPlaying)return;drawCloud(t);if(!reduceMotion.matches)artRaf=requestAnimationFrame(runArt)}
function resizeArt(){art.width=art.height=Math.min(1050,Math.round(art.clientWidth*(window.devicePixelRatio||1)*1.3));artTime=-100;drawCloud(performance.now())}
resizeArt();window.addEventListener('resize',resizeArt);
new IntersectionObserver(es=>{artPlaying=es[0].isIntersecting;cancelAnimationFrame(artRaf);if(artPlaying)artRaf=requestAnimationFrame(runArt)}).observe(art);
art.addEventListener('pointermove',e=>{if(reduceMotion.matches)return;let r=art.getBoundingClientRect();ax=(e.clientX-r.left)/r.width-.5;ay=.5-(e.clientY-r.top)/r.height});
art.addEventListener('pointerleave',()=>{ax=ay=0});
