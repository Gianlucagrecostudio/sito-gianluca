const D=window.SITO,$=s=>document.querySelector(s),pg=document.body.dataset.page,s0=D.sedi[0]||{};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
// Menu e piè di pagina condivisi
const L=[['home','Home','index.html'],['percorsi','Percorsi','percorsi.html'],['aziende','Aziende','aziende.html'],['chi-sono','Chi sono','chi-sono.html'],['prezzi','Prezzi','listino.html'],['contatti','Contatti','contatti.html']];
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div><a class="logo" href="index.html">Gianluca Greco</a>${L.map(([k,t,h])=>`<a href="${h}"${k==pg?' aria-current="page"':''}>${t}</a>`).join('')}</div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">© ${new Date().getFullYear()} Dott. Gianluca Greco, Chinesiologo Clinico | Posturologo Clinico LM-67</div></footer>`);
if(s0.citta)document.title+=' a '+s0.citta;
// Dati per Google
const ld={"@context":"https://schema.org","@type":"LocalBusiness","name":"Dott. "+D.nome+" – Chinesiologo e Posturologo Clinico","url":D.dominio,"address":{"@type":"PostalAddress","streetAddress":s0.indirizzo||"","postalCode":s0.cap||"","addressLocality":s0.citta||"","addressCountry":"IT"}};
if(D.telefono)ld.telephone=D.telefono;if(D.email)ld.email=D.email;
const sc=el('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.append(sc);

// Elica DNA che è anche una colonna: reagisce al puntatore
const cv=$('canvas');
if(cv){const x=cv.getContext('2d'),red=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=0,mx=.5;
const fit=()=>{const d=devicePixelRatio||1;cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;x.setTransform(d,0,0,d,0,0)};fit();addEventListener('resize',fit);
addEventListener('pointermove',e=>mx=e.clientX/innerWidth);
(function f(){const w=cv.clientWidth,h=cv.clientHeight,n=24,A=Math.min(w*.3,95);x.clearRect(0,0,w,h);if(!red)t+=.012+Math.abs(mx-.5)*.05;
const P=[];for(let i=0;i<n;i++){const y=(i+.5)/n*h,c=w/2+20*Math.sin(y/h*Math.PI*1.7),p=i*.45+t,s=Math.sin(p);P.push({y,a:c+A*s,b:c-A*s,z:Math.cos(p)})}
x.lineWidth=3;x.lineCap='round';P.forEach(q=>{x.strokeStyle='rgba(142,132,201,.28)';x.beginPath();x.moveTo(q.a,q.y);x.lineTo(q.b,q.y);x.stroke()});
const dot=(px,y,z,col)=>{x.fillStyle=col;x.globalAlpha=.55+.45*z;x.beginPath();x.arc(px,y,8+5*z,0,7);x.fill();x.globalAlpha=1};
[-1,1].forEach(side=>P.forEach(q=>{if(q.z*side>=0)return;dot(q.a,q.y,q.z,'#B7ABEA');dot(q.b,q.y,-q.z,'#F2B3AC')}));
[-1,1].forEach(side=>P.forEach(q=>{if(q.z*side<0)return;dot(q.a,q.y,q.z,'#8E84C9');dot(q.b,q.y,-q.z,'#E98F86')}));
requestAnimationFrame(f)})()}

// Percorsi: scegli l'obiettivo e si apre la scheda giusta
document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{const d=$('#'+b.dataset.go);document.querySelectorAll('details').forEach(e=>e.open=false);d.open=true;d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop');d.scrollIntoView({behavior:'smooth',block:'center'})});
// Listino
const P=$('#prezzi');if(P)D.prezzi.forEach(p=>{const r=el('div','prezzo'),l=el('div');l.append(el('span',0,p.nome));if(p.dettaglio)l.append(el('small',0,p.dettaglio));r.append(l,el('b',0,p.prezzo||'Su richiesta'));P.append(r)});
// Contatti
const S=$('#sedi');if(S){D.sedi.forEach(s=>{S.append(el('h3',0,s.nome),el('p',0,[s.indirizzo,[s.cap,s.citta].filter(Boolean).join(' ')].filter(Boolean).join(', ')));if(s.note)S.append(el('p',0,s.note))});
$('#orari').append(...D.orari.map(o=>el('p',0,`${o.giorni}: ${o.ore}`)));
[[D.whatsapp,'WhatsApp','https://wa.me/'+D.whatsapp],[D.telefono,'Chiama','tel:'+D.telefono],[D.email,'Scrivi una email','mailto:'+D.email]].forEach(([v,t,h])=>{if(v){const a=el('a','btn soft',t);a.href=h;$('#canali').append(a)}})}
const M=$('textarea');if(M&&location.search.includes('azienda'))M.value='Sono un’azienda e vorrei sviluppare un progetto di welfare aziendale.';
// Form -> Supabase (o email)
const F=$('#form');if(F)F.onsubmit=async e=>{e.preventDefault();const o=$('#esito'),d=Object.fromEntries(new FormData(F)),sb=D.supabase;
if(!d.nome.trim()||(!d.telefono.trim()&&!d.email.trim())){o.textContent='Inserisci il nome e almeno un recapito (telefono o email).';return}
if(sb.url&&sb.anonKey){try{const r=await fetch(`${sb.url}/rest/v1/${sb.tabella}`,{method:'POST',headers:{'Content-Type':'application/json',apikey:sb.anonKey,...(sb.anonKey.startsWith('eyJ')?{Authorization:'Bearer '+sb.anonKey}:{}),Prefer:'return=minimal'},body:JSON.stringify(d)});if(!r.ok)throw 0;F.reset();o.textContent='Richiesta inviata. Ti ricontatto al più presto.'}catch{o.textContent='Invio non riuscito. Riprova tra poco o contattami direttamente.'}}
else if(D.email)location.href=`mailto:${D.email}?subject=${encodeURIComponent('Richiesta di valutazione')}&body=${encodeURIComponent(`${d.nome}\n${d.telefono}\n${d.email}\n\n${d.messaggio}`)}`;
else o.textContent='Il modulo non è ancora attivo: imposta Supabase o l’email in data.js.'};
