{
const G=window.GB||{};
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>{n=Math.round(n*100)/100;return '€'+(Number.isInteger(n)?n:n.toFixed(2))};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* sticky offsets follow the header's real height */
const header=document.querySelector('header');
const setHH=()=>document.documentElement.style.setProperty('--hh',header.offsetHeight+'px');
const hro=new ResizeObserver(setHH);hro.observe(header);

/* toast */
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),1900)};

/* dish illustrations (placeholders until real photos) */
const rnd=seed=>{let s=seed;return()=>(s=(s*9301+49297)%233280)/233280};
function art(t){
const P=(base,hi,extra)=>`<svg viewBox="0 0 320 240" aria-hidden="true"><ellipse cx="160" cy="200" rx="130" ry="22" fill="#2d0a3d"/><ellipse cx="160" cy="150" rx="128" ry="58" fill="#f3ecf8"/><ellipse cx="160" cy="148" rx="108" ry="45" fill="#e2d4ed"/><path d="M68 146c0-34 42-60 92-60s92 26 92 58c-22 22-58 30-92 30-40 0-80-8-92-28z" fill="${base}"/><path d="M92 128c12-22 40-36 70-36 28 0 52 10 66 26-18-6-40-10-66-10-28 0-52 8-70 20z" fill="${hi}"/>${extra||''}</svg>`;
const dots=(n,c,seed,rx=5,ry=2)=>{const r=rnd(seed);let o='';for(let i=0;i<n;i++){const x=88+r()*144,y=106+r()*54;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${(r()*180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`}return o};
const plant=pts=>pts.map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="#c4661c"/><ellipse cx="${x}" cy="${y-2}" rx="14" ry="7" fill="#f2a83a"/>`).join('');
const chunks=(pts,c)=>pts.map(([x,y])=>`<path d="M${x-12} ${y}c2-10 20-12 26-4 4 8-6 14-14 14s-14-2-12-10z" fill="${c}"/>`).join('');
const wings=pts=>pts.map(([x,y])=>`<path d="M${x} ${y}c14-20 46-22 56-8 10 14-4 32-30 34-22 2-38-10-26-26z" fill="#83360f"/><path d="M${x+6} ${y-2}c12-12 32-14 42-4" stroke="#f0a043" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
const greens=seed=>{const r=rnd(seed);let o='';for(let i=0;i<14;i++){const x=92+r()*136,y=108+r()*48;o+=`<path d="M${x} ${y}c6-10 18-12 22-6-8 2-14 4-22 6z" fill="#2f6e26"/>`}return o};
const can=(c,label)=>`<svg viewBox="0 0 320 240" aria-hidden="true"><ellipse cx="160" cy="214" rx="70" ry="12" fill="#2d0a3d"/><rect x="118" y="44" width="84" height="166" rx="16" fill="${c}"/><rect x="118" y="44" width="22" height="166" rx="10" fill="#fff" opacity=".18"/><rect x="124" y="36" width="72" height="16" rx="7" fill="#d9d2de"/><text x="160" y="136" fill="#fff" font-family="League Spartan,sans-serif" font-weight="800" font-size="20" text-anchor="middle" transform="rotate(-90 160 128)">${label}</text></svg>`;
switch(t){
case 'jollof':return P('#d9481f','#f07a3e',dots(60,'#ffb27a',3));
case 'fried':return P('#e2b64e','#f3d47c',dots(40,'#fff2c2',5)+dots(14,'#3f9b3a',8,4,4)+dots(14,'#f07a2a',9,4,3));
case 'white':return P('#f8f4ea','#ffffff',dots(70,'#e9e1d0',11));
case 'egusi':return P('#d7a23f','#ebc068',dots(40,'#f7e0a0',12,4,3)+greens(4)+chunks([[130,130],[190,138]],'#7a2a12'));
case 'efo':return P('#2f6e26','#4f9a3c',greens(6)+dots(16,'#c8321e',14,4,3)+chunks([[150,134],[200,128]],'#7a2a12'));
case 'ayamase':return P('#5c7322','#7f9a34',dots(20,'#a8c04a',16,4,3)+chunks([[120,128],[168,138],[210,126],[150,150]],'#6a2610'));
case 'stew':return P('#b8321f','#d9542e',chunks([[124,130],[176,140],[214,126]],'#8c3417'));
case 'wings':return P('#efe6f4','#efe6f4',wings([[86,132],[150,122],[176,148]]));
case 'gizdodo':return P('#9b3412','#c24a1c',plant([[110,130],[160,140],[208,128],[140,152],[190,152]])+chunks([[132,124],[184,124],[160,160]],'#5a1f0a'));
case 'corn':return P('#efe6f4','#efe6f4',[0,1].map(i=>`<g transform="translate(${96+i*76} ${104+i*14}) rotate(-12)"><rect width="96" height="34" rx="17" fill="#f5c63b"/>${[...Array(7)].map((_,k)=>`<line x1="${14+k*11}" y1="6" x2="${14+k*11}" y2="28" stroke="#d9a21c" stroke-width="2"/>`).join('')}</g>`).join(''));
case 'slaw':return P('#f3ecd2','#fbf7e8',dots(40,'#f07a2a',18,7,1.4)+dots(30,'#7b3fa0',19,7,1.4));
case 'plantain':return P('#efe6f4','#efe6f4',plant([[112,128],[150,118],[192,126],[130,150],[174,150],[214,146]]));
case 'meat':return P('#efe6f4','#efe6f4',chunks([[116,128],[156,120],[198,130],[136,150],[184,152]],'#7a2a12'));
case 'box':return `<svg viewBox="0 0 320 240" aria-hidden="true"><ellipse cx="160" cy="214" rx="130" ry="16" fill="#2d0a3d"/><path d="M40 100h240l-16 104H56z" fill="#f4f1ea"/><path d="M52 104h216l-4 16H56z" fill="#ddd6c8"/><path d="M62 118c20-22 66-26 96-12l-2 70H66z" fill="#d9481f"/>${plant([[180,130],[214,138],[244,126]])}${chunks([[196,160],[232,162]],'#7a2a12')}<path d="M40 100l20-62h200l20 62z" fill="#fbf9f4"/><circle cx="160" cy="70" r="30" fill="#b466e8"/><text x="160" y="76" font-family="League Spartan,sans-serif" font-weight="900" font-size="17" fill="#ffd84d" text-anchor="middle">geebees</text></svg>`;
case 'platter':case 'platterf':{const f=t==='platterf',r=rnd(21);let g='';for(let i=0;i<90;i++){const x=56+r()*208,y=104+r()*80;g+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="5" ry="2" fill="${f?(i%4?'#fff2c2':i%8?'#3f9b3a':'#f07a2a'):'#ffb27a'}" transform="rotate(${(r()*180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`}return `<svg viewBox="0 0 320 240" aria-hidden="true"><ellipse cx="160" cy="206" rx="140" ry="20" fill="#2d0a3d"/><rect x="34" y="88" width="252" height="110" rx="10" fill="#c9cdd3"/><rect x="44" y="96" width="232" height="94" rx="6" fill="${f?'#e2b64e':'#d9481f'}"/>${g}</svg>`}
case 'coke':return can('#d4142a','Coca-Cola');case 'diet':return can('#b9bcc2','Diet Coke');case 'sprite':return can('#1f8f4e','Sprite');case 'fanta':return can('#f37a17','Fanta');
case 'water':return `<svg viewBox="0 0 320 240" aria-hidden="true"><ellipse cx="160" cy="214" rx="60" ry="10" fill="#2d0a3d"/><path d="M140 30h40v26c18 10 24 24 24 40v104c0 8-6 14-14 14h-60c-8 0-14-6-14-14V96c0-16 6-30 24-40z" fill="#bfe4f5" opacity=".9"/><rect x="138" y="22" width="44" height="14" rx="4" fill="#2b7fc2"/><rect x="116" y="110" width="88" height="44" fill="#2b7fc2"/><text x="160" y="138" font-family="League Spartan,sans-serif" font-weight="800" font-size="18" fill="#fff" text-anchor="middle">Water</text></svg>`;
}return ''}
document.querySelectorAll('[data-art]').forEach(p=>p.insertAdjacentHTML('afterbegin',art(p.dataset.art)));

/* menu tabs */
const tabs=[...document.querySelectorAll('.tabs [role=tab]')];
function pick(tab,focus){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$(t.getAttribute('aria-controls')).hidden=!on});if(focus)tab.focus();tab.scrollIntoView({block:'nearest',inline:'nearest'})}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>{pick(t);const m=$('menu');if(m.getBoundingClientRect().top<0)$(t.getAttribute('aria-controls')).scrollIntoView({block:'start'})});t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pick(tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length],true)}})});

/* delivery */
const AREAS=G.areas||[],BANDS=G.bands||[];
const km=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,h=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return Math.ceil(2*R*Math.asin(Math.sqrt(h))*1.3*10)/10};
const kmTxt=k=>String(+k.toFixed(1));
const band=k=>BANDS.findIndex(b=>k<=b[0]);
const feeOf=i=>BANDS[i];const feeTxt=i=>(i===BANDS.length-1?'from ':'')+eur(BANDS[i][1]);
const areaOpts='<option value="">Choose your area…</option>'+AREAS.map((a,i)=>`<option value="${i}">${esc(a[0])}</option>`).join('');
if($('area')){$('area').innerHTML=areaOpts;$('area').addEventListener('change',()=>{const v=$('area').value,bars=document.querySelectorAll('#fees .bar');bars.forEach(b=>b.classList.remove('on'));if(v===''){$('areaRes').innerHTML='';return}const k=km(G.kitchen,AREAS[v].slice(1)),i=band(k);bars[i]?.classList.add('on');$('areaRes').innerHTML=`About ${kmTxt(k)} km${G.kitchenConfirmed?'':' (estimate)'}<b>${feeTxt(i)} delivery</b>`})}

/* weekend days, skipping closed dates; orders after Wednesday go to the following weekend */
function weekendDays(){const d=new Date();d.setHours(0,0,0,0);const day=d.getDay();let add=(6-day+7)%7;if(day===4||day===5)add+=7;if(day===6)add=7;if(day===0)add=6;
for(let w=0;w<8;w++){const sat=new Date(d);sat.setDate(d.getDate()+add+w*7);const sun=new Date(sat);sun.setDate(sat.getDate()+1);const open=[sat,sun].filter(x=>!(G.closed||[]).includes(ymd(x)));if(open.length)return open}return[]}
const fmt=d=>d.toLocaleDateString('en-IE',{weekday:'long',day:'numeric',month:'short'});
const DAYS=weekendDays();
const short=d=>d.toLocaleDateString('en-IE',{weekday:'short',day:'numeric',month:'short'});
if($('avail')&&DAYS.length){const cut=new Date(DAYS[0]);cut.setDate(cut.getDate()-((cut.getDay()+4)%7));
$('avail').querySelector('span').textContent=`Now taking orders for ${DAYS.map(short).join(' and ')} · order by ${short(cut)}, 23:59`;$('avail').classList.add('live')}

/* cart */
let cart=store.get('gb-cart',[]);if(!Array.isArray(cart))cart=[];
/* keep saved baskets in step with current menu prices; drop dishes no longer on the menu */
const M=G.menu||{};
cart=cart.filter(c=>c&&M[c.id]&&c.q>0).map(c=>{const m=M[c.id];const p=m.v?m.v[c.o]:m.p;return p==null?null:Object.assign(c,{n:m.n,p})}).filter(Boolean);
let form=Object.assign({method:'delivery',area:'',day:0,pay:'Card',name:'',notes:''},store.get('gb-form',{}));
let msg=null;
const save=()=>{store.set('gb-cart',cart);store.set('gb-form',{method:form.method,area:form.area,pay:form.pay,name:form.name})};
const dep=()=>(G.deposit||0)*cart.filter(c=>(M[c.id]||{}).c==='drinks').reduce((s,c)=>s+c.q,0);
const sub=()=>cart.reduce((s,c)=>s+c.p*c.q,0)+dep();
const count=()=>cart.reduce((s,c)=>s+c.q,0);
function delFee(){if(form.method!=='delivery'||form.area===''||!AREAS[form.area])return null;return feeOf(band(km(G.kitchen,AREAS[form.area].slice(1))))}
function marks(){document.querySelectorAll('button.add[data-id]').forEach(b=>{const q=cart.filter(c=>c.id===b.dataset.id).reduce((s,c)=>s+c.q,0);q?b.dataset.count=q:delete b.dataset.count})}
function badge(){marks();$('cartCount').textContent=count();const on=count()>0;$('mbar').classList.toggle('on',on);document.body.classList.toggle('hasbar',on);$('mbarTot').textContent=on?`${count()} item${count()>1?'s':''} · ${eur(sub())}`:''}
function addItem(id,n,p,o){const key=id+'|'+o,ex=cart.find(c=>c.key===key);ex?ex.q++:cart.push({key,id,n,o,p,q:1});msg=null;save();badge();toast(n+' added')}
document.addEventListener('click',e=>{const b=e.target.closest('button.add[data-id]');if(!b)return;
let opts='',price=+b.dataset.p;const id=b.dataset.id,n=b.dataset.n;
if(b.dataset.box){const g=['bx-main','bx-s1','bx-s2'],v=g.map(i=>document.querySelector(`input[name="${i}"]:checked`)?.value);const miss=v.findIndex(x=>!x);
if(miss>-1){toast(['Choose your main','Choose a protein side','Choose a second side'][miss]);document.querySelector(`input[name="${g[miss]}"]`).focus();return}opts=v.join(', ')}
if(b.dataset.var){const s=$('v-'+id),o=s.options[s.selectedIndex];opts=o.value;price=+o.dataset.p}
addItem(id,n,price,opts)});

/* "goes well with" suggestions, using only items and prices already on the menu */
function suggestions(){const has=c=>cart.some(x=>(M[x.id]||{}).c===c),hasId=i=>cart.some(x=>x.id===i),out=[];
if(has('stews')&&!hasId('white'))out.push(['white','To go with your stew']);
if((has('rice')||has('stews'))&&!has('sides')&&!hasId('box')){out.push(['plantain','Sweet fried plantain']);out.push(['gizdodo',"The chef's favourite"])}
if(!has('drinks'))out.push(['water','Add a drink'],['coke','']);
return out.filter(([i])=>M[i]).slice(0,3)}

function orderText(){const f=delFee();const lines=cart.map(c=>`${c.q} × ${c.n}${c.o?' ('+c.o+')':''} – ${eur(c.p*c.q)}`);
return `Hi GeeBee's, I'd like to order for ${fmt(DAYS[form.day])}:\n\n${lines.join('\n')}${dep()?`\nRe-turn deposit on drinks – ${eur(dep())}`:''}\n\n${form.method==='delivery'?`Delivery to ${AREAS[form.area][0]} (estimated fee ${f?(f[0]>1e8?'from ':'')+eur(f[1]):''})`:'Collection'}\nPaying by ${form.pay}\nEstimated total ${eur(sub()+(f&&form.method==='delivery'?f[1]:0))}${form.notes.trim()?`\nAllergies or notes: ${form.notes.trim()}`:''}\n\nName: ${form.name.trim()}`}
const waLink=t=>`https://wa.me/${G.phone}?text=${encodeURIComponent(t)}`;
const mailLink=(s,t)=>`mailto:${G.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(t)}`;
function sendBlock(t,subject){return `<a class="btn wa" href="${waLink(t)}" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn alt" href="${mailLink(subject,t)}">Send by email instead</a><button class="btn alt" type="button" data-copy>Copy message</button><p class="small">WhatsApp: ${G.phone.replace(/^353(\d{2})(\d{3})(\d{4})$/,'+353 $1 $2 $3')} · Email: ${G.email}</p>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const t=b.closest('[data-msg]')?.dataset.msg||msg;try{await navigator.clipboard.writeText(t);toast('Copied')}catch(err){toast('Copy not available here')}});

function render(){badge();
if(msg){$('drBody').innerHTML=`<div class="sent"><h3 style="margin:0 0 6px">Your order is ready to send</h3><p style="margin:0 0 10px">Tap WhatsApp to open it with everything typed out. Nothing is sent until you press send there. We'll reply within 24–48 hours to confirm.</p><p style="white-space:pre-line;margin:0;font-size:14.5px">${esc(msg)}</p></div>`;
$('drFoot').innerHTML=sendBlock(msg,"Order for "+fmt(DAYS[form.day]))+'<button class="btn alt" type="button" id="editOrder">Change my order</button>';return}
if(!cart.length){$('drBody').innerHTML='<p class="empty">Nothing here yet.<br>Add a Tee-Time Box or anything from the menu.</p>';$('drFoot').innerHTML='<a class="btn pur" href="'+(location.pathname.endsWith('/')||location.pathname.endsWith('index.html')?'#menu':'./#menu')+'" id="toMenu">Browse the menu</a>';return}
const f=delFee(),s=sub();if(!DAYS[form.day])form.day=0;
$('drBody').innerHTML=cart.map((c,i)=>`<div class="line"><b>${esc(c.n)}</b><b>${eur(c.p*c.q)}</b>${c.o?`<small>${esc(c.o)}</small>`:''}<div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="One less ${esc(c.n)}">−</button><span>${c.q}</span><button type="button" data-q="${i}" data-d="1" aria-label="One more ${esc(c.n)}">+</button></div></div>`).join('')+`
${(()=>{const sg=suggestions();return sg.length?`<div class="sug"><p class="small"><b>Goes well with</b></p>${sg.map(([i,w])=>`<button type="button" data-sug="${i}"><span>${esc(M[i].n)}${w?`<small>${esc(w)}</small>`:''}</span><b>+ ${eur(M[i].p)}</b></button>`).join('')}</div>`:''})()}
<div class="seg" role="radiogroup" aria-label="Delivery or collection"><label><input type="radio" name="m" value="delivery" ${form.method==='delivery'?'checked':''}>Delivery</label><label><input type="radio" name="m" value="collect" ${form.method==='collect'?'checked':''}>Collection</label></div>
${form.method==='delivery'?`<label class="fl">Your area<select id="oArea">${areaOpts}</select></label>`:'<p class="small">Collection point is confirmed with your order.</p>'}
<label class="fl">Day<select id="oDay">${DAYS.map((d,i)=>`<option value="${i}">${fmt(d)}</option>`).join('')}</select></label>
<label class="fl">How you'll pay<select id="oPay"><option>Card</option><option>Revolut transfer</option><option>Cash</option></select></label>
<label class="fl">Your name<input id="oName" autocomplete="name"></label>
<label class="fl">Allergies or notes<textarea id="oNotes" rows="2" placeholder="Tell us about any allergy"></textarea></label>
<div class="tot"><div><span>Food and drinks</span><span>${eur(s-dep())}</span></div>${dep()?`<div><span>Re-turn deposit on drinks</span><span>${eur(dep())}</span></div>`:''}<div><span>Delivery</span><span>${form.method==='collect'?'Free':f?(f[0]>1e8?'from ':'')+eur(f[1]):'Choose your area'}</span></div><div class="g"><span>Estimated total</span><span>${eur(s+(form.method==='delivery'&&f?f[1]:0))}</span></div></div>
<p class="small">Nothing is charged now. We confirm the final total and send payment details within 24–48 hours.</p>`;
if($('oArea'))$('oArea').value=form.area;$('oDay').value=form.day;$('oPay').value=form.pay;$('oName').value=form.name;$('oNotes').value=form.notes;
$('drFoot').innerHTML='<button class="btn pur" type="button" id="place">Review and send order</button>'}
$('drBody').addEventListener('click',e=>{const sg=e.target.closest('[data-sug]');if(sg){const i=sg.dataset.sug;addItem(i,M[i].n,M[i].p,'');render();return}const b=e.target.closest('[data-q]');if(!b)return;const c=cart[b.dataset.q];c.q+=+b.dataset.d;if(c.q<1)cart.splice(b.dataset.q,1);save();render()});
$('drBody').addEventListener('change',e=>{const t=e.target;if(t.name==='m'){form.method=t.value;save();render()}if(t.id==='oArea'){form.area=t.value;save();render()}if(t.id==='oDay')form.day=+t.value;if(t.id==='oPay'){form.pay=t.value;save()}});
$('drBody').addEventListener('input',e=>{const t=e.target;if(t.id==='oName'){form.name=t.value;save()}if(t.id==='oNotes')form.notes=t.value});
$('drFoot').addEventListener('click',e=>{const id=e.target.id;
if(id==='toMenu')close();
if(id==='editOrder'){msg=null;render()}
if(id==='place'){if(form.method==='delivery'&&form.area===''){toast('Choose your area for delivery');$('oArea').focus();return}if(!form.name.trim()){toast('Add your name');$('oName').focus();return}if(!DAYS.length){toast('No delivery days open right now. Message us on WhatsApp.');return}msg=orderText();render();$('drFoot').querySelector('a')?.focus()}});
const behind=()=>[...document.body.children].filter(x=>!['drawer','toast'].includes(x.id)&&x.tagName!=='SCRIPT');
function open(){msg=null;render();$('drawer').classList.add('open');document.body.style.overflow='hidden';behind().forEach(x=>x.inert=true);$('cartClose').focus()}
function close(){if(!$('drawer').classList.contains('open'))return;$('drawer').classList.remove('open');document.body.style.overflow='';behind().forEach(x=>x.inert=false);$('cartOpen').focus()}
$('cartOpen').addEventListener('click',open);$('mbarBtn').addEventListener('click',open);$('cartClose').addEventListener('click',close);$('shade').addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('storage',e=>{if(e.key==='gb-cart'){cart=store.get('gb-cart',[]);badge()}});
badge();

/* catering enquiry */
const cf=$('catForm');
if(cf){const t=new Date();t.setDate(t.getDate()+1);$('cDate').min=ymd(t);
const q=new URLSearchParams(location.search),pre=q.get('platter'),dish=q.get('dish');
const plats=[...cf.querySelectorAll('input[name=cPlat]')];
const tick=id=>{const c=plats.find(x=>x.value===id);if(c)c.checked=true;return c};
if(pre)tick(pre);else if(dish){const c=plats.find(x=>x.dataset.n===dish);c?c.checked=true:$('cWhat').value=dish.slice(0,80)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-plat]');if(!b)return;const c=tick(b.dataset.plat);toast(c.dataset.n+' added to your enquiry');$('enquire').scrollIntoView({behavior:'smooth'});setTimeout(()=>c.focus({preventScroll:true}),400)});
const daysAway=()=>{const d=$('cDate').value;if(!d)return null;const n=new Date();n.setHours(0,0,0,0);return Math.round((new Date(d+'T00:00')-n)/864e5)};
const late=()=>{const a=daysAway();return a!==null&&a>=0&&a<14?`Your date is ${a} day${a===1?'':'s'} away, under our 14 days' notice. We'll tell you in your quote whether we can take it and if the 25% late charge applies.`:''};
$('cDate').addEventListener('change',()=>{const l=late();$('cLate').innerHTML=l?`<div class="sent">${l}</div>`:''});
const err=(id,t)=>{toast(t);$(id).focus();$(id).setAttribute('aria-invalid','true');return true};
cf.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
cf.addEventListener('submit',e=>{e.preventDefault();const v=id=>$(id).value.trim();
const g=+v('cGuests'),a=daysAway(),em=v('cEmail'),ph=v('cPhone').replace(/[\s()-]/g,'');
if(a===null&&err('cDate','Choose your event date'))return;
if(a<1&&err('cDate','Choose a date from tomorrow onwards'))return;
if((!Number.isInteger(g)||g<1)&&err('cGuests','Enter the number of guests'))return;
if(!v('cArea')&&err('cArea','Add your delivery area or Eircode'))return;
if(!v('cName')&&err('cName','Add your name'))return;
if(!em&&!ph&&err('cPhone','Add a phone number or an email'))return;
if(ph&&!/^\+?\d{7,15}$/.test(ph)&&err('cPhone','Check your phone number'))return;
if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)&&err('cEmail','Check your email address'))return;
const d=new Date(v('cDate')+'T00:00'),picked=plats.filter(x=>x.checked).map(x=>x.dataset.n);
const food=[...picked,v('cWhat')].filter(Boolean).join('; ')||'Open to suggestions';
const txt=[`Hi GeeBee's, I'd like a catering quote.`,'',
`Event: ${v('cType')||'Not specified'}`,`Date: ${d.toLocaleDateString('en-IE',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}`,
`Preferred delivery time: ${v('cTime')||'Flexible'}`,`Guests: ${g}`,`Area: ${v('cArea')}`,'',`Food: ${food}`,
`Allergies or dietary needs: ${v('cAllergy')||'None given'}`,...(v('cNotes')?[`Other notes: ${v('cNotes')}`]:[]),'',
`Name: ${v('cName')}`,...(ph?[`Phone: ${v('cPhone')}`]:[]),...(em?[`Email: ${em}`]:[])].join('\n');
const l=late();$('catMsg').innerHTML=`<div class="sent" data-msg="${esc(txt)}"><b>Your enquiry is ready to send.</b> Nothing is sent until you press send in WhatsApp or email.${l?' '+l:''}<p style="white-space:pre-line;margin:10px 0 0;font-size:14px">${esc(txt)}</p><div style="display:grid;gap:8px;margin-top:10px">${sendBlock(txt,'Catering enquiry: '+(v('cType')||'event')+', '+d.toLocaleDateString('en-IE'))}</div></div>`;$('catMsg').querySelector('a').focus()})}
}