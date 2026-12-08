import { QuartzComponent } from "../../types"
import PrimeAuth from "../PrimeAuth"

const css = String.raw`
.fr select{font:inherit;background:#102f35;color:#daf9f2;min-height:44px;border:1px solid #bb94ff;border-radius:6px;padding:8px;max-width:100%}.fr label{display:flex;flex-direction:column;gap:6px;font-size:12px}.fr-test-banner{border:2px solid #ffcb70;color:#ffcb70;padding:12px;background:#352f16}

.fr{--cyan:#69f9e1;--violet:#bb94ff;--amber:#ffcb70;--red:#ff657c;background:#030e19;color:#daf9f2;font-family:var(--codeFont,monospace);padding:18px;min-height:75vh;position:relative;isolation:isolate;overflow:hidden}.fr *{box-sizing:border-box}.fr [hidden]{display:none!important}.fr:before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 3px,#67ffd908 3px 4px);z-index:-1}.fr-rain{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:.12;z-index:-1;display:flex;justify-content:space-around}.fr-rain span{writing-mode:vertical-rl;color:#74ff98;letter-spacing:12px;animation:fr-fall 18s linear infinite;transform:translateY(-100%)}.fr-rain span:nth-child(2n){animation-delay:-7s}.fr-rain span:nth-child(3n){animation-delay:-13s}@keyframes fr-fall{to{transform:translateY(120vh)}}.fr-wrap{max-width:1000px;margin:auto}.fr h2{font-size:clamp(23px,5vw,38px);color:#dffff3;text-shadow:0 0 25px #5bffd34d;margin:10px 0}.fr h3{font-size:15px;color:var(--cyan);margin:0 0 12px}.fr p{font-size:12px;line-height:1.7}.fr small{font-size:11px;color:#a4c9c9}.fr-kicker{color:var(--cyan);font-size:11px;letter-spacing:.12em}.fr-panel{background:#0b1c2de8;border:1px solid #285064;border-radius:10px;padding:16px;margin:12px 0;box-shadow:inset 0 1px 0 #ffffff08}.fr-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.fr-summary>div{border:1px solid #275264;padding:12px;background:#061725}.fr-summary strong{display:block;font-size:22px;color:var(--cyan)}.fr-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px}.fr button{font:inherit;cursor:pointer;min-height:44px;color:var(--cyan);border:1px solid #35796e;background:#102f35;border-radius:6px;padding:10px}.fr button:hover{background:#18504a}.fr button:disabled{opacity:.55;cursor:default}.fr button:focus-visible{outline:3px solid var(--violet);outline-offset:2px}.fr-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:14px 0}.fr-grid button{position:relative;aspect-ratio:1;padding:0;min-height:44px;min-width:0;background:#06121e;border-color:#2a4054;touch-action:manipulation}.fr-grid svg{width:100%;height:100%;display:block}.fr-grid button[data-live="true"]{border-color:var(--cyan);box-shadow:0 0 12px #69f9e120;background:#10372f}.fr-grid button[data-lock="true"]{border-style:dashed;border-color:var(--amber)}.fr-grid button[data-broken="true"]{border-color:var(--red);background:#351323}.fr-grid em{position:absolute;bottom:2px;right:3px;font:9px monospace;color:#c6d9df}.fr-grid b{position:absolute;top:2px;right:3px;font-size:10px;color:var(--amber)}.fr-grid button[data-selected="true"]{outline:2px solid var(--violet);outline-offset:1px}.fr:has(.prime-auth__panel:not([hidden])){overflow:visible}.fr-circuit{padding:12px 0;border-bottom:1px solid #274252;display:grid;grid-template-columns:1fr auto;gap:6px}.fr-circuit strong{font-size:12px}.fr-circuit small{display:block;margin-top:5px}.fr-circuit meter{width:100%;height:13px;grid-column:1/-1}.fr-circuit meter::-webkit-meter-bar{background:#142631;border:0}.fr-circuit meter::-webkit-meter-optimum-value{background:#69f9e1}.fr-circuit meter::-webkit-meter-suboptimum-value{background:#ffcb70}.fr-circuit meter::-webkit-meter-even-less-good-value{background:#ff657c}.fr-diagnosis{border-left:3px solid var(--violet);padding:10px;background:#17203b;line-height:1.65;font-size:12px;margin:10px 0}.fr-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.fr-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:10px}.fr-progress span{border:1px solid #365269;font-size:11px;text-align:center;padding:10px 2px}.fr-progress span[data-done="true"]{color:var(--cyan);border-color:var(--cyan);background:#0c352f}.fr-error{color:#ffcb70;min-height:24px;font-size:12px;line-height:1.6}.fr-log{max-height:180px;overflow:auto;white-space:pre-wrap;font-size:11px;color:#96d3b6;background:#030c13;padding:12px}.fr-status{color:var(--amber)}.fr legend{font-size:11px}.fr-dm details{padding:12px;border:1px solid #38556a;margin:8px 0}.fr-dm summary{cursor:pointer;min-height:44px;color:var(--violet)}.fr-source{display:flex;justify-content:space-between;font-size:11px;color:var(--cyan)}@media(max-width:720px){.fr-layout{grid-template-columns:1fr}.fr{padding:10px}.fr-summary>div{padding:9px 5px}.fr-summary strong{font-size:18px}.fr-panel{padding:12px}}@media(prefers-reduced-motion:reduce){.fr-rain{display:none}.fr *{animation:none!important}}
.fr-columns{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}.fr-columns button{padding:8px 2px;font-size:9px;line-height:1.6;min-height:65px;overflow-wrap:anywhere}.fr-columns button[data-off="true"]{border-color:var(--amber);color:var(--amber);background:#352f16}.fr-grid{margin-top:5px}.fr-grid button[data-lock="true"]{border-style:solid;border-color:#476074}.fr-grid button[data-free="true"]{border-color:var(--amber);border-style:dashed}.fr-grid button[data-endpoint="true"]{outline:2px solid var(--violet);outline-offset:0}.fr-grid .fr-marker{left:3px;right:auto;color:var(--violet);font-size:12px}.fr-phase-track{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.fr-phase-track span{font-size:11px;border:1px solid #385269;padding:10px}.fr-phase-track span[data-current="true"]{border-color:var(--violet);color:var(--violet)}.fr-phase-track span[data-done="true"]{border-color:var(--cyan);color:var(--cyan)}.fr-checkpoints{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;margin:12px 0}.fr-checkpoints span{padding:7px;border:1px solid #46606d;color:#aac0cf}.fr-checkpoints span[data-live="true"]{color:var(--cyan);border-color:var(--cyan)}.fr-source{padding:10px;background:#1e2440;border-left:3px solid var(--violet);font-size:12px;line-height:1.6}.fr-source--target{justify-content:flex-end;border-left:0;border-right:3px solid var(--violet)}.fr-goal{font-size:14px!important;color:var(--violet)}
/* Eén raster over de volle breedte, ook bij een brede mobiele viewport. */
.fr-layout{grid-template-columns:minmax(0,1fr);gap:0}.fr-wrap{max-width:760px}.fr-puzzle{padding:10px}.fr-controls{margin-top:0;padding:10px}.fr-grid{gap:5px}.fr-columns button{min-height:70px;font-size:10px}.fr-checkpoints{margin:6px 0;gap:6px}.fr-checkpoints span{padding:4px 8px}.fr-diagnosis{margin:5px 0;padding:6px;font-size:11px}.fr-phase-track{margin:6px 0;gap:4px}.fr-phase-track span{padding:6px}.fr[data-playing="true"] .fr-summary,.fr[data-playing="true"] .fr-progress{display:none}.fr[data-playing="true"] h2{font-size:24px;margin:4px 0}.fr-status{margin:4px 0;font-size:10px!important}.fr-error{min-height:0;margin:4px 0;font-size:11px}.fr-test-banner{padding:6px;margin:6px 0!important}.fr-controls>strong{font-size:12px}.fr-controls>p{margin:5px 0}.fr-controls>[data-fr-complete]{width:100%}.fr-grid .fr-marker{font-size:clamp(8px,2vw,12px)}

/* Mobiele bediening: status, actie en vorm werken ook zonder kleur. */
.fr{--cyan:#80ddff;--violet:#d7e8f3;--amber:#ffd078;--red:#ff6878;background:#081018;color:#e6eff5;padding:8px}.fr-wrap{width:100%;max-width:600px;min-width:0}.fr button{touch-action:manipulation;color:#d8eeff;background:#142536;border-color:#59748c}.fr button:hover{background:#21394c}.fr select{border-color:#718ca0}.fr-rain span{color:#80ddff}.fr-panel{background:#101c28;border-color:#334757}.fr-grid{gap:4px}.fr-grid button{background:#111e2a;min-height:44px;border:1px solid #526576}.fr-grid button[data-live="true"]{background:#102d42;border-color:#80ddff;box-shadow:inset 0 0 15px #80ddff18}.fr-grid button[data-lock="true"]{border-color:#526576;background-image:repeating-linear-gradient(135deg,transparent 0 10px,#b9cee408 10px 12px)}.fr-grid button[data-free="true"]{border:2px solid #ffd078;background-color:#30281b;background-image:none}.fr-grid button[data-free="true"][data-live="true"]{background-color:#243544}.fr-grid button[data-broken="true"]{border:1px solid #ff6878;background:#351b24}.fr-grid button[data-endpoint="true"]{outline:1px solid #d7e8f3;outline-offset:0}.fr-grid button[data-selected="true"]{outline:2px solid white;outline-offset:-3px}.fr-grid .fr-marker{color:#e6eff5;font-size:clamp(8px,2.1vw,12px)}.fr-grid b:not(.fr-marker){font-size:14px}.fr-columns{gap:4px}.fr-columns button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:7px 1px;line-height:1.1;background:#1b2936;border:1px solid #718596;min-width:0;min-height:100px;font-size:clamp(9px,2.3vw,12px);border-radius:6px}.fr-columns button[data-off="true"]{border:2px solid #ffd078;background:#3b2c16;color:#ffe5b5}.fr-columns button strong{font-size:clamp(8px,2.1vw,11px)}.fr-columns button small{font-size:10px;color:inherit}.fr-switch-state{font-weight:700}.fr-switch-action{font-size:10px;border-radius:3px;background:#081018;padding:5px 2px;width:95%;color:inherit}.fr-clock{font-variant-numeric:tabular-nums;min-height:12px}.fr button:disabled{opacity:.55}.fr-columns button[data-off="true"]:disabled{border-style:dashed}.fr-play-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.fr-play-head h3{margin:0;font-size:12px}.fr-play-head button{font-size:12px;padding:8px;white-space:nowrap}.fr-objective{font-size:12px!important;margin:6px 0;color:#d7e8f3}.fr-phase-track span{font-size:10px}.fr-controls{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.fr-controls>strong{flex:1}.fr-controls>[data-fr-complete]{flex-basis:100%}.fr-info{position:fixed;inset:0;margin:auto;width:min(92vw,420px);max-height:85dvh;overflow:auto;background:#101c28;color:#e6eff5;border:1px solid #80ddff;border-radius:14px;padding:16px;box-sizing:border-box;overscroll-behavior:contain}.fr-info::backdrop{background:#02070dcc}.fr-info header{display:flex;align-items:center;justify-content:space-between;gap:12px}.fr-info header h3{margin:0}.fr-info p{font-size:14px;line-height:1.5;margin:14px 0}.fr-info>button{width:100%}.fr[data-playing="true"] .fr-status{display:none}.fr-diagnosis{background:#192b3a;border-color:#80ddff}.fr-phase-track span[data-current="true"]{border-color:#d7e8f3;color:#d7e8f3}.fr-phase-track span[data-done="true"]{color:#80ddff;border-color:#80ddff;background:#102d42}

.fr-replay{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0;color:#80ddff;font-size:12px}.fr-replay button{min-height:44px;font-size:12px;padding:8px 12px}

`

export const interactiveAfterDOMLoaded = String.raw`
;(() => {
 if(window.__frostgaleReplay20261208)return;window.__frostgaleReplay20261208=true;
 const labels={lumi:'Lumi',clav:'Clavator',dakka:'Dakka',venn:'Venn'};
 const phases=['Aanvoer','Verdeelnet','Zender'];
 const base=[[0,2],[0,1],[0,1,3]],coords=[[50,0],[100,50],[50,100],[0,50]];
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function mount(root){
  if(root.dataset.mounted)return;root.dataset.mounted='1';
  let data=null,busy=false,authVersion=0,selected=null,disposed=false,polling=false,testMode=false,testPlayer='lumi',canTest=false,testPhase=null,replayMode=false,roleKnown=false;
  const endpoint=()=>replayMode?'/api/frostgale/play':testMode?'/api/frostgale/test?player='+encodeURIComponent(testPlayer):'/api/frostgale';
  const q=s=>root.querySelector(s),msg=q('[data-fr-error]');
  const unlocked=p=>p.circuits.filter(on=>!on).length;
  function view(){
   if(!data)return;
   if(!testMode)canTest=!!data.dm;
   q('[data-fr-test-controls]').hidden=!canTest;
   q('[data-fr-test-options]').hidden=!testMode;
   q('[data-fr-test-banner]').hidden=!testMode;
   q('[data-fr-test-open]').textContent=testMode?'TERUG NAAR RELAYBEHEER':'OPEN TESTCONSOLE';
   q('[data-fr-test-player]').value=testPlayer;
   ['open','player','phase','load','pause'].forEach(k=>q('[data-fr-test-'+k+']').disabled=busy);
   q('[data-fr-test-phase]').value=String(testPhase??data.puzzle?.phase??0);
   q('[data-fr-test-pause]').textContent=data.paused?'HERVAT TESTTIMERS':'PAUZEER TESTTIMERS';
   q('[data-fr-replay]').hidden=!data.replayMode;
   q('[data-fr-restart]').disabled=busy;
   q('[data-fr-content]').hidden=false;
   q('[data-fr-upgrade]').hidden=!data.needsUpgrade;
   q('[data-fr-upgrade-button]').hidden=!data.dm;
   q('[data-fr-main]').hidden=!!data.needsUpgrade;
   if(data.needsUpgrade)return;
   q('[data-fr-not-started]').hidden=data.started||data.dm;
   q('[data-fr-readiness]').textContent=data.readiness+'/4';
   q('[data-fr-relay]').textContent=data.online?'ONLINE':data.readiness===4?'GEREED':'OFFLINE';
   q('[data-fr-signal]').textContent=data.online&&data.archiveSignalLost===false?'HERSTELD':'GEEN SIGNAAL';
   q('[data-fr-pause]').textContent=data.paused?'TIMERS GEPAUZEERD':'ONDERHOUDSCONSOLE ACTIEF';
   q('[data-fr-progress]').innerHTML=data.progress.map(p=>'<span data-done="'+p.completed+'">'+labels[p.player]+'<br>'+(p.completed?'Gereed':p.waiting?'Wacht op event':'Fase '+(p.phase+1))+'</span>').join('');
   root.dataset.playing=String(!!data.puzzle);
   q('[data-fr-player]').hidden=!data.puzzle;q('[data-fr-dm]').hidden=!data.dm;
   const p=data.puzzle;
   if(p){
    const a=p.analysis,cfg=p.config,locked=data.paused||p.completed||p.waiting||data.online;
    q('[data-fr-name]').textContent=labels[data.player]+' // FASE '+(p.phase+1)+' VAN 3';
    q('[data-fr-phase-name]').textContent=cfg.phaseName;
    q('[data-fr-goal]').textContent=cfg.goal;
    q('[data-fr-waiting]').hidden=!p.waiting;
    q('[data-fr-wait-text]').textContent=p.phase===0?'AANVOER HERSTELD — externe beveiliging reageert niet. Handmatige interventie vereist bij verdeelstation F-02.':'VERDEELNET HERSTELD — externe antennekoppeling geblokkeerd. Handmatige interventie vereist aan de zendtoren.';
    q('[data-fr-wait-progress]').textContent=data.encounter.waiting.length+'/4 klaar · Wacht op de Architect';
    q('[data-fr-free]').textContent=p.phase===2?'ϟ '+p.free+'/3 vermogen vrij':unlocked(p)+'/2 kolommen vrij';
    q('[data-fr-objective]').textContent=p.phase===2?'Verbind de zender · Houd 3 vermogen vrij':'Verbind de route · Zet daarna alles AAN';
    q('[data-fr-phase-track]').innerHTML=phases.map((name,i)=>'<span data-current="'+(i===p.phase)+'" data-done="'+(i<p.phase||p.completed||i===p.phase&&p.waiting)+'">'+(i+1)+' · '+name+'</span>').join('');
    q('[data-fr-columns]').innerHTML=data.circuits.map((c,k)=>{
     const on=p.circuits[k],seconds=Math.ceil(p.conditions[k]*c.decay/100);
     return '<button type="button" data-circuit="'+c.id+'" data-off="'+!on+'" aria-pressed="'+!on+'" '+(busy||locked||on&&unlocked(p)>=2?'disabled':'')+' aria-label="'+esc(c.short)+': '+(on?'vergrendeld, tik om vrij te schakelen':'draaibaar, tik om aan te zetten')+'"><span class="fr-switch-state">'+(on?'🔒 VAST':'↻ VRIJ')+'</span><strong>'+esc(c.short)+'</strong><span class="fr-switch-action">'+(on?'ZET UIT':'ZET AAN')+'</span><small>'+Math.round(p.conditions[k])+'% · ϟ'+c.pu+'</small><span class="fr-clock">'+(!on?seconds+'s':'—')+'</span></button>';
    }).join('');
    q('[data-fr-grid]').innerHTML=cfg.cells.map((c,i)=>{
     const live=a.active.includes(i),bad=c.damaged,col=i%5,lock=p.circuits[col]||locked;
     const color=bad?'#ff6878':live?'#80ddff':lock?'#7f96a8':'#ffe0a0';
     const ps=base[c.shape].map(d=>(d+p.rotations[i])%4);
     const pipes=ps.map(d=>'<line x1="50" y1="50" x2="'+coords[d][0]+'" y2="'+coords[d][1]+'" stroke="'+color+'" stroke-width="10"/>').join('');
     const breaks=a.breaks.filter(b=>b.i===i).map(b=>'<circle cx="'+(50+(coords[b.d][0]-50)*.8)+'" cy="'+(50+(coords[b.d][1]-50)*.8)+'" r="6" fill="#ffcb70"/>').join('');
     const point=cfg.checkpoints.indexOf(i),marker=i===cfg.source?'→ IN':i===cfg.target?'UIT →':point>=0?'◆ '+String.fromCharCode(65+point):'';
     return '<button type="button" data-cell="'+i+'" data-live="'+live+'" data-lock="'+lock+'" data-free="'+(!lock&&!bad)+'" data-broken="'+bad+'" data-endpoint="'+(i===cfg.source||i===cfg.target)+'" data-selected="'+(selected===i)+'" aria-label="Knooppunt J-'+(i+1)+', kolom '+(col+1)+', '+(bad?'beschadigd':lock?'vergrendeld':'draaibaar')+'"><svg viewBox="0 0 100 100" aria-hidden="true">'+pipes+'<circle cx="50" cy="50" r="7" fill="'+color+'"/>'+breaks+(bad?'<path d="M30 30L70 70M70 30L30 70" stroke="#ff657c" stroke-width="5"/>':'')+'</svg><b class="fr-marker">'+marker+'</b><b>'+(bad?'×':lock?'🔒':'↻')+'</b><em>J-'+(i+1)+'</em></button>';
    }).join('');
    q('[data-fr-checkpoints]').innerHTML=cfg.checkpoints.map((i,k)=>'<span data-live="'+a.checkpoints[k]+'">◆ '+String.fromCharCode(65+k)+(a.checkpoints[k]?' ✓':'')+'</span>').join('');
    q('[data-fr-circuits]').innerHTML='';
    q('[data-fr-route]').textContent=a.valid?'✓ Route verbonden':a.faults.length?'⚠ Leidingbreuk onder spanning':'';
    q('[data-fr-route]').hidden=!a.valid&&!a.faults.length;
    const detail=q('[data-fr-detail]'),unlock=q('[data-fr-unlock]');unlock.hidden=true;detail.hidden=selected===null;
    if(selected!==null){
     const c=cfg.cells[selected],k=selected%5;
     detail.textContent='J-'+(selected+1)+' · '+(c.damaged?'Breuk':locked?'Vergrendeld':p.circuits[k]?'Kolom '+(k+1)+' staat AAN':'90° gedraaid');
     if(p.circuits[k]&&!c.damaged&&!locked){unlock.hidden=false;unlock.dataset.circuit=data.circuits[k].id;unlock.textContent='SCHAKEL KOLOM '+(k+1)+' VRIJ';unlock.disabled=busy||unlocked(p)>=2;}
    }else detail.textContent='Tik op een tegel. Is de kolom vergrendeld? Schakel boven het raster het bijbehorende circuit UIT.';
    const restored=p.circuits.every(Boolean);
    q('[data-fr-requirements]').textContent=p.waiting?'Wacht op de Architect':p.completed?'✓ Gereed':p.phase<2?(restored?'':'Zet alle circuits AAN'):(p.free<3?'Nog '+(3-p.free)+' vermogen nodig':'Vermogen beschikbaar');
    q('[data-fr-complete]').disabled=busy||locked||!a.valid||(p.phase<2?!restored:p.free<3);
    q('[data-fr-complete]').textContent=p.waiting?'WACHT OP ARCHITECT':p.completed?'GEREED':p.phase<2?'BEVESTIG REPARATIE':'BEVESTIG STROOMVERDELING';
   }
   if(data.dm){
    const gate=data.encounter;
    q('[data-fr-encounter-title]').textContent=gate.phase<0?'SESSIESTART — CONSOLE NOG VERGRENDELD':gate.phase===0?'TUSSENMOMENT 1 — VERDEELSTATION F-02':gate.phase===1?'TUSSENMOMENT 2 — EXTERNE ANTENNEKOPPELING':'ALLE VERHAALBLOKKADES VRIJGEGEVEN';
    q('[data-fr-encounter-status]').textContent=gate.phase<0?'Spelers kunnen inloggen, maar krijgen nog geen matrix. Geef fase 1 vrij zodra de sessie begint.':gate.nextPhase===null?'Laat de spelers de eindfase voltooien.':gate.waiting.length+'/4 spelers klaar. '+(gate.ready?'Speel de gezamenlijke scène. Geef daarna de volgende fase vrij.':'Wacht totdat alle vier deze fase hebben afgerond.');
    const release=q('[data-fr-release]');release.hidden=gate.nextPhase===null;release.disabled=busy||!gate.ready;release.dataset.phase=gate.nextPhase;release.textContent='GEEF FASE '+(gate.nextPhase+1)+' VRIJ';
    const openPanels=[...q('[data-fr-dm-list]').querySelectorAll('details')].map(d=>d.open);
    q('[data-fr-dm-list]').innerHTML=data.overview.map(p=>'<details><summary>'+labels[p.player]+' · Fase '+(p.phase+1)+'/3 · '+(p.completed?'GEREED':p.waiting?'WACHT OP EXTERNE INTERVENTIE':'IN UITVOERING')+'</summary><p>'+p.analysis.active.length+'/30 knooppunten onder spanning · '+(p.analysis.valid?'Route verbonden':'Route onderbroken')+' · '+p.free+' PU vrij</p>'+data.circuits.map((c,k)=>'<p>Kolom '+(k+1)+' · '+esc(c.short)+': '+Math.round(p.conditions[k])+'% · '+(p.circuits[k]?'AAN / VERGRENDELD':'UIT / ONDERHOUD')+'</p>').join('')+'<pre class="fr-log">'+esc(p.incidents.length?p.incidents.map(e=>new Date(e.at).toLocaleString('nl-NL')+' · Fase '+(e.phase+1)+' · '+e.message).join('\n'):'Geen kritieke incidenten geregistreerd.')+'</pre><button data-reset="'+p.player+'">Reset '+labels[p.player]+'</button></details>').join('');
    q('[data-fr-dm-list]').querySelectorAll('details').forEach((d,i)=>d.open=!!openPanels[i]);
    q('[data-fr-pause-btn]').textContent=data.paused?'HERVAT TIMERS':'PAUZEER TIMERS';
    const connection=q('[data-fr-connection]'),connected=data.online&&data.archiveSignalLost===false;connection.dataset.connected=String(connected);connection.textContent=connected?'VERBREEK VERBINDING':'HERSTEL VERBINDING';connection.disabled=busy;
    q('[data-fr-connection-status]').textContent=connected?'Verbinding online':'Verbinding offline';
   }
  }
  async function refresh(){if(disposed||busy||polling)return;polling=true;const version=authVersion;try{
   if(!roleKnown){
    const authResponse=await fetch('/api/auth/me',{credentials:'same-origin',cache:'no-store'}),authData=await authResponse.json();
    if(disposed||version!==authVersion)return;
    if(!authResponse.ok||!authData.authenticated){data=null;q('[data-fr-content]').hidden=true;msg.textContent='Log in om te spelen.';return;}
    replayMode=authData.user?.role!=='architect';roleKnown=true;
   }
   const r=await fetch(endpoint(),{credentials:'same-origin',cache:'no-store'});const d=await r.json();if(disposed||version!==authVersion)return;if(!r.ok){data=null;q('[data-fr-content]').hidden=true;msg.textContent=d.error;return;}if(!data||d.revision>=data.revision)data=d;view();}catch{if(!disposed)msg.textContent='Geen verbinding. Wijzigingen gelden pas na serverbevestiging.';}finally{polling=false;}}
  async function send(action,extra={}){if(busy||!data)return;const version=authVersion;busy=true;view();try{const r=await fetch(endpoint(),{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,phase:data.puzzle?.phase,runId:data.runId,requestId:crypto.randomUUID(),...extra})});const d=await r.json();if(disposed||version!==authVersion)return;if(!r.ok)throw Error(d.error);data=d;if(['advance','testPhase'].includes(action))testPhase=null;if(action==='advance'||action==='upgrade'||action==='testPhase'||action==='restart')selected=null;msg.textContent='✓ '+({rotate:'Tegel gedraaid',toggle:'Schakelstand opgeslagen',advance:'Kalibratie opgeslagen. Controleer de fase-status.' ,restart:'Nieuw spel gestart.',connection:'Verbindingsstatus opgeslagen.',release:'Externe interventie bevestigd. Volgende fase voor alle spelers vrijgegeven.',complete:'Alle fases voltooid. Reserve gebufferd.',initialize:'Frostgale Relay online. Tabletsignaal hersteld.',pause:'Timers gepauzeerd',resume:'Timers hervat',reset:'Subsystem gereset',resetAll:'Relay gereset',upgrade:'Nieuwe puzzelversie actief. De console is vergrendeld totdat de Architect fase 1 vrijgeeft.'}[action]||'Toestand bijgewerkt');}catch(e){if(!disposed)msg.textContent=e.message;}finally{busy=false;if(!disposed){view();await refresh();}}}
  const clickHandler=e=>{const b=e.target.closest('button');if(!b||!root.contains(b)||busy||!data)return;
   if(b.hasAttribute('data-fr-restart')){if(confirm('Opnieuw beginnen? Alleen je eigen herspeelvoortgang wordt gewist.'))send('restart');return;}
   if(b.hasAttribute('data-fr-info-open')){q('[data-fr-info]').showModal();return;}
   if(b.hasAttribute('data-fr-info-close')){q('[data-fr-info]').close();return;}
   if(b.hasAttribute('data-fr-test-open')){authVersion++;testMode=!testMode;data=null;selected=null;testPhase=null;msg.textContent='Console laden…';q('[data-fr-content]').hidden=true;refresh();return;}
   if(b.hasAttribute('data-fr-test-load')){send('testPhase',{targetPhase:Number(q('[data-fr-test-phase]').value)});return;}
   if(b.hasAttribute('data-fr-test-pause')){send(data.paused?'resume':'pause');return;}
   if(b.dataset.cell!==undefined){selected=Number(b.dataset.cell);view();const p=data.puzzle,c=p.config.cells[selected];if(data.paused||data.online||p.completed||p.waiting)return;if(c.damaged){msg.textContent='J-'+(selected+1)+' is fysiek beschadigd. Kies een andere route.';return;}if(p.circuits[selected%5]){msg.textContent='🔒 Tik op ZET UIT boven kolom '+(selected%5+1);return;}send('rotate',{cell:selected});}
   else if(b.dataset.circuit)send('toggle',{circuit:b.dataset.circuit,on:!data.puzzle.circuits[data.circuits.findIndex(c=>c.id===b.dataset.circuit)]});
   else if(b.hasAttribute('data-fr-complete'))send(data.puzzle.phase<2?'advance':'complete');
   else if(b.hasAttribute('data-fr-pause-btn'))send(data.paused?'resume':'pause');
   else if(b.hasAttribute('data-fr-release'))send('release',{phase:Number(b.dataset.phase)});
   else if(b.hasAttribute('data-fr-connection'))send('connection',{connected:b.dataset.connected!=='true'});
   else if(b.dataset.reset&&confirm('Reset alle drie fases van '+labels[b.dataset.reset]+'? De hoofdrelay gaat offline.'))send('reset',{player:b.dataset.reset});
   else if(b.hasAttribute('data-fr-reset-all')&&confirm('Alle fases, incidenten en relayvoortgang opnieuw starten?'))send('resetAll');
   else if(b.hasAttribute('data-fr-upgrade-button')&&confirm('Nieuwe puzzelversie activeren? Alle spelers beginnen opnieuw met een vergrendelde console; de oude toestand wordt als serverarchief bewaard.'))send('upgrade');
  };
  const changeHandler=e=>{if(e.target.hasAttribute('data-fr-test-phase')){testPhase=Number(e.target.value);return;}if(!e.target.hasAttribute('data-fr-test-player')||busy||!testMode)return;authVersion++;testPlayer=e.target.value;testPhase=null;data=null;selected=null;q('[data-fr-content]').hidden=true;refresh();};
  root.addEventListener('change',changeHandler);
  root.addEventListener('click',clickHandler);
  const timer=setInterval(()=>{if(!document.hidden)refresh();},1500);
  const auth=()=>{authVersion++;testMode=false;replayMode=false;roleKnown=false;canTest=false;q('[data-fr-test-controls]').hidden=true;q('[data-fr-replay]').hidden=true;q('[data-fr-info]').close();data=null;q('[data-fr-content]').hidden=true;refresh();};document.addEventListener('prime-auth-changed',auth);
  function cleanup(){if(disposed)return;disposed=true;clearInterval(timer);document.removeEventListener('prime-auth-changed',auth);root.removeEventListener('click',clickHandler);root.removeEventListener('change',changeHandler);delete root.dataset.mounted;observer.disconnect();}
  window.addCleanup?.(cleanup);
  const observer=new MutationObserver(()=>{if(!root.isConnected){cleanup();observer.disconnect();}});observer.observe(document.body,{childList:true,subtree:true});
  refresh();
 }
 function boot(){document.querySelectorAll('[data-frostgale]').forEach(mount);}
 document.addEventListener('nav',boot);document.addEventListener('render',boot);boot();
})();
`

const Interactive: QuartzComponent = () => (
 <section class="fr" data-frostgale>
  <style dangerouslySetInnerHTML={{ __html: css }} />
  <div class="fr-rain" aria-hidden="true">{Array.from({length:16},(_,i)=><span key={i}>0101 ϟ 1100 0011 AETHER 1010 ϟ 0010 1110 0101</span>)}</div>
  <div class="fr-wrap">
   <div class="fr-kicker">PRIMEOS // ONDERHOUDSOVERRIDE 2.2</div><h2>FROSTGALE RELAY</h2>

   <PrimeAuth />
   <p class="fr-error" data-fr-error role="status" aria-live="polite">Beveiligde verbinding opbouwen…</p>
   <section class="fr-panel" data-fr-test-controls hidden>
    <button data-fr-test-open>OPEN TESTCONSOLE</button>
    <div data-fr-test-options hidden>
     <p class="fr-test-banner" data-fr-test-banner hidden><strong>TESTMODUS // ALLEEN ARCHITECT</strong><br />Eigen testvoortgang.</p>
     <div class="fr-actions">
      <label>Testspeler <select data-fr-test-player><option value="lumi">Lumi</option><option value="clav">Clavator</option><option value="dakka">Dakka</option><option value="venn">Venn</option></select></label>
      <label>Testfase <select data-fr-test-phase><option value="0">1 · Aanvoer</option><option value="1">2 · Verdeelnet</option><option value="2">3 · Zender</option></select></label>
      <button data-fr-test-load>RESET TESTFASE</button><button data-fr-test-pause>PAUZEER TESTTIMERS</button>
     </div>
    </div>
   </section>
   <div data-fr-content hidden>
    <section class="fr-panel" data-fr-upgrade hidden><h3>NIEUWE REPARATIEPROCEDURE BESCHIKBAAR</h3><p>De Architect moet versie 2.2 activeren voordat de nieuwe puzzels beginnen. De oude voortgang is nog intact.</p><button data-fr-upgrade-button hidden>ACTIVEER PUZZELVERSIE 2.2</button></section>
    <div data-fr-main>
     <section class="fr-panel" data-fr-not-started hidden><h3>WACHTEN OP DE ARCHITECT</h3><p>De console is vergrendeld. Fase 1 wordt tijdens de sessie vrijgegeven. Je matrix is tot die tijd niet beschikbaar.</p></section>
     <div class="fr-summary"><div><small>HOOFDRELAY</small><strong data-fr-relay>OFFLINE</strong></div><div><small>GEREEDHEID</small><strong data-fr-readiness>0/4</strong></div><div><small>TABLETSIGNAAL</small><strong data-fr-signal>GEEN SIGNAAL</strong></div></div>
     <div class="fr-progress" data-fr-progress /><p class="fr-status" data-fr-pause />
     <div class="fr-replay" data-fr-replay hidden><strong>HERSPELEN</strong><button type="button" data-fr-restart>↻ OPNIEUW</button></div>
     <div data-fr-player hidden>
      <div class="fr-play-head"><h3 data-fr-name /><button type="button" data-fr-info-open aria-label="Spelinfo openen">ⓘ Spelinfo</button></div>
      <p class="fr-objective" data-fr-objective /><div class="fr-phase-track" data-fr-phase-track />
      <dialog class="fr-info" data-fr-info aria-label="Spelinfo">
       <header><h3>SPELINFO</h3><button type="button" data-fr-info-close aria-label="Spelinfo sluiten">✕</button></header>
       <p><strong>Route</strong><br />Verbind IN met UIT via de ◆ punten in alfabetische volgorde. Tik om een tegel te draaien.</p>
       <p><strong>🔒 VAST → ZET UIT</strong><br />Dit maakt de kolom draaibaar. Maximaal twee kolommen tegelijk.</p>
       <p><strong>↻ VRIJ → ZET AAN</strong><br />Vergrendelt de kolom en stopt de timer. Verbruikte tijd komt niet terug.</p>
       <p><strong>ϟ = vermogen</strong><br />Een uitgeschakeld circuit maakt 1 of 2 vermogen vrij.</p>
       <p><strong>Herspelen</strong><br />Je eigen spel. OPNIEUW wist alleen deze speelronde. Fases gaan automatisch verder; de campagne blijft intact.</p>
       <p><strong>Fase 1–2</strong><br />Repareer de route en zet alle circuits weer AAN.</p>
       <p><strong>Fase 3</strong><br />Verbind de zender en laat circuits UIT voor minstens 3 vermogen.</p>
       <p><strong>Timer op 0?</strong><br />Een incident wordt gemeld aan de Architect. Je kunt verder puzzelen.</p>
       <button type="button" data-fr-info-close>VERDER PUZZELEN</button>
      </dialog>
      <section class="fr-panel" data-fr-waiting hidden><h3>WACHTEN OP EXTERNE INTERVENTIE</h3><p class="fr-goal" data-fr-wait-text /><p data-fr-wait-progress /></section>
      <div class="fr-layout">
       <div class="fr-panel fr-puzzle"><h3 data-fr-phase-name hidden /><p data-fr-goal hidden />

        
        <div class="fr-columns" data-fr-columns /><div class="fr-grid" data-fr-grid />
        
        <div class="fr-checkpoints" data-fr-checkpoints />

        <div class="fr-diagnosis" data-fr-detail /><button data-fr-unlock hidden>SCHAKEL KOLOM VRIJ</button><div class="fr-diagnosis" data-fr-route />
       </div>
       <div class="fr-panel fr-controls"><strong data-fr-free />

        <div data-fr-circuits hidden /><p data-fr-requirements /><button data-fr-complete>KALIBREER FASE</button>

       </div>
      </div>
     </div>
     <section class="fr-panel fr-dm" data-fr-dm hidden><h3>ARCHITECT // RELAYBEHEER</h3><p data-fr-connection-status /><small>Override voor relay, tablet en Archives. Voortgang blijft bewaard.</small><div class="fr-actions"><button data-fr-pause-btn>PAUZEER TIMERS</button><button data-fr-connection>HERSTEL VERBINDING</button><button data-fr-reset-all>RESET VOLLEDIGE RELAY</button></div><section class="fr-panel"><h3 data-fr-encounter-title /><p data-fr-encounter-status /><button data-fr-release>GEEF VOLGENDE FASE VRIJ</button></section><div data-fr-dm-list /></section>
    </div>
   </div>
  </div>
 </section>
)
export default Interactive
