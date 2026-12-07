(function(){
  var root=document.getElementById('atlas3d'); if(!root) return;
  var THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var F='Full Atlas';
  var N=[
   {id:'src',v:'Most tools take one half: they either remember what was written or read the code. N.Atlas connects both halves into one model.',hub:1,num:'00',name:'Sources',k:'Sources',t:'Where the knowledge comes from',
    d:'Two kinds of sources that tools usually keep apart: how your systems work and what people decided. N.Atlas connects to both.',
    l:['Systems: ERP code, configuration, integrations, CRM and service desk','People: meetings, mail, documents, spreadsheets','On NAV: one .txt export of objects, no business data','For other systems: sources agreed in discovery'],kids:['s_code','s_conf','s_integ','s_crm','s_meet','s_mail','s_docs','s_sheets']},
   {id:'s_code',v:'Code browsers show where the code is. N.Atlas builds the same code graph, then adds what the code does for the business and why it is there.',p:'src',src:'sys',name:'ERP code',k:'Source · systems',t:'ERP code and customizations',
    d:'The starting point on Dynamics NAV: one text export of all application objects — code only, no records.',
    l:['NAV C/AL today; other ERPs in Full Atlas, agreed in discovery','Objects, relations and calls become a behavior model','Rebuilt monthly from a fresh export']},
   {id:'s_conf',p:'src',src:'sys',name:'Configuration',k:'Source · systems',t:'Configuration and setup',
    d:'How the system is set up: the settings and parameters a process depends on.',
    l:['Required setup per process','Settings that change the outcome of an action']},
   {id:'s_integ',p:'src',src:'sys',name:'Integrations & files',k:'Source · systems',t:'Integrations and files',
    d:'Everything the ERP exchanges with the outside world. On one real project: 14 systems and 46 flows.',
    l:['EDI with retail chains, e-invoicing operator, tax authority','Bank, marketplace, retail POS, 3PL warehouse','Excel files, BI platform, company registry, credit-risk service']},
   {id:'s_crm',v:'Your trackers and wikis become sources for N.Atlas, not rivals.',p:'src',src:'sys',tag:F,name:'CRM, trackers, service desk',k:'Source · systems',t:'CRM, trackers and service desk',
    d:'The systems around the ERP where work and requests live.',
    l:['CRM records and processes','Project and task trackers','Service desk tickets']},
   {id:'s_meet',v:'Enterprise search and work graphs remember what was written, but don\u2019t see what the ERP does. N.Atlas checks what was agreed against how the system actually behaves.',p:'src',src:'ppl',tag:F,name:'Meetings',k:'Source · people',t:'Meetings and transcripts',
    d:'What was said and agreed in workshops and steering meetings.',
    l:['Statements extracted with speaker and date','“The manager approves the request” becomes a rule linked to the process step','Each fact links back to the moment it was said']},
   {id:'s_mail',p:'src',src:'ppl',tag:F,name:'Mail',k:'Source · people',t:'Mail',
    d:'Requests, approvals and decisions that were sent by mail.',
    l:['Subject and thread kept as the source','Approvals linked to the process step they change']},
   {id:'s_docs',v:'Search tools find documents well. N.Atlas tells you whether what they say is still what the ERP does — and uses your wikis as sources.',p:'src',src:'ppl',tag:F,name:'Documents',k:'Source · people',t:'Documents',
    d:'Specs, requirements, policies and old design documents.',
    l:['Requirements matched to features and code','Outdated statements flagged when the code says otherwise']},
   {id:'s_sheets',p:'src',src:'ppl',tag:F,name:'Spreadsheets & databases',k:'Source · people',t:'Spreadsheets and databases',
    d:'The lists, mappings and registers teams keep on the side.',
    l:['Field mappings and code lists','Registers of systems, owners and interfaces']},

   {id:'onto',v:'Enterprise ontology programs mean months of modeling and rarely a published price. N.Atlas assembles the model on its own: first report on NAV within 24 hours, $50 per user a month, NAV live in 5 days, Full Atlas from 1 month.',hub:1,num:'01',name:'Ontology',k:'01 · Ontology',t:'Structured knowledge of your company',
    d:'Not a copy of your data — the structure and behavior around it, with the team and the decisions behind it. Code, behavior and decisions are linked, with a source for every fact. The structure comes from the sources; AI only writes the plain-English descriptions.',
    l:['Knowledge objects: activity, solution, object type','Project team and roles','Conflicts resolved, open questions tracked, knowledge kept up to date'],kids:['activ','sol','otype','fields','integ','cust','team','decis','openq']},
   {id:'activ',v:'Data platforms and process mining show records and events: what happened. N.Atlas explains why a process runs that way, who decided it and what breaks if you change it.',p:'onto',name:'Activities',k:'01.1 · Knowledge objects',t:'Activity: function → process → step',
    d:'Every process down to the step and the button that starts it. For each user action: what it checks, what it writes, which documents and messages come out.',
    l:['Entry points: pages, buttons, reports','Preconditions and required fields','Success paths and failure scenarios with the error text'],q:'What happens when a user presses Send E-Invoice — and when does it fail?'},
   {id:'sol',p:'onto',name:'Solution structure',k:'01.2 · Knowledge objects',t:'Solution: system → module → entity',
    d:'Where each piece lives: which system, which module, which table or entity — across every system in the model.',
    l:['Systems and modules as one tree','Shared entities: one customer in the ERP, the CRM and support','An owner for each system and module'],q:'Which modules and entities does order-to-cash touch?'},
   {id:'otype',p:'onto',name:'Object types',k:'01.3 · Knowledge objects',t:'Object type: rule, report, print form, integration',
    d:'Every knowledge object is typed, so your AI can tell a validation rule from a report or an interface.',
    l:['Rules: checks and conditions, in code and in agreements','Reports and print forms with their data sources','Integrations as objects of their own']},
   {id:'fields',v:'Data platforms see the records. N.Atlas shows which code writes each value and under which condition.',p:'onto',name:'Documents & fields',k:'01.4 · Ontology',t:'Documents, fields and where each value comes from',
    d:'Where a value is entered, which procedures and checks it passes, and which tables and outgoing files it ends up in.',
    l:['Field trace, backward and forward','Fields that standard NAV copies on posting','XML and JSON trees: the source of every element'],q:'Where does Customs Declaration No. on the e-invoice come from?'},
   {id:'integ',p:'onto',name:'Integrations',k:'01.5 · Ontology',t:'What flows between which systems',
    d:'Every exchange with the outside world: by which button or job it runs, what goes each way, in which format.',
    l:['Web services, HTTP calls, files','Required parameters and the conditions they depend on','One map across systems — 14 systems and 46 flows on a real project'],q:'Which external systems does our ERP exchange data with — and what goes each way?'},
   {id:'cust',v:'Same code graph as a code browser. On top: what each customization does, which business feature it belongs to and which project decision created it.',p:'onto',name:'Customizations',k:'01.6 · Ontology',t:'Customizations and the code nobody calls',
    d:'Every customization split into business features with plain-language descriptions — plus the code no user action ever reaches.',
    l:['756 features in 14 areas on one real project','Dead code with a confidence level','Code run only by background jobs, listed separately'],q:'What have we actually built on top of standard NAV over the years?'},
   {id:'team',p:'onto',tag:F,name:'Team & roles',k:'01.7 · Ontology',t:'Project team and roles',
    d:'Who owns what: people and roles linked to systems, processes and decisions.',
    l:['An owner for each system, module and process','Who decided what, and when','Who to ask about an open question']},
   {id:'decis',v:'Tools that remember what was written can\u2019t tell you whether the agreement is what the ERP actually does. N.Atlas can. Example: a March meeting agreed that invoices to new customers go out only after a credit check; the code skips the check for prepayment invoices. N.Atlas flags the gap with the meeting note and the code line and adds it to open questions.',p:'onto',tag:F,name:'Decisions & conflicts',k:'01.8 · Ontology',t:'Decisions, conflicts and up-to-date knowledge',
    d:'What people agreed, linked to the part of the system it concerns. Conflicting statements are resolved, and the knowledge is refreshed as the sources change.',
    l:['Resolve conflicting statements by source authority and decision cost','Agreement vs code: where they diverge','Knowledge kept up to date with every new export and meeting'],q:'What did we decide about credit checks — and does the code do it?'},
   {id:'openq',p:'onto',tag:F,name:'Open questions',k:'01.9 · Ontology',t:'Open questions and internal projects',
    d:'What is still open is tracked, not lost in chats — with the project, the owner and the sources that disagree.',
    l:['A list of open questions per project','Closed when a decision is recorded','Requirements and plans built from the same facts'],q:'What is still open before we connect the new warehouse system?'},

   {id:'portal',hub:1,num:'02',name:'Web portal',k:'02 · Web portal',t:'Automated documentation for people',
    d:'Analysts, consultants and project managers work with the same model and the same sources the AI sees — and get documents instead of writing them.',
    l:['Catalog and X-Ray','Reports, specs and test cases','BPMN diagrams and knowledge maps','Project plans','Export to Word, Markdown, JSON/CSV'],kids:['cat','xray','rb','bpmn','plans','exp']},
   {id:'cat',p:'portal',name:'Catalog',k:'02.1 · Web portal',t:'Catalog of processes and features',
    d:'All processes and features in one list, grouped by business area, each with a description written from the code.',
    l:['Search by area, object or field','Size of each feature','Owners and linked decisions in Full Atlas']},
   {id:'xray',v:'Readable for consultants and analysts, not only developers.',p:'portal',name:'X-Ray',k:'02.2 · Web portal',t:'X-Ray: where-used, relations, data flow',
    d:'The code graph, made readable. Pick any object, field or procedure and see what it touches.',
    l:['Where an object is used: variables, table relations, pages, permissions','Who calls a procedure, and how often','Data flow: setup → documents → journals → posted entries']},
   {id:'rb',p:'portal',name:'Reports & specs',k:'02.3 · Automated documentation',t:'Reports, specs and test cases',
    d:'Report Builder puts documents together from the model instead of someone writing them by hand.',
    l:['Design document per feature','Positive and negative test scenarios','Impact report before a change']},
   {id:'bpmn',p:'portal',name:'BPMN & knowledge maps',k:'02.4 · Automated documentation',t:'BPMN diagrams and knowledge maps',
    d:'Processes drawn from the model, not by hand, and maps of how systems, processes and people connect.',
    l:['BPMN per process, steps linked to code and decisions','Integration and customization maps','Knowledge maps per team or project']},
   {id:'plans',p:'portal',tag:F,name:'Project plans',k:'02.5 · Automated documentation',t:'Project plans',
    d:'Plans for internal projects built from the scope the model already knows.',
    l:['Scope from processes, customizations and open questions','Owners from team and roles','Updated when decisions change']},
   {id:'exp',p:'portal',name:'Export',k:'02.6 · Web portal',t:'Export to Word, Markdown, JSON/CSV',
    d:'Results go where your team already works.',
    l:['Word for specs and audits','Markdown for wikis and repositories','JSON and CSV for your own tools']},

   {v:'You don\u2019t need a new home for your ontology. A platform gives you the container; the hard part is what goes in it — the rules in your code and the decisions behind them. N.Atlas fills what you have: any AI agent over MCP, or an ontology platform such as Microsoft Fabric IQ.',id:'mcp',hub:1,num:'03',name:'MCP server & agents',k:'03 · AI-native via MCP',t:'Automated workflows for your AI',
    d:'N.Atlas plugs the model into your team’s AI assistant over MCP — and lets agents act on it.',
    l:['Remote MCP, ready to connect','50 methods for Dynamics NAV today','Agents and workflows via MCP','Task management','Claude, GitHub Copilot, Cursor and other MCP clients'],kids:['remote','methods','agents','tasks','clients']},
   {id:'remote',p:'mcp',name:'Remote MCP',k:'03.1 · MCP server',t:'Remote MCP, ready to connect',
    d:'A hosted MCP server: one URL and a personal sign-in for each named user. Nothing to install on your servers.',
    l:['Connected for you at onboarding','Up to 1,000 requests per user a day','The same facts for every client and every user']},
   {id:'methods',p:'mcp',name:'50 methods for NAV',k:'03.2 · MCP server',t:'50 methods for Dynamics NAV',
    d:'Building blocks your agent calls inside its own reasoning, instead of guessing from raw code.',
    l:['nav_drill — who writes this field, when and why','nav_field_flow — where a value comes from and where it goes','nav_dependencies, nav_object_closure — what a change will touch'],q:'Which code writes Posting Date on this document, and under which condition?'},
   {id:'agents',p:'mcp',tag:F,name:'Agents & workflows',k:'03.3 · Automated workflows',t:'Agents and workflows via MCP',
    d:'Agents work on processes you agree on, with people reviewing what they produce.',
    l:['Ticket triage: process, system, owner, draft reply','Impact analysis across systems before a change','Documentation and regression checks kept current'],q:'Order 4711 never reached the warehouse. Where did it stop?'},
   {id:'tasks',p:'mcp',tag:F,name:'Task management',k:'03.4 · Automated workflows',t:'Task management',
    d:'Work items that come out of the model: from open questions, impact analysis and test runs.',
    l:['Tasks created from open questions and impact analysis','Each task linked to the process, the owner and the source','Status visible to people and agents']},
   {id:'clients',p:'mcp',name:'Your AI clients',k:'03.5 · MCP server',t:'Claude, GitHub Copilot, Cursor and others',
    d:'Any client that supports remote MCP. Your team keeps the AI it already uses.',
    l:['Answers point to object, procedure and line','Context for safe changes and tests in agentic development','A diff to review before anything is imported']},

   {id:'trace',trace:1,name:'Trace every output back to its source',k:'Across the model',t:'Trace every output back to its source',
    d:'Every report, diagram, answer and task links back to where the fact came from: a line of code, a meeting, a mail, a document.',
    l:['Click through from an answer to its source','Conflicting sources shown side by side','Nothing enters the model without a source']}
  ];
  var byId={}; N.forEach(function(n){byId[n.id]=n});
  var OV={k:'How it works',t:'From scattered facts to answers and workflows',d:'Sources on the left, the ontology in the middle, documentation and AI workflows on the right — and every output traces back to its source. Click any element to see what it does and how it differs from other tools.',kids:['src','onto','portal','mcp','trace']};

  var card=root.querySelector('.a3-card'), labels=root.querySelector('.a3-labels');
  function show(n,sel){
    card.querySelector('.a3-kicker').textContent=n.k;
    var h=card.querySelector('.a3-title'); h.textContent=n.t;
    if(n.tag){var s=document.createElement('span');s.className='a3-tagpill';s.textContent=n.tag;h.appendChild(s)}
    card.querySelector('.a3-text').textContent=n.d;
    var ul=card.querySelector('.a3-list'); ul.innerHTML=''; (n.l||[]).forEach(function(x){var li=document.createElement('li');li.textContent=x;ul.appendChild(li)});
    var ask=card.querySelector('.a3-ask'); ask.innerHTML=''; if(n.q){var b=document.createElement('b');b.textContent='Ask it';ask.appendChild(b);ask.appendChild(document.createTextNode('“'+n.q+'”'))}
    var vs=card.querySelector('.a3-vs'); vs.innerHTML=''; if(n.v){var vb=document.createElement('b');vb.textContent='How it differs';vs.appendChild(vb);vs.appendChild(document.createTextNode(n.v))}
    var ch=card.querySelector('.a3-chips'); ch.innerHTML='';
    var kids=n.kids||(n.p?[n.p]:[]);
    kids.forEach(function(id){var c=byId[id];var bt=document.createElement('button');bt.type='button';bt.textContent=(n.p?'← ':'')+c.name;bt.addEventListener('click',function(){select(id)});ch.appendChild(bt)});
    card.classList.toggle('sel',!!sel);
  }
  card.querySelector('.a3-close').addEventListener('click',function(){select(null)});
  show(OV,false);

  N.forEach(function(n){var b=document.createElement('button');b.type='button';b.className='a3-tag'+(n.hub?' hub':'')+((n.src||n.id==='src')?' src':'')+(n.trace?' trace':'');
    if(n.hub&&n.num!=='00'){var i=document.createElement('i');i.textContent=n.num;b.appendChild(i)} b.appendChild(document.createTextNode(n.name));
    b.addEventListener('click',function(){select(n.id)}); b.addEventListener('mouseenter',function(){hover(n.id)}); b.addEventListener('mouseleave',function(){hover(null)});
    labels.appendChild(b); n.tagEl=b;});

  var selected=null, hovered=null, api=null;
  function family(id){if(!id)return null;var n=byId[id];if(n.trace)return null;var h=n.hub?n.id:n.p;return [h].concat(byId[h].kids)}
  function refresh(){
    var fam=family(selected);
    N.forEach(function(n){n.tagEl.classList.toggle('on',n.id===selected||n.id===hovered);n.tagEl.classList.toggle('dim',!!fam&&fam.indexOf(n.id)<0)});
    if(api) api.mark(selected,hovered,fam);
  }
  function select(id){selected=id; show(id?byId[id]:OV,!!id); refresh()}
  function hover(id){hovered=id; refresh()}

  function fail(){root.classList.add('nogl')}
  function load(){ if(window.THREE){init();return} var s=document.createElement('script'); s.src=THREE_URL; s.onload=init; s.onerror=fail; document.head.appendChild(s); }
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){io.disconnect();load()}},{rootMargin:'400px'}):null;
  io?io.observe(root):load();

  function init(){
    try{
    var T=window.THREE, canvas=root.querySelector('.a3-canvas');
    var renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.outputEncoding=T.sRGBEncoding; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
    var scene=new T.Scene(); scene.fog=new T.Fog(0x090318,40,80);
    var cam=new T.PerspectiveCamera(36,1,0.1,240);
    var pm=new T.PMREMGenerator(renderer), es=new T.Scene(), eg=new T.BoxGeometry(1,1,1);
    [[0x6a5cff,[-8,6,-6],[10,6,1]],[0xff7a3c,[9,-3,-5],[8,4,1]],[0xffffff,[0,10,4],[14,1,6]],[0xb48cff,[-6,-6,8],[6,6,1]],[0x5fc8ff,[8,5,8],[4,8,1]]].forEach(function(a){var m=new T.Mesh(eg,new T.MeshBasicMaterial({color:a[0],side:T.BackSide}));m.position.set(a[1][0],a[1][1],a[1][2]);m.scale.set(a[2][0],a[2][1],a[2][2]);es.add(m)});
    es.add(new T.Mesh(new T.SphereGeometry(30,16,12),new T.MeshBasicMaterial({color:0x0b0420,side:T.BackSide})));
    scene.environment=pm.fromScene(es,0.04).texture;
    scene.add(new T.AmbientLight(0x6b5aa8,0.55));
    var l1=new T.PointLight(0x8a6bff,1.6,80);l1.position.set(-10,8,12);scene.add(l1);
    var l2=new T.PointLight(0xff8a4a,1.4,70);l2.position.set(12,-4,10);scene.add(l2);
    var l3=new T.DirectionalLight(0xffffff,0.7);l3.position.set(0,12,10);scene.add(l3);
    var world=new T.Group(); scene.add(world);
    var seed=7; function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
    var GEO={box:new T.BoxGeometry(0.92,0.92,0.92),sph:new T.SphereGeometry(0.46,24,16),cyl:new T.CylinderGeometry(0.44,0.44,0.92,28)};
    var PAL={src:[0xbfe6ff,0x7cc8ff,0xe8f6ff,0x9fd4ff],onto:[0xd9ccff,0xb48cff,0xffffff,0x9c94ff],portal:[0xcfe6ff,0x9fc4ff,0xffffff,0xbfb2d9],mcp:[0xffd6e6,0xffb3c7,0xffffff,0xd9ccff]};
    var ACC={src:0x4fd1ff,onto:0xff7a3c,portal:0x4fb3ff,mcp:0xff6a8a};
    function glass(c){return new T.MeshPhysicalMaterial({color:c,metalness:0.1,roughness:0.06,transmission:0.4,transparent:true,opacity:0.95,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:2.2,emissive:0x000000})}
    function dark(){return new T.MeshPhysicalMaterial({color:0x2a2440,metalness:0.4,roughness:0.25,clearcoat:1,envMapIntensity:1.2,emissive:0x000000})}
    var nodes={}, pick=[];
    function reg(n,g,mats,s,top){nodes[n.id]={g:g,mats:mats,s:s,top:top,phase:rnd()*6.28}}
    function cluster(n,pos,size,fam){
      var g=new T.Group(); g.position.copy(pos); world.add(g);
      var cells={'0,0,0':1}, list=[[0,0,0]], dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
      while(list.length<size){var b=list[Math.floor(rnd()*list.length)],d=dirs[Math.floor(rnd()*6)];var c=[b[0]+d[0],b[1]+d[1],b[2]+d[2]];var key=c.join(',');if(cells[key]||Math.abs(c[1])>(n.hub?3:2))continue;cells[key]=1;list.push(c)}
      var mats=[], pal=PAL[fam], acc=ACC[fam];
      list.forEach(function(c){
        var mat=rnd()<0.22?dark():glass(pal[Math.floor(rnd()*pal.length)]);
        var accent=rnd()<(n.hub?0.12:0.18); if(accent){mat=glass(acc);mat.emissive=new T.Color(acc);mat.emissiveIntensity=0.9}
        var gr=rnd(), geo=gr<0.62?GEO.box:(gr<0.82?GEO.sph:GEO.cyl);
        var m=new T.Mesh(geo,mat); m.position.set(c[0],c[1],c[2]); if(geo===GEO.cyl&&rnd()<0.5) m.rotation.z=Math.PI/2;
        m.userData.id=n.id; g.add(m); pick.push(m); mats.push({m:mat,base:mat.emissive.clone(),bi:mat.emissiveIntensity||0,acc:accent});
        if(rnd()<0.08){for(var k=0;k<5;k++){var p=new T.Mesh(new T.BoxGeometry(0.9,0.08,0.9),dark());p.position.set(c[0],c[1]+0.55+k*0.12,c[2]);p.userData.id=n.id;g.add(p);pick.push(p)}}
      });
      var s=n.hub?0.74:0.5; g.scale.setScalar(s);
      var cx=0,cy=0,cz=0; list.forEach(function(c){cx+=c[0];cy+=c[1];cz+=c[2]}); cx/=list.length;cy/=list.length;cz/=list.length;
      g.children.forEach(function(ch){ch.position.x-=cx;ch.position.y-=cy;ch.position.z-=cz});
      var top=0; list.forEach(function(c){top=Math.max(top,c[1]-cy)});
      reg(n,g,mats,s,(top+0.9)*s);
    }
    // schematic source panels
    function panel(n,pos){
      var g=new T.Group(); g.position.copy(pos); world.add(g);
      var col=n.src==='sys'?0x9fd4ff:0xd9ccff, acc=n.src==='sys'?0x4fb3ff:0x7a2fff;
      var base=glass(col); base.opacity=0.55; var mats=[];
      var slab=new T.Mesh(new T.BoxGeometry(2.6,1.7,0.14),base); slab.userData.id=n.id; g.add(slab); pick.push(slab); mats.push({m:base,base:new T.Color(0),bi:0});
      var lm=new T.MeshBasicMaterial({color:0x3b2f66}); var am=new T.MeshStandardMaterial({color:acc,emissive:new T.Color(acc),emissiveIntensity:0.8});
      [[-0.2,0.45,1.7,lm],[0.15,0.12,1.2,am],[-0.3,-0.2,1.5,lm],[-0.05,-0.5,1.9,lm]].forEach(function(r){var b=new T.Mesh(new T.BoxGeometry(r[2],0.13,0.05),r[3]);b.position.set(r[0],r[1],0.1);b.userData.id=n.id;g.add(b);pick.push(b)});
      g.rotation.y=0.35; reg(n,g,mats,1,0.95);
    }
    function anchor(n,pos,top){var g=new T.Group();g.position.copy(pos);world.add(g);reg(n,g,[],1,top||0)}

    var hubPos={src:new T.Vector3(-15,0.2,0.5),onto:new T.Vector3(0,0.2,0),portal:new T.Vector3(11.5,-5.2,1.5),mcp:new T.Vector3(11.5,5.4,-1.2)};
    cluster(byId.src,hubPos.src,52,'src'); cluster(byId.onto,hubPos.onto,70,'onto'); cluster(byId.portal,hubPos.portal,42,'portal'); cluster(byId.mcp,hubPos.mcp,42,'mcp');
    var OFF={activ:[-3.4,5.2,-1],sol:[1.0,5.6,-2],otype:[4.6,3.6,-1],fields:[-5.2,1.4,1.5],integ:[5.4,0.4,1],cust:[-4.6,-3.0,1.5],team:[-0.6,-5.2,1.5],decis:[3.6,-3.8,1.5],openq:[-2.6,-0.9,4]};
    var OFP={cat:[-3.4,-3.0,1.5],xray:[-0.6,-4.6,1.5],rb:[3.4,-3.4,1.2],bpmn:[4.6,0.4,1],plans:[3.2,3.0,-0.5],exp:[-3.6,1.2,1.5]};
    var OFM={remote:[-3.2,3.0,-1],methods:[0.8,4.6,-1.5],agents:[4.2,2.4,0],tasks:[4.2,-1.8,1],clients:[-3.4,-1.6,1.5]};
    byId.onto.kids.forEach(function(id){var o=OFF[id];cluster(byId[id],hubPos.onto.clone().add(new T.Vector3(o[0],o[1],o[2])),15+Math.floor(rnd()*7),'onto')});
    byId.portal.kids.forEach(function(id){var o=OFP[id];cluster(byId[id],hubPos.portal.clone().add(new T.Vector3(o[0],o[1],o[2])),14+Math.floor(rnd()*7),'portal')});
    byId.mcp.kids.forEach(function(id){var o=OFM[id];cluster(byId[id],hubPos.mcp.clone().add(new T.Vector3(o[0],o[1],o[2])),14+Math.floor(rnd()*7),'mcp')});
    var OFS={s_code:[-2.4,5.0,-1],s_conf:[1.8,5.4,-2],s_integ:[4.0,2.4,0],s_crm:[-4.6,1.8,1],s_meet:[-4.4,-2.6,1.5],s_mail:[-1.4,-5.2,1.5],s_docs:[2.6,-4.4,1.5],s_sheets:[4.2,-1.0,1.2]};
    byId.src.kids.forEach(function(id){var o=OFS[id];cluster(byId[id],hubPos.src.clone().add(new T.Vector3(o[0],o[1],o[2])),14+Math.floor(rnd()*7),'src')});

    var lineMat=new T.LineBasicMaterial({color:0xdcd2ff,transparent:true,opacity:0.5});
    var flowMat=new T.LineBasicMaterial({color:0xb48cff,transparent:true,opacity:0.6});
    var curves=[];
    function link(a,b,bend,mat,flow){var A=nodes[a].g.position,B=nodes[b].g.position;var mid=A.clone().lerp(B,0.5);mid.y+=bend;mid.z+=Math.abs(bend)*0.5;
      var cv=new T.CatmullRomCurve3([A.clone(),mid,B.clone()]);world.add(new T.Line(new T.BufferGeometry().setFromPoints(cv.getPoints(56)),mat||lineMat)); if(flow) curves.push(cv); return cv}
    ['onto','portal','mcp'].forEach(function(h){byId[h].kids.forEach(function(k,i){link(h,k,(i%2?-1:1)*0.7)})});
    byId.src.kids.forEach(function(k,i){link(k,'src',(i%2?-1:1)*0.7,flowMat,true)}); link('src','onto',1.4,flowMat,true); link('src','onto',-1.4,flowMat,true);
    link('onto','portal',-1.6,flowMat,true); link('onto','mcp',1.6,flowMat,true);
    link('decis','s_meet',-2.0); link('activ','s_code',1.0);
    // trace-back loop (green, dashed)
    var traceMat=new T.LineDashedMaterial({color:0x3fcf9b,dashSize:0.45,gapSize:0.35,transparent:true,opacity:0.9,toneMapped:false,fog:false});
    var tc=new T.CatmullRomCurve3([hubPos.mcp.clone().add(new T.Vector3(5.5,0,0)),new T.Vector3(18.5,-4,1),hubPos.portal.clone().add(new T.Vector3(4,-6,1)),new T.Vector3(0,-12.2,2),new T.Vector3(-12,-11.6,1.5),new T.Vector3(-16.5,-6.6,1.2)]);
    var tl=new T.Line(new T.BufferGeometry().setFromPoints(tc.getPoints(160)),traceMat); tl.computeLineDistances(); world.add(tl);
    anchor(byId.trace,new T.Vector3(-2.5,-12.3,2),0);
    // moving packets on source → ontology → outputs
    var pkG=new T.SphereGeometry(0.14,12,10), pkM=new T.MeshBasicMaterial({color:0xffffff}), packets=[];
    curves.forEach(function(cv,i){var m=new T.Mesh(pkG,pkM);world.add(m);packets.push({m:m,cv:cv,o:i*0.13})});

    api={mark:function(sel,hov,fam){Object.keys(nodes).forEach(function(id){var nd=nodes[id];var on=id===sel||id===hov;var dimm=fam&&fam.indexOf(id)<0;
      nd.target=on?1.12:1; nd.mats.forEach(function(o){o.m.opacity=dimm?0.3:0.95; if(on){o.m.emissive.set(o.acc?0xffffff:0x7a2fff);o.m.emissiveIntensity=o.acc?0.6:0.4}else{o.m.emissive.copy(o.base);o.m.emissiveIntensity=o.bi}})});
      traceMat.opacity=(sel==='trace'||hov==='trace')?1:(fam?0.35:0.9); traceMat.linewidth=1}};

    var yaw=0,pitch=0.16,tYaw=0,tPitch=0.16,drag=false,px=0,py=0,moved=0,auto=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dist=48, look=new T.Vector3(-1.6,0.9,0);
    canvas.addEventListener('pointerdown',function(e){drag=true;moved=0;px=e.clientX;py=e.clientY;canvas.classList.add('drag');canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',function(e){
      if(drag){var dx=e.clientX-px,dy=e.clientY-py;moved+=Math.abs(dx)+Math.abs(dy);px=e.clientX;py=e.clientY;tYaw=Math.max(-0.7,Math.min(0.7,tYaw+dx*0.006));tPitch=Math.max(-0.05,Math.min(0.55,tPitch+dy*0.004));auto=false}
      else{var id=hit(e);if(id!==hovered){hover(id)} canvas.style.cursor=id?'pointer':''}
    });
    canvas.addEventListener('pointerup',function(e){drag=false;canvas.classList.remove('drag');if(moved<6){select(hit(e)||null)}});
    canvas.addEventListener('pointerleave',function(){if(!drag&&hovered)hover(null)});
    var ray=new T.Raycaster(), mv=new T.Vector2();
    function hit(e){var r=canvas.getBoundingClientRect();mv.x=((e.clientX-r.left)/r.width)*2-1;mv.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(mv,cam);var h=ray.intersectObjects(pick,false);return h.length?h[0].object.userData.id:null}

    var W=0,H=0,v=new T.Vector3(),t0=performance.now(),visible=true;
    function size(){var w=canvas.clientWidth,h=canvas.clientHeight;if(w!==W||h!==H){W=w;H=h;renderer.setSize(w,h,false);cam.aspect=w/h;var need=41/(0.65*cam.aspect);dist=Math.max(44,Math.min(90,need));scene.fog.near=dist+4;scene.fog.far=dist+36;cam.updateProjectionMatrix()}}
    new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(canvas);
    function frame(now){
      requestAnimationFrame(frame); if(!visible) return; size();
      var t=Math.max(0,(now-t0)/1000); if(auto){tYaw=Math.sin(t*0.12)*0.28}
      yaw+=(tYaw-yaw)*0.06; pitch+=(tPitch-pitch)*0.06;
      cam.position.set(look.x+Math.sin(yaw)*dist*Math.cos(pitch),look.y+Math.sin(pitch)*dist+1.5,Math.cos(yaw)*dist*Math.cos(pitch)); cam.lookAt(look);
      Object.keys(nodes).forEach(function(id){var nd=nodes[id];if(!nd.mats.length)return;var sc=nd.g.scale.x/nd.s;sc+=((nd.target||1)-sc)*0.12;nd.g.scale.setScalar(nd.s*sc);
        if(auto){nd.g.rotation.y=Math.sin(t*0.25+nd.phase)*0.18}});
      packets.forEach(function(p){var u=((t*0.18+p.o)%1);p.m.position.copy(p.cv.getPoint(u))});
      renderer.render(scene,cam);
      var narrow=W<560;
      N.forEach(function(n){var nd=nodes[n.id];v.copy(nd.g.position);v.y+=nd.top+0.5;world.localToWorld(v);v.project(cam);
        if(!n.w){n.w=n.tagEl.offsetWidth||80;n.h=n.tagEl.offsetHeight||26}
        var hw=n.w/2+6; n.x=Math.max(hw,Math.min(W-hw,(v.x*0.5+0.5)*W)); n.y=Math.max(n.h+6,Math.min(H-4,(-v.y*0.5+0.5)*H)); n.vis=v.z<1&&(!narrow||n.hub)});
      for(var it=0;it<5;it++){for(var i=0;i<N.length;i++){for(var j=i+1;j<N.length;j++){var A=N[i],B=N[j]; if(!A.vis||!B.vis) continue;
        var ox=(A.w+B.w)/2+5-Math.abs(A.x-B.x), oy=(A.h+B.h)/2+3-Math.abs(A.y-B.y);
        if(ox>0&&oy>0){var up=A.y<B.y, half=oy/2+1; if(A.hub&&!B.hub){B.y+=up?oy:-oy}else if(B.hub&&!A.hub){A.y+=up?-oy:oy}else{A.y+=up?-half:half;B.y+=up?half:-half}}}}}
      N.forEach(function(n){n.tagEl.style.transform='translate('+(n.x-n.w/2).toFixed(1)+'px,'+(n.y-n.h).toFixed(1)+'px)'; n.tagEl.style.visibility=n.vis?'visible':'hidden'});
    }
    requestAnimationFrame(frame); refresh();
    }catch(err){fail()}
  }
})();

(function(){var b=document.querySelector('#blog .blog');if(!b)return;var pv=document.querySelector('#blog .bnav.prev'),nx=document.querySelector('#blog .bnav.next');
 function st(){var m=b.scrollWidth-b.clientWidth-2;pv.disabled=b.scrollLeft<=2;nx.disabled=b.scrollLeft>=m}
 function go(d){var c=b.querySelector('.post');var w=c?c.getBoundingClientRect().width+22:300;b.scrollBy({left:d*w*Math.max(1,Math.floor(b.clientWidth/w)),behavior:'smooth'})}
 pv.addEventListener('click',function(){go(-1)});nx.addEventListener('click',function(){go(1)});b.addEventListener('scroll',function(){clearTimeout(b._t);b._t=setTimeout(st,60)},{passive:true});addEventListener('resize',st);st();})();

(function(){var h=document.getElementById('npHdr');if(!h)return;
 h.querySelectorAll('.np-dd').forEach(function(d){var b=d.querySelector('.np-tg');b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');h.querySelectorAll('.np-dd.open').forEach(function(x){x.classList.remove('open');x.querySelector('.np-tg').setAttribute('aria-expanded','false')});if(o){d.classList.add('open');b.setAttribute('aria-expanded','true')}})});
 document.addEventListener('click',function(e){if(!h.contains(e.target))h.querySelectorAll('.np-dd.open').forEach(function(x){x.classList.remove('open')})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){h.querySelectorAll('.np-dd.open').forEach(function(x){x.classList.remove('open')});h.classList.remove('open')}});
 var bg=h.querySelector('.np-burger');bg.addEventListener('click',function(){var o=h.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
 h.querySelectorAll('.np-panel a, a.np-top').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');h.querySelectorAll('.np-dd.open').forEach(function(x){x.classList.remove('open')})})});
})();
(function(){var v=document.getElementById('natlasVideo');if(!v)return;var s=v.closest('.vid');if(!s)return;var b=s.querySelector('.vid-play');if(!b)return;
 b.addEventListener('click',function(){v.play();});v.addEventListener('play',function(){s.classList.add('playing')});v.addEventListener('ended',function(){s.classList.remove('playing')});})();
