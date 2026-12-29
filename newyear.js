/* ── Workspace New Year 2027 (loaded by celebrate.js only on its dates, after the page is ready) ──
   Light by design: the show runs on every page load (about 13 s), then ONE still frame is drawn and every loop and
   animation stops. The gold button plays it again. A slow device drops to fewer sparks, then to the still picture.
   Account menu → "New Year look" turns it off for this browser. Reduced motion → still picture, no button.
   Art sits only in empty space: the canvas is behind the cards and everything readable is cut out of it. */
(function(){
if(window.NY27)return;
var KEY_OFF='ny27_off',KEY_LITE='ny27_lite',GOLD=['#fff3c4','#ffd980','#f3b94a','#ffe9a6'];
function q(s){return document.querySelector(s);}
function get(s,k){try{return s.getItem(k);}catch(e){return null;}}
function set(s,k,v){try{if(v===null)s.removeItem(k);else s.setItem(k,v);}catch(e){}}
function f(n){return n.toFixed(1);}
function rng(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function rect(e){var r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};}
var still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var stage=q('#chooserStage'),body=stage&&stage.querySelector('.dh-body'),tb=stage&&stage.querySelector('.dh-tb'),hero=stage&&stage.querySelector('.dh-hero'),grid=stage&&stage.querySelector('.app-grid'),eyebrow=stage&&stage.querySelector('.dh-eyebrow');
if(!grid||!eyebrow)return;

var css=document.createElement('style');css.textContent=
 '.ny{pointer-events:none;user-select:none;-webkit-user-select:none}.ny svg{display:block;overflow:visible}'
+'.ny-strands{position:absolute;left:0;right:0;top:100%;overflow:hidden;z-index:1}'
+'.ny-fw{position:absolute;z-index:1;display:block}'
+'.ny-lock{position:absolute;z-index:2;display:flex;flex-direction:column;align-items:center;white-space:nowrap;line-height:1;font-family:var(--font-display),Georgia,serif}'
+'.ny-lock.row{flex-direction:row;gap:26px}.ny-txt{display:flex;flex-direction:column;align-items:center}.ny-lock.row .ny-txt{align-items:flex-start}'
+'.ny-lock b{font-weight:400;display:block}.ny-hi{line-height:1.2}.ny-from{font-family:var(--font-body),sans-serif;color:rgba(255,246,222,.86);letter-spacing:.02em;margin-top:.45em}'
+'.ny-year{display:flex;letter-spacing:-.01em;filter:drop-shadow(0 3px 10px rgba(0,0,0,.45))}.ny-year b{line-height:1}.ny-roll{display:block;height:1em;overflow:hidden}.ny-roll span{display:block;transform:translateY(-1em)}'
+'.ny-metal{color:transparent;-webkit-text-fill-color:transparent;background-image:linear-gradient(105deg,rgba(255,255,255,0) 44%,rgba(255,255,255,.95) 50%,rgba(255,255,255,0) 56%),linear-gradient(180deg,#fff8dc 8%,#fbe09a 30%,#e6b04a 50%,#b57a22 56%,#f3cd76 70%,#fff0bd 84%,#c08a30 96%);background-size:320% 100%,100% 100%;background-position:130% 0,0 0;background-repeat:no-repeat;-webkit-background-clip:text;background-clip:text}'
+'.ny-hi.ny-metal{background-image:linear-gradient(105deg,rgba(255,255,255,0) 44%,rgba(255,255,255,.95) 50%,rgba(255,255,255,0) 56%),linear-gradient(180deg,#fffaea 22%,#ffe6a6 52%,#eebb55 82%)}'
+'.ny-slot{position:relative;flex:none;overflow:hidden;pointer-events:none}'
+'.ny-play .ny-metal{animation:ny-shine 4s ease-in-out 2.4s 2}.ny-play .ny-roll span{animation:ny-roll 1.5s cubic-bezier(.7,-.1,.2,1.12) .7s backwards}.ny-play .ny-tw{animation:ny-tw 3s ease-in-out infinite}'
+'@keyframes ny-shine{0%{background-position:130% 0,0 0}60%,100%{background-position:-40% 0,0 0}}@keyframes ny-roll{from{transform:translateY(0)}}@keyframes ny-tw{0%,100%{opacity:1}50%{opacity:.45}}'
+'.ny-on .dbd-fruit{visibility:hidden}'
+'.ny-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;position:relative;margin:-8px 0 -8px 8px;height:34px;padding:0 16px 0 12px;border-radius:999px;border:0;background:linear-gradient(180deg,#fff0bd,#f3cd76 45%,#dca23c);color:#2a1d05;font:700 13px/1 var(--font-body),sans-serif;letter-spacing:.005em;text-transform:none;cursor:pointer;white-space:nowrap;flex:none;pointer-events:auto;box-shadow:0 4px 16px rgba(226,170,70,.35),inset 0 1px 0 rgba(255,255,255,.65);transition:filter .2s,transform .2s}'
+'.ny-btn::after{content:"";position:absolute;inset:-5px}.ny-btn:hover{filter:brightness(1.08);transform:translateY(-1px)}.ny-btn:active{transform:none}.ny-btn:focus-visible{outline:2px solid #ffe6a6;outline-offset:3px}.ny-btn svg{width:18px;height:18px;flex:none;overflow:visible}'
+'.ny-nudge{animation:ny-nudge 1.1s ease-out 2}@keyframes ny-nudge{0%{box-shadow:0 0 0 0 rgba(255,217,128,.65),0 4px 16px rgba(226,170,70,.35)}100%{box-shadow:0 0 0 16px rgba(255,217,128,0),0 4px 16px rgba(226,170,70,.35)}}'
+'.ny-slot>.ny-btn{position:absolute;z-index:3;left:50%;bottom:10px;margin:0;height:38px;font-size:14px;transform:translateX(-50%)}'
+'@media(prefers-reduced-motion:reduce){.ny-btn{transition:none}}';
document.head.appendChild(css);

function spark(x,y,r,c){var k=.13*r;return '<path d="M'+f(x)+' '+f(y-r)+'Q'+f(x+k)+' '+f(y-k)+' '+f(x+r*.62)+' '+f(y)+'Q'+f(x+k)+' '+f(y+k)+' '+f(x)+' '+f(y+r)+'Q'+f(x-k)+' '+f(y+k)+' '+f(x-r*.62)+' '+f(y)+'Q'+f(x-k)+' '+f(y-k)+' '+f(x)+' '+f(y-r)+'Z" fill="'+c+'"/>';}
function star(x,y,r,rot){var d='';for(var k=0;k<10;k++){var a=rot-Math.PI/2+k*Math.PI/5,z=k%2?r*.42:r;d+=(k?'L':'M')+f(x+Math.cos(a)*z)+' '+f(y+Math.sin(a)*z);}return '<path d="'+d+'Z" fill="url(#nyStar)"/>';}
function strands(w,H,step,waves){var R=rng(31),line='',beads='',ends='',n=Math.floor(w/step);
 for(var i=0;i<=n;i++){var x=(i+.5)*step;if(x>w-2)break;var env=.42+.3*Math.pow(Math.abs(Math.sin(x/w*Math.PI*waves)),1.6)+.2*(R()-.5),kind=i%6===0?'star':i%6===3?'ball':i%2?'spark':'dot',er=Math.min(9,H*(kind==='star'||kind==='spark'?.1:kind==='ball'?.055:.026)),L=Math.min(Math.max(H*.2,Math.min(1,env+(i%3?0:.14))*H*.84),H-er*1.15);
  line+='M'+f(x)+' 0V'+f(L-er*.8);
  for(var y=H*.1+R()*H*.09;y<L-er*1.6;y+=H*(.12+R()*.1))beads+='M'+f(x)+' '+f(y)+'h.01';
  if(i%3===0)ends+='<circle class="ny-tw" style="animation-delay:-'+(R()*3).toFixed(2)+'s" cx="'+f(x)+'" cy="'+f(L)+'" r="'+f(er*2.7)+'" fill="url(#nyGlow)"/>';
  ends+=kind==='star'?star(x,L,er*1.15,(R()-.5)*.3):kind==='ball'?'<circle cx="'+f(x)+'" cy="'+f(L)+'" r="'+f(er)+'" fill="url(#nyBall)"/>':kind==='spark'?spark(x,L,er,'#ffeeb8'):'<circle cx="'+f(x)+'" cy="'+f(L)+'" r="'+f(Math.max(1,er))+'" fill="#e2b659"/>';}
 return '<svg width="'+w+'" height="'+H+'" viewBox="0 0 '+w+' '+H+'" aria-hidden="true"><defs><radialGradient id="nyBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f0c45e"/><stop offset="1" stop-color="#96661a"/></radialGradient><linearGradient id="nyStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe3"/><stop offset=".5" stop-color="#f7cf6d"/><stop offset="1" stop-color="#b9801f"/></linearGradient><radialGradient id="nyGlow"><stop offset="0" stop-color="#fff3cc" stop-opacity=".95"/><stop offset=".3" stop-color="#ffcf6b" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs>'
  +'<path d="'+line+'" stroke="#e2b659" stroke-width=".7" stroke-opacity=".5" fill="none"/><path d="'+beads+'" stroke="#f3d998" stroke-width="1.9" stroke-linecap="round" fill="none"/>'+ends+'</svg>';}

/* ---------- fireworks: position at any time is a formula, so the show and the still frame are the same drawing ---------- */
var glow,VG=[[24,17],[19,22],[29,22],[21.5,27],[26.5,27],[24,32]];/* VG = DalOS Vision's grape mark, on its 48x48 grid */
function sprite(){if(glow)return glow;glow=document.createElement('canvas');glow.width=glow.height=64;var c=glow.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,250,230,1)');g.addColorStop(.18,'rgba(255,225,150,.75)');g.addColorStop(.45,'rgba(245,180,70,.2)');g.addColorStop(1,'rgba(245,170,60,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return glow;}
function parts(sp,n,lite){var R=rng(101+n*37),out=[],k,a,z,m,v,u=.085,N=sp.type==='willow'?96:sp.type==='grape'?0:Math.round(84+sp.r*.6);if(lite)N=Math.round(N*.5);
 if(sp.type==='grape'){VG.forEach(function(g){var X=(g[0]-24)*u,Y=(g[1]-23)*u;out.push([X,Y,.95,1,1]);[[2.95,24],[1.9,14]].forEach(function(m,j){if(lite&&j)return;for(k=0;k<m[1];k++){a=k/m[1]*Math.PI*2;out.push([X+Math.cos(a)*m[0]*u,Y+Math.sin(a)*m[0]*u,.4+R()*.6,k%2]);}});});
  for(k=0;k<5;k++)out.push([0,(-9-k*.75)*u,.9,0]);for(k=1;k<9;k++){z=k/8;out.push([(6*z*(1-z)+5*z*z)*u,(-12*(1-z)*(1-z)-26*z*(1-z)-11*z*z)*u,.9,0]);}}
 for(k=0;k<N;k++){z=R()*2-1;a=R()*Math.PI*2;m=Math.sqrt(1-z*z);v=sp.type==='willow'?.55+R()*.45:.9+R()*.12;out.push([Math.cos(a)*m*v,z*v,R(),R()*4|0]);}
 if(sp.type==='double')for(k=0;k<34;k++){a=k/34*Math.PI*2;out.push([Math.cos(a)*.46,Math.sin(a)*.46,R(),0]);}
 return out;}
function burst(c,sp,t,n,A,lite){var up=.95,w=sp.type==='willow',g=sp.type==='grape',life=w?3.6:g?3.4:2.7,G=sprite(),x=sp.x,y=sp.y,r=sp.r;if(t<0||t>up+life)return;
 if(t<up){var p=t/up;for(var j=0;j<9;j++){var pp=Math.max(0,p-j*.022),yy=sp.from+(y-sp.from)*(1-Math.pow(1-pp,2.2)),sz=Math.max(2,r*.05)*(1-j/11)*2.4;c.globalAlpha=A*(1-j/9)*.8*(1-p*.4);c.drawImage(G,x+Math.sin(pp*7+n)*r*.02-sz/2,yy-sz/2,sz,sz);}return;}
 t-=up;var pk=lite?'pl':'pf',P=sp[pk]||(sp[pk]=parts(sp,n,lite)),drag=w?1.7:2.5,gr=r*(w?.17:g?.015:.085),tail=w?.8:g?.1:.46,S=lite?3:5;
 if(t<.3){var fl=r*(1.1+t*2);c.globalAlpha=A*(1-t/.3)*.7;c.drawImage(G,x-fl/2,y-fl/2,fl,fl);}
 if(!g){var hz=r*2.3;c.globalAlpha=A*.2*Math.max(0,1-t/life);c.drawImage(G,x-hz/2,y-hz/2,hz,hz);}
 var fade=t<life*.45?1:Math.pow(Math.max(0,1-(t-life*.45)/(life*.55)),1.2),lw=Math.max(.9,r*.0125),ks=[],s,i;c.lineCap='round';
 for(i=0;i<=S;i++){s=Math.max(0,t-tail*i/S);ks.push([r*(1-Math.exp(-drag*s)),gr*s*s/(1+.55*s)]);}
 P.forEach(function(e){var a=A*fade*(.6+.4*e[2]);if(t>life*.45)a*=.45+.55*Math.abs(Math.sin(t*13+e[2]*40));if(a<.02)return;var hx=x+e[0]*ks[0][0],hy=y+e[1]*ks[0][0]+ks[0][1],px=hx,py=hy;c.strokeStyle=GOLD[e[3]];
  for(var j=1;j<=S;j++){var bx=x+e[0]*ks[j][0],by=y+e[1]*ks[j][0]+ks[j][1];c.globalAlpha=a*(1-(j-1)/S)*.75;c.lineWidth=lw*(1-(j-1)/S*.7);c.beginPath();c.moveTo(px,py);c.lineTo(bx,by);c.stroke();px=bx;py=by;}
  var z=e[4]?r*.8:Math.max(3.4,r*(g?.05:.06));c.globalAlpha=a;c.drawImage(G,hx-z/2,hy-z/2,z,z);});}

var home=eyebrow,btn=null,SAY={now:'Happy New Year!',again:'Celebrate again'};
function say(k){if(btn)btn.lastElementChild.textContent=SAY[k];}
var els=[],show=null,raf=0,lastKey='',playing=false,off=get(localStorage,KEY_OFF)==='1',lite=get(sessionStorage,KEY_LITE)==='1';
function add(host,cls,html){var d=document.createElement('div');d.className='ny '+cls;d.setAttribute('aria-hidden','true');d.innerHTML=html||'';host.appendChild(d);els.push(d);return d;}
/* text lines + cards that art may never touch, in viewport px */
function solid(){var out=[],R=document.createRange(),w=document.createTreeWalker(hero,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){if(!n.nodeValue.trim()||n.parentElement.closest('.ny'))continue;R.selectNodeContents(n);[].forEach.call(R.getClientRects(),function(r){out.push({l:r.left-6,t:r.top-3,w:r.width+12,h:r.height+6,rad:6});});}
 [].forEach.call(stage.querySelectorAll('.app-card,.app-admin-strip,.ny-btn'),function(e){var r=rect(e);if(r.w)out.push({l:r.l-1,t:r.t-1,w:r.w+2,h:r.h+2,rad:parseFloat(getComputedStyle(e).borderTopLeftRadius)||0});});return out;}
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.min(r,h/2));else c.rect(x,y,w,h);c.fill();}
function fire(host,a,spots){/* a = area in viewport px */
 var cv=document.createElement('canvas'),W=Math.round(a.r-a.l),H=Math.round(a.b-a.t),dpr=Math.min(1.5,window.devicePixelRatio||1),h=rect(host);cv.className='ny ny-fw';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='left:'+Math.round(a.l-h.l+host.scrollLeft)+'px;top:'+Math.round(a.t-h.t+host.scrollTop)+'px;width:'+W+'px;height:'+H+'px';cv.width=W*dpr;cv.height=H*dpr;host.insertBefore(cv,host.firstChild);els.push(cv);
 var c=cv.getContext('2d'),S=spots.map(function(s){return {x:s[0]-a.l,y:s[1]-a.t,r:s[2],type:s[3]||'peony',age:s[4]||1,from:H+10};}),holes=[],soft=[];
 show={cv:cv,cut:function(){holes=solid().map(function(b){return [b.l-a.l,b.t-a.t,b.w,b.h,b.rad];}).filter(function(b){return b[0]<W&&b[1]<H&&b[0]+b[2]>0&&b[1]+b[3]>0;});soft=[].map.call(stage.querySelectorAll('.ny-hi,.ny-from'),function(e){var r=rect(e);return [r.l-a.l,r.t-a.t+r.h*.14,r.w,r.h*.72];});},
  frame:function(fn){c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.globalAlpha=.3;soft.forEach(function(b){for(var i=0;i<9;i++){var g=26-i*3.2;rr(c,b[0]-g,b[1]-g,b[2]+2*g,b[3]+2*g,g+6);}});c.globalAlpha=1;holes.forEach(function(b){rr(c,b[0],b[1],b[2],b[3],b[4]);});},
  rest:function(A){S.forEach(function(s,i){burst(c,s,.95+(s.type==='grape'?s.age:s.type==='willow'?s.age*.95:s.age*.78),i,A,lite);});},
  at:function(T,seq){seq.forEach(function(st,n){if(T>=st)burst(c,S[n%S.length],T-st,n%S.length,1,lite);});},n:S.length};}
function stop(){cancelAnimationFrame(raf);raf=0;playing=false;stage.classList.remove('ny-play');}
function rest(){var was=playing;stop();say('again');if(was&&btn&&!off){btn.classList.remove('ny-nudge');void btn.offsetWidth;btn.classList.add('ny-nudge');}if(show){show.cut();show.frame(function(){show.rest(1);});}}
function visible(){return !document.hidden&&stage.style.display!=='none';}
/* big = pressed the button: more bursts, closer together */
function play(big){if(!show||still){rest();return;}stop();show.cut();void stage.offsetWidth;stage.classList.add('ny-play');playing=true;say('now');if(btn)btn.classList.remove('ny-nudge');
 var seq=[],i,N=big?16:9,gap=big?.6:.95;for(i=0;i<N;i++)seq.push(.35+i*gap);var end=seq[N-1]+3.4,T=0,t0=0,slow=0,last=0,cnt=0,sum=0;
 raf=requestAnimationFrame(function tick(now){if(!visible()||!show){rest();return;}var dt=last?now-last:16;last=now;t0=t0||now;T+=Math.min(dt,100)/1000;
  if(dt<400){cnt++;sum+=dt;}if(cnt===40){var avg=sum/cnt;cnt=sum=0;if(avg<=34)slow=0;else if(!lite){lite=true;set(sessionStorage,KEY_LITE,'1');}else if(++slow>1){rest();return;}}
  if(T>=end||now-t0>end*1000+3000){rest();return;}
  show.frame(function(){show.at(T,seq);if(T>end-1)show.rest(T-end+1);});raf=requestAnimationFrame(tick);});}

function lock(host,o){var txt='<div class="ny-txt"><b class="ny-hi ny-metal" style="font-size:'+o.g+'px">Happy New Year</b>'+(o.row?'<span class="ny-from" style="font-size:'+o.from+'px">from all of us at Daltex</span>':'')+'</div>',yr='<div class="ny-year" style="font-size:'+o.s+'px"><b class="ny-metal">202</b><i class="ny-roll" style="font-style:normal"><span><b class="ny-metal">6</b><b class="ny-metal">7</b></span></i></div>';
 var d=add(host,'ny-lock'+(o.row?' row':''),o.only==='year'?yr:o.only==='text'?txt.replace('</div>','<span class="ny-from" style="font-size:'+o.from+'px">from all of us at Daltex</span></div>'):o.row?yr+txt:txt+yr+'<span class="ny-from" style="font-size:'+o.from+'px">from all of us at Daltex</span>'),h=rect(host);
 d.style.left=Math.round(o.x-h.l+host.scrollLeft-d.offsetWidth/2)+'px';d.style.top=Math.round(o.y-h.t+host.scrollTop-d.offsetHeight/2)+'px';return d;}
function clear(){stop();if(btn)home.appendChild(btn);document.body.classList.toggle('ny-on',!off);els.forEach(function(e){e.remove();});els=[];show=null;}
function banner(H,o){var ph=innerWidth<=760,s=document.createElement('div');s.className='ny ny-slot';s.setAttribute('aria-hidden','true');s.style.cssText='height:'+H+'px;margin:'+(ph?'-22px -16px 10px':'-14px -56px 0');body.insertBefore(s,hero);els.push(s);if(ph&&btn){s.removeAttribute('aria-hidden');s.appendChild(btn);}
 var b=rect(s),cx=(b.l+b.r)/2,cy=b.t+b.h/2+o.dy,k=o.k,wide=b.w>600,sp=[[cx-4,cy-34*k,118*k,'willow',1.05],[b.r-(wide?70:46),wide?cy+4:b.t+82,wide?50:48,'grape',1.15],[b.l+(wide?78:46),wide?cy-4:b.t+86,wide?56:50,'double',.85],[b.l+(wide?150:40),b.b-34,30,'peony',.75],[b.r-(wide?138:40),b.b-36,wide?26:33,'peony',.95]];
 if(wide)sp[0]=[cx-.13*b.w,cy-22,105*k,'willow',1.05];lock(s,{x:cx,y:cy,s:o.s,g:o.g,from:o.from||12.5,row:o.row});fire(s,b,sp);}
function build(){clear();if(off)return;var W=innerWidth,ph=W<=760,sh=ph?38:W<=1160?46:Math.max(18,Math.min(W<1600?60:78,(rect(btn||eyebrow).t-rect(tb).b+body.scrollTop)-5)),st=add(tb,'ny-strands');st.style.height=sh+'px';st.innerHTML=strands(W,sh,ph?10:Math.max(sh<30?9:11,sh*.27),ph?3:W<1600?4:5);
 if(W<=1160){if(ph)banner(btn?268:222,{s:112,g:27,dy:btn?-8:16,k:1});else banner(168,{s:112,g:33,from:14,dy:16,k:.85,row:1});return;}
 var B=rect(body),t0=B.t,g=rect(grid),last=[].filter.call(grid.children,function(e){return e.offsetHeight;}).pop(),gb=rect(last).b,first=rect(grid.querySelector('.app-card')),bot=B.b-62,hl=0;
 [].forEach.call(hero.querySelectorAll('.dh-eyebrow>*,.dh-headline'),function(e){if(e.classList.contains('dh-headline')){var R=document.createRange();R.selectNodeContents(e);[].forEach.call(R.getClientRects(),function(r){hl=Math.max(hl,r.right);});}else hl=Math.max(hl,rect(e).r);});
 var gut=B.r-g.r,area={l:B.l,t:t0,r:B.r,b:Math.min(B.b,t0+body.clientHeight)};
 if(gut>=430){var cx=(g.r+B.r)/2-4,cy=first.t+first.h/2,s=Math.min(222,gut*.42),k=s/222,room=bot-gb,under=room>=112;
  var sp=[[cx-20*k,cy-170*k,205*k,'willow',1.15],[cx+145*k,cy-205*k,115*k,'double',.8],[cx-165*k,cy-60*k,115*k,'peony',1],[cx-120*k,Math.min(bot-95,cy+225*k),88,'grape',1.2],[(hl+g.r)/2+40,(t0+first.t)/2+20,Math.min(86,(first.t-t0)*.36),'peony',.9]];
  if(under)sp.push([g.r-130,gb+room/2,Math.min(80,room*.45),'double',.95]);
  lock(body,{x:cx,y:cy-(under?8:0),s:s,g:40*k,from:14,only:under?'year':''});if(under)lock(body,{x:g.l+g.w/2,y:gb+room/2,g:Math.min(54,room*.34),from:15,only:'text'});fire(body,area,sp);return;}
 var top=t0+sh*.7,zone=first.t-top-6,wid=B.r-30-hl-40;
 if(zone<112||wid<470){banner(140,{s:92,g:28,from:13,dy:10,k:.7,row:1});return;}
 var z=Math.min(150,zone*.86),y=top+zone/2+2,gr=Math.min(58,z*.45),d=lock(body,{x:0,y:y,s:z,g:z*.25,from:Math.max(12.5,z*.1),row:1}),dw=d.offsetWidth,L=Math.max(hl+40,B.r-40-gr*2-dw-z*.1),x=L+z*1.06;/* x = middle of the year */
 d.style.left=Math.round(L-B.l+body.scrollLeft)+'px';
 fire(body,{l:hl+16,t:t0,r:B.r,b:first.t-1},[[x-z*.05,y-z*.3,z*.95,'willow',1.05],[B.r-gr-14,y,gr,'grape',1.15],[x-z*1.25,y,z*.5,'double',.85],[x+z*1.7,y-z*.4,z*.34,'peony',.9],[x-z*.8,y+z*.42,z*.26,'peony',.75]]);}
function sync(force){if(stage.style.display==='none'||!grid.offsetWidth)return;var k=[innerWidth,innerWidth>1160?innerHeight:0,grid.offsetHeight,hero.offsetHeight,off].join();if(!force&&k===lastKey)return;var was=playing;
 build();lastKey=[innerWidth,innerWidth>1160?innerHeight:0,grid.offsetHeight,hero.offsetHeight,off].join();if(was)play();else rest();}

/* gold button — also turns the look back on if it was switched off */
if(!still){btn=document.createElement('button');btn.type='button';btn.className='ny-btn';btn.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M10 7V2.2M10 13v4.8M7 10H2.2M13 10h4.8M7.9 7.9 4.6 4.6M12.1 12.1l3.3 3.3M12.1 7.9l3.3-3.3M7.9 12.1l-3.3 3.3"/></svg><span>'+SAY.again+'</span>';home.appendChild(btn);var bw=btn.offsetWidth;say('now');btn.style.minWidth=Math.ceil(Math.max(bw,btn.offsetWidth))+'px';if(off)say('again');
 btn.addEventListener('click',function(){if(off)setOff(false);body.scrollTo&&innerWidth>1160&&body.scrollTo({top:0});play(true);});}
function setOff(v){off=v;set(localStorage,KEY_OFF,v?'1':null);label();sync(true);}
/* on/off in the account menu (no data-mi: the menu treats every other data-mi as sign out) */
var mi=null;function label(){if(mi)mi.innerHTML='New Year look<span class="k">'+(off?'Off':'On')+'</span>';}
function menu(){var m=q('.ws-avwrap .ws-menu');if(!m||m.querySelector('.ny-mi'))return;mi=document.createElement('button');mi.type='button';mi.className='ny-mi';mi.setAttribute('role','menuitem');mi.tabIndex=-1;label();mi.addEventListener('click',function(e){e.stopPropagation();setOff(!off);});m.insertBefore(mi,m.querySelector('hr')||m.lastElementChild);}

/* a Workspace build whose avatar has no menu yet (production, Dec 2026): the initials open a small one with just our row */
function avatarMenu(){var av=q('#chAv'),host=av&&av.parentElement,m=null;if(!av)return;host.style.position='relative';av.setAttribute('role','button');av.setAttribute('aria-label','Account menu');av.tabIndex=0;
 function close(){if(m){m.remove();m=mi=null;}}
 function open(){m=document.createElement('div');m.className='dh-menu';mi=document.createElement('div');mi.className='dh-menu-item ny-mi';mi.style.cssText='justify-content:space-between;min-height:40px';mi.setAttribute('role','button');mi.tabIndex=0;label();if(mi.lastElementChild)mi.lastElementChild.style.cssText='color:#ffe6a6;font-weight:600';
  function t(){setOff(!off);close();}mi.addEventListener('click',t);mi.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t();av.focus();}});m.appendChild(mi);host.appendChild(m);}
 function tog(e){e.stopPropagation();if(m)close();else open();}
 av.addEventListener('click',tog);av.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(e);}});
 document.addEventListener('click',function(e){if(m&&!m.contains(e.target))close();});document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

var seen=false,tm=0;
function go(){clearTimeout(tm);tm=setTimeout(function(){if(stage.style.display==='none')return;if(seen){sync();return;}seen=true;watchMenu();sync(true);
  if(!off&&!still&&visible())play();},seen?160:900);}/* 900 ms: let the page's own entrance finish first */
window.addEventListener('resize',go);if(window.ResizeObserver){var ro=new ResizeObserver(go);ro.observe(grid);ro.observe(hero);}else go();
/* the menu is rebuilt each time it opens, so add our row on open */
var mo=null;function watchMenu(){if(!q('.ws-avwrap'))avatarMenu();var m=q('.ws-avwrap .ws-menu');if(!m||mo||!window.MutationObserver)return;mo=new MutationObserver(function(){if(!m.hidden)menu();});mo.observe(m,{attributes:true,attributeFilter:['hidden']});}
window.NY27={play:play,state:function(){return {playing:playing,off:off,lite:lite,raf:!!raf};},solid:solid,canvas:function(){return show&&show.cv;}};
})();
