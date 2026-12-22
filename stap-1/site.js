/* Branthlete · gedeelde script voor alle pagina's. Elk onderdeel draait alleen als het op de pagina staat. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NL=document.documentElement.lang==='nl';
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var ICON='<svg viewBox="0 0 1080 1080" fill="currentColor"><path d="M618.63,258.87h-251.25l-97.83,555.88h269.05c104.09,0,167.31-21.1,203.59-63.7l-.06.2c.24-.29.43-.6.68-.9,3.05-3.63,5.91-7.42,8.57-11.36.35-.5.74-.99,1.08-1.5.63-.96,1.23-1.95,1.84-2.93,43.59-66.21,30.8-136.24,30.8-136.24l-.09.34c-4.47-29.62-22.73-53.22-54.47-70.73,41.53-23,66.73-60.78,74.88-103.78l2.96-16.29c14.81-80.78-50.4-148.98-189.75-148.98ZM597.91,641.33c-3.72,22.2-18.53,32.59-56.34,32.59h-68.16l12.58-75.59h68.2c37.78,0,49.64,10.38,45.92,32.62l-2.19,10.38ZM617.15,439.72c-3.68,21.48-18.53,29.63-53.35,29.63h-54.87l12.62-69.64h54.87c34.82,0,46.68,8.15,42.96,28.15l-2.24,11.86Z"/><path d="M540,40c-275.7,0-500,224.3-500,500s224.3,500,500,500,500.01-224.3,500.01-500S815.7,40,540,40ZM540,952.94c-228.06,0-412.94-184.88-412.94-412.94S311.94,127.06,540,127.06s412.94,184.88,412.94,412.94-184.88,412.94-412.94,412.94Z"/></svg>';

  /* Header + menu */
  var header=$('.site-header');
  if(header){var hs=function(){header.classList.toggle('is-solid',scrollY>40)};addEventListener('scroll',hs,{passive:true});hs();}
  var mb=$('.menu-btn');
  if(mb)mb.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?(NL?'Menu sluiten':'Close menu'):(NL?'Menu openen':'Open menu'));document.body.style.overflow=o?'hidden':''});

  /* YouTube-fragment als achtergrond (Friends with Benefits) */
  var ytQ=[],ytReady=false;
  window.onYouTubeIframeAPIReady=function(){ytReady=true;ytQ.splice(0).forEach(function(f){f()})};
  var ytLoad=function(f){if(ytReady)return f();ytQ.push(f);if(!document.getElementById('yt-api')){var t=document.createElement('script');t.id='yt-api';t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}};
  var ytToggle=function(box,on){
    if(!on){if(box._p&&box._p.pauseVideo)try{box._p.pauseVideo()}catch(e){}return}
    if(box._p){try{box._p.playVideo()}catch(e){}return}
    var a=+box.dataset.start||0,b=+box.dataset.end||a+15;
    ytLoad(function(){box._p=new YT.Player($('.yt-frame',box),{videoId:box.dataset.yt,host:'https://www.youtube-nocookie.com',
      playerVars:{autoplay:1,mute:1,controls:0,disablekb:1,fs:0,playsinline:1,rel:0,modestbranding:1,iv_load_policy:3,start:a,end:b},
      events:{onReady:function(e){e.target.mute();e.target.playVideo()},
        onStateChange:function(e){if(e.data===1)box.classList.add('yt-on');if(e.data===0){e.target.seekTo(a,true);e.target.playVideo()}}}})});
  };

  /* Pers: toon alles */
  $$('.press-more').forEach(function(b){b.addEventListener('click',function(){var l=$('[data-press]');var open=l.classList.toggle('all');b.setAttribute('aria-expanded',open);b.textContent=open?(NL?'Toon minder':'Show less'):(NL?'Toon alle '+$$('.press-item',l).length+' artikelen':'Show all '+$$('.press-item',l).length+' articles');if(!open)l.scrollIntoView({block:'start'})})});

  /* Talentkaarten: video speelt bij hover (desktop) of in beeld (mobiel) */
  $$('.tcard').forEach(function(c){var v=$('video',c);if(!v)return;var on=function(){v.preload='auto';v.play().then(function(){c.classList.add('vplay')}).catch(function(){})},off=function(){v.pause();c.classList.remove('vplay')};
    if(matchMedia('(hover:hover)').matches){c.addEventListener('mouseenter',on);c.addEventListener('mouseleave',off);c.addEventListener('focus',on);c.addEventListener('blur',off)}
    else if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting&&e.intersectionRatio>.6?on():off()})},{threshold:[0,.6,1]}).observe(c)}});

  /* Hero-slider (homepage) */
  var hero=$('.hero');
  if(hero&&$('.slide',hero)){
    var slides=$$('.slide',hero),cur=$('.cur',hero),i=0,busy=false,DUR=reduce?0:1050;
    $('.tot',hero).textContent=slides.length;
    var sync=function(){cur.textContent=i+1;slides.forEach(function(s,k){var on=k===i;s.setAttribute('aria-hidden',!on);if('inert' in s)s.inert=!on;var v=$('video',s);if(v){if(on){v.preload='auto';v.play().catch(function(){})}else v.pause()}var y=$('[data-yt]',s);if(y)ytToggle(y,on)})};
    var go=function(n,dir){n=(n+slides.length)%slides.length;if(busy||n===i)return;busy=true;var o=slides[i],nw=slides[n];
      o.classList.remove('is-active','is-entering','from-left');o.classList.add('is-leaving');nw.classList.toggle('from-left',dir<0);nw.classList.add('is-active','is-entering');i=n;sync();
      setTimeout(function(){o.classList.remove('is-leaving');nw.classList.remove('is-entering','from-left');busy=false},DUR)};
    $('.next',hero).addEventListener('click',function(){go(i+1,1)});
    $('.prev',hero).addEventListener('click',function(){go(i-1,-1)});
    document.addEventListener('keydown',function(e){if(hero.getBoundingClientRect().bottom<innerHeight*.4)return;if(e.key==='ArrowRight')go(i+1,1);if(e.key==='ArrowLeft')go(i-1,-1)});
    var sx=null;hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)dx<0?go(i+1,1):go(i-1,-1)});
    sync();slides[0].classList.add('is-entering');setTimeout(function(){slides[0].classList.remove('is-entering')},reduce?0:1400);
  }

  /* Woorden die oplichten tijdens het scrollen */
  var splitEls=$$('.statement .split, .split-words'),groups=[];
  splitEls.forEach(function(el){var words=[];(function wr(node){[].slice.call(node.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}var s=document.createElement('span');s.className='w';s.textContent=t;words.push(s);f.appendChild(s)});node.replaceChild(f,c)}
    else if(c.nodeType===1)wr(c)})})(el);groups.push([el,words])});

  /* Sticky hero die wegzakt terwijl de pagina eroverheen schuift */
  var flowHero=$('.hero')||$('.c-hero')||$('.p-hero'),dim=flowHero&&$('.hero-dim, .c-hero-dim',flowHero),tick=false;
  function flow(){tick=false;var vh=innerHeight,y=scrollY;
    if(flowHero&&!reduce&&getComputedStyle(flowHero).position==='sticky'){var p=Math.min(Math.max(y/vh,0),1);flowHero.style.transform='scale('+(1-p*.08).toFixed(4)+')';flowHero.style.borderRadius=(p*28).toFixed(1)+'px';if(dim)dim.style.opacity=(p*.6).toFixed(3);flowHero.style.visibility=y>vh*1.3?'hidden':'visible'}
    groups.forEach(function(g){var r=g[0].getBoundingClientRect(),q=reduce?1:Math.min(Math.max((vh*.98-r.top)/(vh*.42),0),1),lit=q*g[1].length;g[1].forEach(function(w,k){w.style.opacity=Math.min(Math.max(lit-k,0),1)*.82+.18})})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(flow)}},{passive:true});addEventListener('resize',flow);flow();

  /* Binnenkomen, rijen openen, cijfers optellen */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    var t=e.target;if(t.classList.contains('row'))t.classList.add('open');else t.classList.add('in');
    if(t.dataset.count&&!reduce){var to=parseFloat(t.dataset.count),dec=(t.dataset.count.split('.')[1]||'').length,sm=$('small',t),suf=sm?sm.outerHTML:'',t0=null;
      (function st(n){t0=t0||n;var p=Math.min((n-t0)/1400,1),v=to*(1-Math.pow(1-p,3));t.innerHTML=v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(st)})(performance.now())}
    io.unobserve(t)})},{rootMargin:'0px 0px -14% 0px'});
  $$('.fade-up,.row,[data-count]').forEach(function(el){reduce?el.classList.add('in','open'):io.observe(el)});

  /* Logo-band */
  var mq=$('.marquee');if(mq&&mq.children.length===1)mq.appendChild(mq.firstElementChild.cloneNode(true)).setAttribute('aria-hidden','true');

  /* Video's: speel af bij klik op de knop */
  $$('[data-video]').forEach(function(box){var b=$('.play',box),v=$('video',box);if(!b||!v)return;
    b.addEventListener('click',function(){box.classList.add('playing');v.controls=true;v.play().catch(function(){})});});

  /* Galerijen met pijlen */
  $$('[data-gallery]').forEach(function(w){var g=$('.gallery',w),p=$('.gp',w),n=$('.gn',w);if(!g)return;
    var step=function(d){var f=$('figure',g);g.scrollBy({left:d*(f.offsetWidth+16),behavior:reduce?'auto':'smooth'})};
    if(p)p.addEventListener('click',function(){step(-1)});if(n)n.addEventListener('click',function(){step(1)});
    g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}})});

  /* Portfolio-filter (werkt met #campaigns, #strategy, #media, #talent) */
  var grid=$('.work-grid');
  if(grid){var btns=$$('.filters button'),cards=$$('.work-card',grid);
    var apply=function(cat){if(!cat||!btns.some(function(b){return b.dataset.cat===cat}))cat='all';
      btns.forEach(function(b){var on=b.dataset.cat===cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
      var shown=0;cards.forEach(function(c){var ok=cat==='all'||c.dataset.cats.split(' ').indexOf(cat)>-1;c.hidden=!ok;if(ok){c.style.animationDelay=(shown++*60)+'ms';c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});
      var cnt=$('.work-count');if(cnt)cnt.textContent=shown+(shown===1?' case':' cases')};
    btns.forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.cat;try{history.replaceState(null,'',c==='all'?location.pathname:'#'+c)}catch(e){location.hash=c==='all'?'':c}apply(c)})});
    addEventListener('hashchange',function(){apply(location.hash.slice(1))});apply(location.hash.slice(1));}

  /* Atletenbol */
  $$('[data-globe]').forEach(function(cv){
    var atlas=new Image(),COLS=12,TW=150,TH=200,N=114,pts=[],rot=0,run=false,ctx=cv.getContext('2d'),W=0,H=0,last=0;
    for(var k=0;k<N;k++){var yy=1-(k+.5)/N*2,rr=Math.sqrt(1-yy*yy),t=k*2.39996;pts.push([Math.cos(t)*rr,yy,Math.sin(t)*rr])}
    function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);draw()}
    function draw(){if(!atlas.complete||!atlas.naturalWidth||!W)return;ctx.clearRect(0,0,W,H);
      var R=Math.min(W*.32,H*.42),cx=W/2,cy=H*.5,ct=Math.cos(-.22),st=Math.sin(-.22),cr=Math.cos(rot),sr=Math.sin(rot),L=[];
      pts.forEach(function(p,k){var x=p[0]*cr+p[2]*sr,z=-p[0]*sr+p[2]*cr,y=p[1],y2=y*ct-z*st,z2=y*st+z*ct;if(z2>-.05)L.push([x,y2,z2,k])});
      L.sort(function(a,b){return a[2]-b[2]});
      L.forEach(function(q){var x=q[0],y=q[1],z=q[2],k=q[3],s=R*.34*(.55+.45*z),w=s*Math.max(.25,Math.sqrt(1-x*x)),h=s*1.33*Math.max(.35,Math.sqrt(1-y*y)),px=cx+x*R,py=cy+y*R;
        ctx.globalAlpha=Math.min(1,Math.max(0,(z+.05)*1.6));ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(px-w/2,py-h/2,w,h,Math.min(6,w/4));else ctx.rect(px-w/2,py-h/2,w,h);ctx.clip();
        ctx.drawImage(atlas,(k%COLS)*TW,Math.floor(k/COLS)*TH,TW,TH,px-w/2,py-h/2,w,h);ctx.restore()});ctx.globalAlpha=1}
    function loop(t){if(!run)return;var dt=last?Math.min(t-last,50):16;last=t;rot+=dt*.00018;draw();requestAnimationFrame(loop)}
    atlas.onload=size;atlas.src=cv.dataset.src||'assets/athletes.webp';new ResizeObserver(size).observe(cv);
    if(!reduce)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){run=true;last=0;requestAnimationFrame(loop)}else if(!v)run=false}).observe(cv);
  });

  /* B-cursor (alleen met muis) */
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){
    var bc=document.createElement('div');bc.className='bcur';bc.setAttribute('aria-hidden','true');bc.innerHTML=ICON;document.body.appendChild(bc);document.documentElement.classList.add('has-bcur');
    var mx=-100,my=-100,cx=-100,cy=-100,raf=null;
    var lp=function(){cx+=(mx-cx)*(reduce?1:.35);cy+=(my-cy)*(reduce?1:.35);bc.style.transform='translate('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px)';raf=(Math.abs(mx-cx)>.2||Math.abs(my-cy)>.2)?requestAnimationFrame(lp):null};
    document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(!bc.classList.contains('on')){cx=mx;cy=my;bc.classList.add('on')}if(!raf)raf=requestAnimationFrame(lp);bc.classList.toggle('hover',!!(e.target.closest&&e.target.closest('a,button,input,[role=button]')))});
    document.documentElement.addEventListener('mouseleave',function(){bc.classList.remove('on')});
  }
})();
/* Pitch deck aanvragen: Web3Forms, met mail als terugval */
(function(){var f=document.querySelector('[data-pitch]');if(!f)return;var NLp=document.documentElement.lang==='nl';var msg=f.querySelector('.pitch-msg'),btn=f.querySelector('button');
function say(t,err){msg.hidden=false;msg.textContent=t;msg.classList.toggle('err',!!err)}
f.addEventListener('submit',function(e){e.preventDefault();if(f.botcheck&&f.botcheck.checked)return;
var d={name:f.name.value.trim(),company:f.company.value.trim(),email:f.email.value.trim(),message:f.message.value.trim()};
var subj='Pitch deck request: '+d.company+' ('+d.name+')';
var key=window.PITCH_KEY||'';
if(!key){location.href='mailto:info@branthlete.nl?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent('Name: '+d.name+'\nCompany: '+d.company+'\nEmail: '+d.email+'\n\n'+d.message);return}
btn.disabled=true;say(NLp?'Versturen…':'Sending…');
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:key,subject:subj,from_name:'Branthlete website',replyto:d.email,name:d.name,company:d.company,email:d.email,message:d.message||'-',page:location.href})})
.then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.classList.add('sent');say(NLp?'Dank je! We sturen je ons pitch deck zo snel mogelijk.':'Thank you! We’ll send you our pitch deck as soon as possible.')})
.catch(function(){btn.disabled=false;say(NLp?'Er ging iets mis. Mail ons gerust op info@branthlete.nl.':'Something went wrong. Feel free to email us at info@branthlete.nl.',true)})})})();
/* YouTube pas laden na klikken; snippets uitklappen */
document.querySelectorAll('[data-yt]').forEach(function(b){b.addEventListener('click',function(){if(b.querySelector('iframe'))return;var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0&modestbranding=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label')||'YouTube';b.appendChild(f)})});
document.querySelectorAll('[data-yt] img').forEach(function(i){i.addEventListener('load',function(){if(i.naturalWidth<200)i.src=i.src.replace('maxresdefault','hqdefault')})});
document.querySelectorAll('.snip-more').forEach(function(b){b.addEventListener('click',function(){var g=document.querySelector('[data-snips]');var o=g.classList.toggle('all');b.setAttribute('aria-expanded',o);b.textContent=o?b.getAttribute('data-less'):b.getAttribute('data-more')})});
