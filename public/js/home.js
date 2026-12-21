
(function(){
const st=document.getElementById('stage'),sp=document.getElementById('spinner'),fx=document.getElementById('fx');if(!st)return;
const T=Math.max(14,st.offsetWidth*.095),N=24;let L='';
for(let i=0;i<N;i++){const z=-(i+1)*T/N;L+=`<div class="layer${i%2?' dk':''}" style="transform:translateZ(${z}px)"></div>`;}
L+=`<div class="face back" style="transform:translateZ(${-T-1}px) rotateY(180deg)"></div>`;
sp.insertAdjacentHTML('afterbegin',L);
sp.querySelector('.front').style.transform='translateZ(1px)';
const tick=(r,n,len,w,c)=>{let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x1=50+Math.cos(a)*r,y1=50+Math.sin(a)*r,x2=50+Math.cos(a)*(r+(i%5?len:len*2.2)),y2=50+Math.sin(a)*(r+(i%5?len:len*2.2));s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;}return s};
const nodes=(r,n,c)=>{let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.3;s+=`<circle cx="${50+Math.cos(a)*r}" cy="${50+Math.sin(a)*r}" r=".9" fill="${c}"/><circle cx="${50+Math.cos(a)*r}" cy="${50+Math.sin(a)*r}" r="1.8" fill="none" stroke="${c}" stroke-width=".25"/>`;}return s};
fx.innerHTML=`<div class="glow"></div><div class="pulse"></div><div class="pulse p2"></div>
<div class="ring r3"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="none" stroke="#d4af37" stroke-width=".2" stroke-dasharray="1 2.5"/>${nodes(49,8,'#f3d77a')}</svg></div>
<div class="ring r1"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#d4af37" stroke-width=".35" stroke-dasharray="18 4 2 4" opacity=".85"/>${tick(45.5,72,1.2,.25,'#d4af37')}${nodes(44,6,'#ffe9a8')}</svg></div>
<div class="ring r2"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#f3d77a" stroke-width=".5" stroke-dasharray="40 10 4 10" opacity=".7"/><circle cx="50" cy="50" r="47.5" fill="none" stroke="#9c7a1c" stroke-width=".2" stroke-dasharray=".6 1.4"/></svg></div>`;
let h='',R=Math.random;
for(let i=0;i<34;i++){const a=R()*Math.PI*2,r=36+R()*26;h+=`<span class="sparkle" style="--x:${50+Math.cos(a)*r}%;--y:${50+Math.sin(a)*r}%;--s:${8+R()*24}px;--d:${1.2+R()*1.8}s;--dl:${R()*3}s"></span>`;}
for(let i=0;i<10;i++){const a=R()*Math.PI*2,r=R()*40;h+=`<span class="glint" style="--x:${50+Math.cos(a)*r}%;--y:${50+Math.sin(a)*r}%;--s:${16+R()*30}px;--d:${1.6+R()*2}s;--dl:${R()*4}s"></span>`;}
for(let i=0;i<18;i++){h+=`<span class="bit" style="--x:${5+R()*90}%;--f:${10+R()*8}px;--d:${3+R()*4}s;--dl:${R()*6}s">${R()<.5?'1':'0'}${R()<.4?(R()<.5?'1':'0'):''}</span>`;}
for(let i=0;i<22;i++){const a=R()*Math.PI*2,r=30+R()*30;h+=`<span class="mote" style="--x:${50+Math.cos(a)*r}%;--y:${50+Math.sin(a)*r}%;--s:${2+R()*4}px;--d:${2+R()*3}s;--dl:${R()*4}s;--dx:${Math.cos(a)*30}px;--dy:${Math.sin(a)*30-20}px"></span>`;}
fx.insertAdjacentHTML('beforeend',h);
})();
(function(){
const cv=document.getElementById('space');if(!cv)return;
const ctx=cv.getContext('2d'),img=new Image();img.src=document.querySelector('.face.front img').src;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,D=window.devicePixelRatio>1?2:1,mx=0,my=0,tx=0,ty=0;
function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0)}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)});
const R=Math.random,F=600;
const stars=Array.from({length:260},()=>({x:(R()-.5)*2,y:(R()-.5)*2,z:R(),s:R()*1.4+.2,p:R()*6}));
const mk=(far)=>({x:(R()-.5)*1800,y:(R()-.5)*1100,z:far?1400+R()*600:200+R()*1600,a:R()*6.28,va:(.6+R()*1.4)*(R()<.5?-1:1),tilt:(R()-.5)*.5,size:38+R()*44,vx:(R()-.5)*14,vy:(R()-.5)*10,g:R()*10});
const coins=Array.from({length:34},()=>mk(false));
let last=performance.now();
function edgeColor(k,alpha){return `rgba(${150+k*90|0},${105+k*70|0},${20+k*25|0},${alpha})`}
function frame(now){
const dt=Math.min(.05,(now-last)/1000);last=now;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
ctx.clearRect(0,0,W,H);
for(const s of stars){const tw=.55+.45*Math.sin(now/600+s.p);const x=W/2+s.x*W*.6-mx*40*s.z,y=H/2+s.y*H*.6-my*30*s.z;
ctx.fillStyle=`rgba(255,${235-s.z*30|0},${190-s.z*60|0},${(.25+s.z*.6)*tw})`;ctx.beginPath();ctx.arc(x,y,s.s*(.6+s.z),0,6.28);ctx.fill()}
if(!reduce)for(const c of coins){c.z-=90*dt;c.a+=c.va*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.z<60)Object.assign(c,mk(true))}
coins.sort((a,b)=>b.z-a.z);
for(const c of coins){
const sc=F/c.z,x=W/2+(c.x-mx*220)*sc*.5,y=H/2+(c.y-my*160)*sc*.5,r=c.size*sc*.5;
if(x<-r*2||x>W+r*2||y<-r*2||y>H+r*2)continue;
const fade=Math.min(1,(2000-c.z)/500)*Math.min(1,(c.z-60)/120),cos=Math.cos(c.a),sin=Math.sin(c.a),w=Math.max(.04,Math.abs(cos)),th=r*.2*sin;
ctx.save();ctx.globalAlpha=fade*(c.z>1100?.55:1);ctx.translate(x,y);ctx.rotate(c.tilt);
const gr=ctx.createRadialGradient(0,0,0,0,0,r*1.8);gr.addColorStop(0,'rgba(255,210,90,.28)');gr.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r*1.8,0,6.28);ctx.fill();
const steps=Math.max(3,Math.ceil(Math.abs(th)/1.5));
for(let i=steps;i>0;i--){const o=th*i/steps;ctx.fillStyle=edgeColor(i%2?.55:.85,1);ctx.beginPath();ctx.ellipse(o,0,r*w,r,0,0,6.28);ctx.fill()}
if(img.complete&&img.naturalWidth){ctx.save();ctx.beginPath();ctx.ellipse(0,0,r*w,r,0,0,6.28);ctx.clip();ctx.drawImage(img,-r*w,-r,2*r*w,2*r);
ctx.fillStyle=`rgba(255,240,190,${Math.max(0,sin)*.25})`;ctx.fill();ctx.restore()}
const gl=Math.sin(now/400+c.g);if(gl>.94){const gs=r*(.5+(gl-.94)*14);ctx.globalAlpha=fade*(gl-.94)*16;ctx.fillStyle='#fff';ctx.translate(r*w*.45,-r*.45);
ctx.beginPath();ctx.moveTo(0,-gs);ctx.lineTo(gs*.12,0);ctx.lineTo(0,gs);ctx.lineTo(-gs*.12,0);ctx.fill();ctx.beginPath();ctx.moveTo(-gs,0);ctx.lineTo(0,gs*.12);ctx.lineTo(gs,0);ctx.lineTo(0,-gs*.12);ctx.fill()}
ctx.restore()}
if(!reduce||!frame.once){frame.once=1;requestAnimationFrame(frame)}
}
img.complete?requestAnimationFrame(frame):img.onload=()=>requestAnimationFrame(frame);
})();
const people=[
{n:"Creators",r:"Artists & musicians",skin:"#5a3825",hair:"#120c08",style:"locs",top:"#d4af37"},
{n:"Entrepreneurs",r:"Founders & traders",skin:"#e8c3a0",hair:"#3b2416",style:"bun",top:"#9c7a1c"},
{n:"Developers",r:"Builders & engineers",skin:"#c68a5c",hair:"#1b1410",style:"short",top:"#f3d77a"},
{n:"Educators",r:"Teachers & mentors",skin:"#8d5a3b",hair:"#d9d4cc",style:"afro",top:"#b8932c"},
{n:"Gamers",r:"Players & strategists",skin:"#f1d2b6",hair:"#8a5a2b",style:"long",top:"#d4af37"},
{n:"Communities",r:"Leaders & organizers",skin:"#a86b45",hair:"#0e0a07",style:"wrap",top:"#9c7a1c"}];
function hair(p){const h=p.hair;switch(p.style){
case"afro":return`<circle cx="60" cy="50" r="34" fill="${h}"/>`;
case"locs":return`<path d="M28 52q0-34 32-34t32 34v44h-10v-40h-44v40h-10z" fill="${h}"/>`;
case"bun":return`<circle cx="60" cy="22" r="11" fill="${h}"/><path d="M33 56q0-28 27-28t27 28q-6-14-27-15q-21 1-27 15z" fill="${h}"/>`;
case"long":return`<path d="M31 58q0-32 29-32t29 32v42h-9v-44q-20-14-40 0v44h-9z" fill="${h}"/>`;
case"wrap":return`<path d="M30 52q2-34 30-34t30 34q-30-12-60 0z" fill="#d4af37"/><path d="M34 40q26-14 52 0" stroke="#9c7a1c" stroke-width="3" fill="none"/>`;
default:return`<path d="M34 52q0-24 26-24t26 24q-10-10-26-10t-26 10z" fill="${h}"/>`;}}
(document.getElementById('ppl')||{}).innerHTML=people.map(p=>`<div class="person"><div class="frame"><svg viewBox="0 0 120 160">
<path d="M14 160q4-44 46-46t46 46z" fill="${p.top}"/><rect x="52" y="78" width="16" height="22" fill="${p.skin}"/>
${p.style==='afro'||p.style==='locs'||p.style==='long'?hair(p):''}
<ellipse cx="60" cy="60" rx="24" ry="28" fill="${p.skin}"/>
${p.style!=='afro'&&p.style!=='locs'&&p.style!=='long'?hair(p):''}
<path d="M44 120l16 14 16-14" stroke="#1a1405" stroke-width="2" fill="none" opacity=".4"/></svg></div>
<h4>${p.n}</h4><small>${p.r}</small></div>`).join('');
const alloc=[["Foundation / Treasury",50],["Community & Adoption",15],["Creator Economy Rewards",10],["Developer / Ecosystem Grants",7],["Network Incentives",5],["Liquidity & Market Infrastructure",5],["Team & Contributors (vested)",5],["Strategic Partnerships",3]];
(document.getElementById('alloc')||{}).innerHTML=alloc.map(([t,v])=>`<div class="row"><div class="t"><span>${t}</span><span>${v}%</span></div><div class="b"><i style="width:${v*2}%"></i></div></div>`).join('');
const road=[["Research","Legal, architecture, token simulations"],["Foundation","Entity, test contracts, brand, docs"],["Wallet Alpha","Wallet, identity, permissions"],["Switchboard","Profiles, communities, commerce pilot"],["Expansion","MI-NARRATIVE & R›O›K pilots"],["Data Market","Consent receipts pilot"],["Intelligence","Permission-aware AI"],["Governance","Grants & treasury proposals"]];
(document.getElementById('road')||{}).innerHTML=road.map(([h,p],i)=>`<div class="step"><div class="dot"><b>${i}</b></div><h4>${h}</h4><p>${p}</p></div>`).join('');
