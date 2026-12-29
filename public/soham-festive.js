// Soham Enterprises | New Year 2027
// Place in public/soham-festive.js. Load once after the page is interactive.
(() => {
'use strict';
if (document.getElementById('soham-festive-2027')) return;
const host = document.createElement('div');
host.id = 'soham-festive-2027';
host.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:99999';
const root = host.attachShadow({ mode: 'open' });
root.innerHTML = `<style>
*{box-sizing:border-box}
button,a{display:flex;align-items:center;gap:18px}

h2{font:normal clamp(30px,3vw,54px) Georgia;letter-spacing:-.045em;margin:8px 0}

.clock{display:flex;text-align:center}
.clock b{font-weight:400}

canvas{position:fixed;inset:0;pointer-events:none;z-index:4}

a,button{cursor:pointer;text-decoration:none;color:inherit;font:bold 14px Arial;background:none;border:none;padding:0}
.pill{padding:15px 23px;border-radius:40px;background:#104534;color:white;justify-content:center}
.gold{background:linear-gradient(120deg,#ffe4a0,#e7b966);color:#18382b}
.label{color:#f6d591}
.label,small{font:bold 11px Arial;letter-spacing:2.3px;text-transform:uppercase}
p{line-height:1.65;font-size:17px;max-width:min(40vw,475px);margin:0 0 30px;color:#f2efe5}
dialog{background:#073828;color:ivory;text-align:center;border:1px solid #e6bb71;border-radius:20px;padding:56px 28px;width:min(92vw,480px)}
dialog::backdrop{background:#001809ad;backdrop-filter:blur(6px)}
dialog p{max-width:360px;margin:18px auto 30px}
dialog a{width:fit-content;margin:auto}
#closeBtn{position:absolute;right:18px;top:12px;font-size:30px}
#year{font:italic 78px Georgia;color:#ffdc91}
#year.show{animation:rise .9s both}
@keyframes rise{from{opacity:0;transform:translateY(40px) scale(.3)}
}
#lights{position:absolute;top:0;left:0;width:100%;height:32px;pointer-events:none}
#lights circle{fill:#ffe8ad;filter:drop-shadow(0 0 5px orange);animation:glow 2s infinite alternate}
@keyframes glow{to{opacity:.4}
}
svg{flex:none}

:host{font:14px Arial}
dialog,.dock,dialog a{pointer-events:auto}
dialog{margin:auto}
dialog::backdrop{pointer-events:auto}
.dock{display:flex;position:fixed;right:18px;bottom:22px;align-items:center;background:#103b2df5;color:#ffdf92;border:1px solid #d4af37;border-radius:40px;box-shadow:0 4px 16px #0003;padding:4px 8px}
.dock button{padding:8px;justify-content:center;font-size:21px}
.dock #countdown{display:block;font-size:12px;line-height:1.4;border-inline:1px solid #ffffff30;padding:0 12px}
.clock{font:12px Arial;gap:3px;justify-content:center;color:white}
.clock b,.clock b+b{min-width:0;padding:0;border:0}
.clock small{display:inline;color:inherit;letter-spacing:0;font-size:0}
.clock b:not(:last-child):after{content:":"}
.dock:has(#snow[aria-pressed=false]) button:not(#snow){display:none}
#lights{position:fixed}
#flakes{inset:0}
#oil svg{width:22px;height:29px}
@media(max-width:768px){.dock{bottom:76px;right:10px}
}
 </style>
<svg id=lights></svg><div class=dock><button id=gift title="Open your fragrance gift">&#127873;</button><button id=oil title="Magic oil bottle"><svg viewBox="0 0 24 32"><rect x="8" y="1" width="8" height="9" rx="4" fill="#efc476"/><path d="M6 8H18V14Q22 15 22 19V28Q22 31 19 31H5Q2 31 2 28V19Q2 15 6 14Z" fill="#a55318" stroke="#ffe6a1"/><path d="M6 11H18M3 23H21" stroke="#ffe6a1" stroke-width="6"/></svg></button><div id=countdown style="text-align:center;font-family:Arial;font-weight:bold"><span id=titleText>2027 · IST</span><div id=timer class=clock></div></div><button id=snow aria-label="Toggle effects">&#10052;</button></div><dialog id=modal aria-labelledby=heading><button id=closeBtn aria-label=Close>×</button><div class=label id=tag></div><div id=year></div><h2 id=heading></h2><p id=wish></p><a class="pill gold" id=link href="/products">Explore Collection &rarr;</a><canvas id=burst></canvas></dialog><canvas id=flakes></canvas>
`;
document.body.appendChild(host);
const $=id=>root.getElementById(id),modal=$('modal'),r=Math.random;
let active=!matchMedia('(prefers-reduced-motion: reduce)').matches,particles=[],end=Date.parse('2027-01-01T00:00:00+05:30'),demo=0,last=0,shown=false;
function size(){for(let c of [$('flakes'),$('burst')]){c.width=innerWidth;c.height=innerHeight}
let s='';for(let x=0;x<innerWidth;x+=180){s+='<path stroke="#a68c50" fill="none" d="M'+x+' 0q90 36 180 0"/>';for(let j=0;j<6;j++)s+='<circle cx="'+(x+j*30)+'" cy="'+(2+j*(6-j)*2)+'" r="2.6" style="animation-delay:-'+r()*3+'s"/>'}$('lights').innerHTML=s}
size();window.addEventListener('resize', size);
function toggle(){ $('lights').style.display=active?'':'none';$('snow').style.opacity=active?1:.4;$('snow').title=active?'Turn effects off':'Turn effects on';$('snow').setAttribute('aria-pressed',active)}
toggle();
$('snow').onclick=()=>{
  active=!active;
  toggle();
  if(active) requestAnimationFrame(frame);
};
let snow=Array.from({length:100},()=>[r(),r(),r()*2.6+.9]);
function frame(t){let c=$('flakes'),g=c.getContext('2d'),w=c.width,h=c.height;g.clearRect(0,0,w,h);
if(active)for(let f of snow){f[1]=(f[1]+f[2]*.00045)%1;g.fillStyle='#ffffffdc';g.shadowColor='rgba(41,61,78,.32)';g.shadowBlur=4;g.beginPath();g.arc(f[0]*w+12*Math.sin(t/1600+f[0]*30),f[1]*h,f[2],0,7);g.fill()}
if(modal.open&&active&&$('year').textContent==='2027'){g=$('burst').getContext('2d');g.clearRect(0,0,w,h);if(t-last>460){last=t;let x=r()*w,y=r()*h*.7;for(let j=0;j<90;j++){let a=r()*6.28,v=r()*5;particles.push([x,y,v*Math.cos(a),v*Math.sin(a),1])}}
particles=particles.filter(p=>p[4]>0);for(let p of particles){g.globalAlpha=p[4];g.fillStyle='#ffda78';g.fillRect(p[0]+=p[2],p[1]+=p[3],2,3);p[3]+=.045;p[4]-=.015}g.globalAlpha=1}
if(active) requestAnimationFrame(frame);
}
if(active) requestAnimationFrame(frame);
function show(tag,y,h,p){$('tag').textContent=tag;$('year').textContent=y;$('heading').textContent=h;$('wish').textContent=p;$('link').style.display=y==='\u2726'?'flex':'none';$('year').className=active?'show':'';if(!modal.open)modal.showModal()}
function celebrate(){show('Soham Enterprises','2027','Happy New Year!','May your year be filled with the fragrance of success, happiness and prosperity.')}
$('oil').onclick=celebrate;
let gifts=[['Lavender','May you find a quiet moment for yourself in every busy day.'],['Peppermint','May a fresh idea become your favourite project this year.'],['Anise','May the little surprises of 2027 bring you lasting joy.']],index=Math.floor(r()*3);
$('gift').onclick=()=>{let [name,msg]=gifts[index++%3];show('Your fragrance for 2027','\u2726',name+' Oil',msg)}
$('closeBtn').onclick=()=>modal.close();modal.onclose=()=>{demo=0;particles=[];$('burst').width=innerWidth;$('year').className=''}


// Midnight in India, irrespective of the visitor's local time zone.
const timer = $('timer');
let welcomed = false;
let previous = -1;
function tick() {
  const now = Date.now();
  const n = Math.max(0, Math.ceil((end - now) / 1000));
  if (n === previous) return;
  previous = n;
  if (!n) {
    $('titleText').textContent = 'Happy New Year 2027!';
    timer.style.display = 'none';
    if (!welcomed && now < end + 86400000) {
      welcomed = true;
      demo = 0;
      celebrate();
    }
    return;
  }
  timer.innerHTML = [86400,3600,60,1].map((v,i) => {
    const value = Math.floor(n/v) % [Infinity,24,60,60][i];
    const unit = ['Days','Hours','Minutes','Seconds'][i];
    return '<b>'+String(value).padStart(2,'0')+'<small>'+unit+'</small></b>';
  }).join('');
  if (n <= 10 && !shown) {
    shown = true;
    demo = end;
  }
  if (demo) show('Midnight · 31 December', n, 'Almost 2027', 'Count down with Soham Enterprises');
}
function schedule() {
  tick();
  if (previous > 0) setTimeout(schedule, Math.max(10, 1000 - Date.now() % 1000));
}
schedule();
document.addEventListener('visibilitychange', tick);
})();
