(()=>{
const D=document,H=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],fx=H.classList.contains('fx'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=k=>k*k*(3-2*k);
// メニュー
const m=$('.mb'),n=$('#mn'),hd=$('.hd'),mt=m.innerHTML;
const menu=o=>{n.hidden=!o;m.setAttribute('aria-expanded',o);m.innerHTML=o?m.dataset.c:mt;D.body.style.overflow=o?'hidden':'';if(o)hd.classList.remove('up')};
m.onclick=()=>menu(n.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!n.hidden){menu(false);m.focus()}});addEventListener('pageshow',e=>{if(e.persisted)menu(false)});
// いま営業中かどうか（日本時間）
const live=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value])),h=+p.hour,k=h>=17||h<2?'o':h===2?'l':h===3?'e':'s';$$('.live').forEach(x=>{x.textContent=x.dataset[k];x.classList.toggle('on',k==='o'||k==='l')})};live();setInterval(live,30000);
// 表紙の動画
const hero=$('.hero'),v=$('.hero video');let held=!fx;
if(v){const s=$('.stop'),a=s.textContent,set=p=>{held=p;p?v.pause():v.play().catch(()=>{});s.textContent=p?s.dataset.p:a;s.setAttribute('aria-pressed',p)};s.onclick=()=>set(!held);if(held)set(true)}
if(!fx){let y=0;return}
$$('main h1,main h2').forEach(h=>{if(h.closest('.hero'))return;const b=$$('.nb',h);if(b.length){b.forEach((x,i)=>x.style.setProperty('--i',i));h.classList.add('hw')}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.1,rootMargin:'0px 0px -6% 0px'});$$('.hw,.rv').forEach(x=>io.observe(x));
// スクロール：コテの窓がひらく／料理が入れかわる
const dish=$('.dish'),ds=$$('.ds'),cnt=$('.cnt b');let prev=scrollY,tick=0;
const pin=x=>{const r=x.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};
function frame(){tick=0;const W=innerWidth,V=innerHeight;
 if(hero){const p=pin(hero),q=ease(cl(p/.62)),kw=$('.veil').clientWidth,need=Math.max(W/(kw*.8),V/(kw*.42))*1.35;hero.style.setProperty('--p',p.toFixed(4));hero.style.setProperty('--q',q.toFixed(4));hero.style.setProperty('--z',(need*q**2.4).toFixed(3));hero.style.setProperty('--a',cl((p-.6)/.16).toFixed(3));
  if(!held){const far=scrollY>hero.offsetHeight;if(far!==v.paused)far?v.pause():v.play().catch(()=>{})}}
 if(dish){const p=pin(dish)*(ds.length-.35);let c=1;ds.forEach((s,i)=>{const k=i?ease(cl((p-i+.55)/.55)):1;s.style.setProperty('--k',k.toFixed(4));if(k>.5)c=i+1});if(cnt.textContent!=c)cnt.textContent=c}}
const kick=()=>{if(!tick){tick=1;requestAnimationFrame(frame)}};
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-prev)>6&&n.hidden){hd.classList.toggle('up',y>prev&&y>160);prev=y}kick()},{passive:true});addEventListener('resize',kick);hd.addEventListener('focusin',()=>hd.classList.remove('up'));kick();
// 鉄板をこそげる
$$('.pl').forEach(b=>{const c=$('canvas',b),g=c.getContext('2d'),im=new Image,hint=$('.hint span',b);let last=null,cut=0,ready=0,ok=0;
 const paint=()=>{const w=b.clientWidth,h=b.clientHeight,d=Math.min(2,devicePixelRatio||1);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);const s=Math.max(w/im.width,h/im.height);g.globalCompositeOperation='source-over';g.drawImage(im,(w-im.width*s)/2,(h-im.height*s)/2,im.width*s,im.height*s);g.globalCompositeOperation='destination-out';cut=0;ready=1};
 const finish=()=>{if(ok)return;ok=1;b.classList.add('done');hint.textContent=$('.hint',b).dataset.d};
 const go=e=>{if(!ready||ok)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,w=Math.max(70,r.width*.15);if(last){const dx=x-last[0],dy=y-last[1],l=Math.hypot(dx,dy);if(l<3)return;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(last[0]-dx/l*8,last[1]-dy/l*8);g.lineTo(x,y);g.stroke();cut+=l*w;if(cut>r.width*r.height*.62)finish()}last=[x,y]};
 c.addEventListener('pointerdown',e=>{last=null;go(e);if(e.pointerType==='mouse')c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons){last=null;return}go(e)});c.addEventListener('pointerup',()=>last=null);c.addEventListener('pointercancel',()=>last=null);
 $('.sb',b).onclick=finish;
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();im.onload=()=>{paint();let w=b.clientWidth;addEventListener('resize',()=>{if(!ok&&b.clientWidth!==w){w=b.clientWidth;paint()}})};im.src=c.dataset.src}},{rootMargin:'600px'}).observe(b)});
})();
