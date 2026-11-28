const D=window.SITO,$=s=>document.querySelector(s),pg=document.body.dataset.page,s0=D.sedi[0]||{},red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const L=[['home','Home','index.html'],['chi-sono','Chi sono','chi-sono.html'],['servizi','Servizi','servizi.html'],['longevity','Longevity','longevity.html'],['corporate','Corporate','corporate.html'],['blog','Blog','blog.html'],['contatti','Contatti','contatti.html']];
const lk=L.map(([k,t,h])=>`<a href="${h}"${k==pg?' aria-current="page"':''}>${t}</a>`).join('');
const SM=[['Postura e valutazione','postura'],['Personal training','training'],['Attività di gruppo','gruppo'],['Psicomotricità bambini','bambini'],['Attività in acqua','acqua'],['Longevity e benessere','longevity'],['Servizi complementari','complementari']];
const nv=L.map(([k,t,h])=>{const a=`<a href="${h}"${k==pg?' aria-current="page"':''}>${t}</a>`;return k=='servizi'?`<div class="dd">${a}<div class="sm">${SM.map(([n,i])=>`<a href="servizi.html#${i}">${n}</a>`).join('')}</div></div>`:a}).join('');
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="wrap"><a class="logo" href="index.html"><svg class="mk" viewBox="0 0 48 40" fill="none" stroke="#27C9F0" stroke-width="3.5" stroke-linecap="round"><path d="M22 8a13 13 0 1 0 0 24c5 0 8-2 10-5v-7H21"/><path d="M42 12a13 13 0 0 0-14-5"/></svg><span><b>GIANLUCA GRECO</b><small>POSTUROLOGIA · MOVIMENTO · LONGEVITY</small></span></a><nav id="nv">${nv}</nav><a class="btn" href="contatti.html">Prenota ora →</a><button class="burger" aria-label="Menu">☰</button></div></header>`);
const ind=[s0.indirizzo,[s0.cap,s0.citta].filter(Boolean).join(' ')].filter(Boolean).join(', ');
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap foot"><div><b>GIANLUCA GRECO</b><p>Dott. Gianluca Greco<br>Chinesiologo Clinico | Posturologo Clinico LM-67<br>Esperto in Longevity</p><p class="serif">Più capacità. Più autonomia. Più vita.</p></div><nav>${lk}</nav><div><p>${ind}</p>${D.telefono?`<p><a href="tel:${D.telefono}">${D.telefono}</a></p>`:''}${D.email?`<p><a href="mailto:${D.email}">${D.email}</a></p>`:''}</div></div><div class="wrap copy">© ${new Date().getFullYear()} Dott. Gianluca Greco</div></footer>`);
if(s0.citta)document.title+=' a '+s0.citta;
const ld={"@context":"https://schema.org","@type":"LocalBusiness","name":"Dott. "+D.nome+" – Chinesiologo e Posturologo Clinico","url":D.dominio,"address":{"@type":"PostalAddress","streetAddress":s0.indirizzo||"","postalCode":s0.cap||"","addressLocality":s0.citta||"","addressCountry":"IT"}};
if(D.telefono)ld.telephone=D.telefono;if(D.email)ld.email=D.email;
const sc=el('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.append(sc);
// Header, menu mobile, parallax leggero
const T=$('.top'),H=$('.hero'),on=()=>{T.classList.toggle('on',scrollY>40||!H);if(H&&!red)H.style.setProperty('--py',scrollY*.2)};addEventListener('scroll',on,{passive:true});on();
$('.burger').onclick=()=>$('#nv').classList.toggle('open');
// Comparsa morbida
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.r').forEach(e=>io.observe(e));
// Piccola illustrazione DNA (puntini turchesi)
const cv=$('#dna');
if(cv){const x=cv.getContext('2d');let t=0;const fit=()=>{const d=devicePixelRatio||1;cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;x.setTransform(d,0,0,d,0,0)};fit();addEventListener('resize',fit);
(function f(){const w=cv.clientWidth,h=cv.clientHeight,n=150;x.clearRect(0,0,w,h);if(!red)t+=.006;
for(let i=0;i<n;i++){const u=i/n,y=u*h,c=w/2+w*.08*Math.sin(u*3.2),p=u*15+t,m=.55+.45*Math.sin(u*Math.PI),a=[Math.sin(p),Math.sin(p+Math.PI)];
if(i%5==0){x.strokeStyle='rgba(183,195,204,.22)';x.beginPath();x.moveTo(c+a[0]*w*.2*m,y);x.lineTo(c+a[1]*w*.2*m,y);x.stroke()}
[0,1].forEach(k=>{const z=Math.cos(p+k*Math.PI);x.fillStyle=`rgba(39,201,240,${.3+.35*(z+1)/2+.2})`;x.beginPath();x.arc(c+a[k]*w*.2*m,y,1.2+2*(z+1)/2,0,7);x.fill()})}
requestAnimationFrame(f)})()}
// Movement Profile (esempio dimostrativo)
const R=$('#radar');
if(R){const N=['Forza','Equilibrio','Mobilità','Cammino','Funzionalità','Controllo motorio','Potenza','Capacità aerobica'],A=[.45,.5,.4,.55,.5,.42,.35,.48],B=[.7,.72,.66,.75,.74,.68,.6,.7];
const pt=(v,i)=>{const g=i/8*Math.PI*2-Math.PI/2;return[(150+v*110*Math.cos(g)).toFixed(1),(150+v*110*Math.sin(g)).toFixed(1)]};const pl=(a,c)=>`<polygon class="${c}" points="${a.map((v,i)=>pt(v,i).join(',')).join(' ')}"/>`;
R.innerHTML=[1,.66,.33].map(k=>`<polygon points="${N.map((_,i)=>pt(k,i).join(',')).join(' ')}" fill="none" stroke="#B7C3CC" stroke-opacity=".3"/>`).join('')+pl(A,'pa')+pl(B,'pb')+N.map((n,i)=>{const[px,py]=pt(1.3,i);return`<text x="${px}" y="${py}" fill="#B9CAD4" font-size="10" text-anchor="middle" dominant-baseline="middle">${n}</text>`}).join('')}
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
