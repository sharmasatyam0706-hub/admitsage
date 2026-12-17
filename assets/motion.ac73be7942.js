(function(){
  var d=document.documentElement; d.classList.add('js');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  // mobile menu
  var mb=document.querySelector('.menu-btn'),nv=document.getElementById('main-nav');
  if(mb&&nv){mb.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');});
    $('a',nv).forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');mb.setAttribute('aria-expanded','false')})});}

  // scroll progress bar
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  var h=document.querySelector('.site-header.overlay');
  var svc=document.querySelector('.services');
  var stmt=document.querySelector('.statement q');
  var ticking=false;
  function onScroll(){ if(ticking)return; ticking=true; requestAnimationFrame(function(){ticking=false;update();}); }
  function update(){
    var max=d.scrollHeight-innerHeight; bar.style.transform='scaleX('+(max>0?(scrollY/max).toFixed(4):0)+')';
    if(h)h.classList.toggle('scrolled',scrollY>40);
    if(svc){var r=svc.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.6)));svc.style.setProperty('--p',p.toFixed(3));}
    if(stmt&&stmt._w){var r2=stmt.getBoundingClientRect(),p2=Math.min(1,Math.max(0,(innerHeight*.85-r2.top)/(r2.height+innerHeight*.35)));
      var n=Math.round(p2*stmt._w.length); if(n!==stmt._n){stmt._n=n;stmt._w.forEach(function(w,i){w.classList.toggle('on',i<n)});}}
  }

  // hero: split taglines into masked words
  var tl=document.querySelector('.taglines');
  if(tl&&!reduce){
    $('li',tl).forEach(function(li,li_i){
      var words=li.textContent.trim().split(/\s+/);li.textContent='';
      words.forEach(function(w,i){var o=document.createElement('span');o.className='w';var s=document.createElement('span');s.textContent=w;
        s.style.transitionDelay=(li_i*0.22+i*0.06).toFixed(2)+'s';o.appendChild(s);li.appendChild(o);li.appendChild(document.createTextNode(' '));});
    });
  }
  $('.cover, .hero').forEach(function(s){var g=document.createElement('div');g.className='glow';g.setAttribute('aria-hidden','true');s.insertBefore(g,s.firstChild);});
  var cover=document.querySelector('.cover');
  if(cover){
    requestAnimationFrame(function(){requestAnimationFrame(function(){cover.classList.add('go');if(tl)tl.classList.add('go');});});
  }

  // portrait tilt + shine
  $('.portrait').forEach(function(p){
    var sh=document.createElement('span');sh.className='shine';p.appendChild(sh);
    if(reduce)return;
    var pend=null;
    p.addEventListener('mousemove',function(e){var r=p.getBoundingClientRect();pend=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
      requestAnimationFrame(function(){if(!pend)return;var x=pend[0],y=pend[1];pend=null;
      p.style.transform='perspective(700px) rotateY('+((x-.5)*8).toFixed(2)+'deg) rotateX('+((.5-y)*8).toFixed(2)+'deg)';p.style.setProperty('--mx',(x*100)+'%');p.style.setProperty('--my',(y*100)+'%');});});
    p.addEventListener('mouseleave',function(){p.style.transform='';});
  });

  // magnetic buttons
  if(!reduce&&matchMedia('(hover:hover)').matches){
    $('.btn').forEach(function(b){
      var bp=null;b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();bp=[(e.clientX-r.left-r.width/2)*.15,(e.clientY-r.top-r.height/2)*.2];
        requestAnimationFrame(function(){if(!bp)return;b.style.transform='translate3d('+bp[0].toFixed(1)+'px,'+bp[1].toFixed(1)+'px,0)';bp=null;});});
      b.addEventListener('mouseleave',function(){b.style.transform='';});
    });
  }

  // schools marquee (duplicate list for seamless loop)
  $('.schools ul').forEach(function(ul){
    var wrap=document.createElement('div');wrap.className='marquee';ul.parentNode.insertBefore(wrap,ul);
    ul.classList.add('track');wrap.appendChild(ul);
    if(reduce)return;
    var items=$('li',ul);for(var r=0;r<3;r++)items.forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');ul.appendChild(c);});
  });

  // statement: split into words
  if(stmt&&!reduce){
    var walk=function(node){Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){var frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){
        if(!t)return; if(/^\s+$/.test(t)){frag.appendChild(document.createTextNode(t));return;}
        var s=document.createElement('span');s.className='wd';s.textContent=t;frag.appendChild(s);});node.replaceChild(frag,c);}
      else if(c.nodeType===1)walk(c);});};
    walk(stmt); stmt._w=$('.wd',stmt);
  }


  // hero school rotator
  var rot=document.querySelector('.rot');
  if(rot){var rs=$('span',rot),ri=0;rs[0].classList.add('on');
    if(!reduce&&rs.length>1)setInterval(function(){var a=rs[ri];a.classList.remove('on');a.classList.add('out');
      ri=(ri+1)%rs.length;var b=rs[ri];b.classList.remove('out');void b.offsetWidth;b.classList.add('on');
      setTimeout(function(){a.classList.remove('out')},800);},2400);}

  // quotes carousel
  var qs=$('.q'),qd=$('.q-dots button'),qi=0,qt;
  function showQ(n){qs.forEach(function(q,i){q.classList.toggle('on',i===n)});
    qd.forEach(function(b,i){b.classList.remove('on','done');if(i<n)b.classList.add('done');});
    if(qd[n]){void qd[n].offsetWidth;qd[n].classList.add('on');} qi=n;}
  if(qs.length){
    qd.forEach(function(b,i){b.addEventListener('click',function(){showQ(i);restart();});});
    var stage=document.querySelector('.quotes'),paused=false;
    if(stage){stage.addEventListener('mouseenter',function(){paused=true});stage.addEventListener('mouseleave',function(){paused=false});}
    function restart(){clearInterval(qt);if(reduce)return;qt=setInterval(function(){if(!paused)showQ((qi+1)%qs.length)},6000);}
    showQ(0);restart();
  }


  // slide-in nudge (once per visit, dismissable)
  var ng=document.getElementById('nudge');
  if(ng){var seen=false;try{seen=sessionStorage.getItem('as-nudge')==='1'}catch(e){}
    if(!seen){ng.hidden=false;setTimeout(function(){ng.classList.add('show')},9000);}
    ng.querySelector('.nudge-x').addEventListener('click',function(){ng.classList.remove('show');try{sessionStorage.setItem('as-nudge','1')}catch(e){}setTimeout(function(){ng.hidden=true},700);});
    ng.querySelector('a').addEventListener('click',function(){try{sessionStorage.setItem('as-nudge','1')}catch(e){}});}


  // school logo carousel: continuous scroll, pause on hover, arrows
  $('.uni-row, .t-grid').forEach(function(ur){
    var isT=ur.classList.contains('t-grid');
    var box=document.createElement('div');box.className='uni-marquee';ur.parentNode.insertBefore(box,ur);box.appendChild(ur);
    ur.classList.add('uni-track');
    var prev=document.createElement('button'),next=document.createElement('button');
    prev.className='uni-arrow prev';next.className='uni-arrow next';prev.type=next.type='button';
    prev.setAttribute('aria-label',isT?'Previous testimonial':'Previous schools');next.setAttribute('aria-label',isT?'Next testimonial':'Next schools');if(isT)box.classList.add('t-marquee');
    prev.innerHTML='&#8249;';next.innerHTML='&#8250;';var hold=(!isT&&box.closest('.results-card'))||box;hold.appendChild(prev);hold.appendChild(next);
    var orig=Array.prototype.slice.call(ur.children);
    if(!reduce){for(var r=0;r<3;r++)orig.forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');ur.appendChild(k);});}
    var x=0,speed=isT?72:60,hover=false,boost=0,setW=0,lt=0;/* px per second, time-based so 60Hz/120Hz screens match */
    function measure(){var g=parseFloat(getComputedStyle(ur).columnGap||getComputedStyle(ur).gap)||0;setW=orig.reduce(function(s,c){return s+c.getBoundingClientRect().width+g},0);}
    measure();addEventListener('resize',measure);
    box.addEventListener('mouseenter',function(){hover=true});box.addEventListener('mouseleave',function(){hover=false});[prev,next].forEach(function(b){b.addEventListener('mouseenter',function(){hover=true});b.addEventListener('mouseleave',function(){hover=false});});
    function nudge(dir){var g2=parseFloat(getComputedStyle(ur).columnGap||getComputedStyle(ur).gap)||0;var w=(orig[0].getBoundingClientRect().width||220)+g2;boost+=dir*w;}
    prev.addEventListener('click',function(){nudge(-1)});next.addEventListener('click',function(){nudge(1)});
    if(!reduce){(function loop(ts){var dt=lt?Math.min((ts-lt)/1000,0.05):0;lt=ts||0;var step=(hover?speed*0.35:speed)*dt;if(boost){var b=boost*0.12;if(Math.abs(b)<0.5)b=boost;boost-=b;step+=b;}
      x+=step;if(setW){if(x>=setW)x-=setW;if(x<0)x+=setW;}
      ur.style.transform='translate3d('+(-x).toFixed(2)+'px,0,0)';requestAnimationFrame(loop);})(0);}
  });

  // reveal targets
  var sel='.ch-list > .ch, .svc-grid > .svc, .cmp-row, .inc-grid > .inc, .why-grid > .why-card, .prog-grid > .prog, .school-grid > .school, .timeline > li, main section .wrap > *, main section .services > .service, main section .grid > *, main section .stats > .stat, .values li, .kpis > .kpi';
  $(sel).forEach(function(el){
    if(el.closest('.cover')||el.closest('.hero'))return;
    if(el.matches('.photo-band, .chart, .report-card, .table-wrap'))return;
    el.classList.add('reveal');
    var sib=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
    el.style.transitionDelay=Math.min(sib*90,360)+'ms';
  });
  $('.photo-band, .chart, .report-card, .table-wrap').forEach(function(el){el.classList.add('wipe')});

  // charts draw
  $('main svg polyline').forEach(function(pl){try{var len=Math.ceil(pl.getTotalLength())+2;pl.style.setProperty('--len',len);pl.classList.add('draw');}catch(e){}});
  $('main svg circle').forEach(function(c){c.classList.add('pop')});

  // count-up numbers (real text, so copying/reading works)
  function prep(el){var raw=el.textContent.trim(),m=raw.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);if(!m)return;
    el._pre=m[1];el._to=parseInt(m[2].replace(/,/g,''),10);el._suf=m[3];
    el.innerHTML='';el._num=document.createElement('span');el.appendChild(document.createTextNode(m[1]));el.appendChild(el._num);
    if(m[3]){var s=document.createElement('span');s.className='sfx';s.textContent=m[3];el.appendChild(s);}
    el._num.textContent=reduce?m[2]:'0';}
  function runOdo(el){if(el._done||el._to==null)return;el._done=1;if(reduce){el._num.textContent=el._to.toLocaleString('en-US');return;}
    var t0=null,dur=1600;function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/dur,1),e=1-Math.pow(1-p,4);
      el._num.textContent=Math.round(el._to*e).toLocaleString('en-US');if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}
  $('.stat .n').forEach(prep);

  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);update();

  if(!('IntersectionObserver' in window)||reduce){
    $('.reveal,.wipe').forEach(function(e){e.classList.add('in')});$('main svg').forEach(function(s){s.classList.add('in')});
    $('.stat .n').forEach(runOdo);return;
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');
    if(t.matches('.stat .n'))runOdo(t);
    if(t._wipe)t._wipe.forEach(function(w){w.classList.add('in')});
    io.unobserve(t);
  })},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  $('.reveal, main svg, .stat .n').forEach(function(e){io.observe(e)});
  $('.wipe').forEach(function(w){var par=w.parentElement;(par._wipe=par._wipe||[]).push(w);io.observe(par);});
})();
;(function(){var m=document.querySelector('.mob-cta');if(!m)return;function u(){m.classList.toggle('show',window.scrollY>520)}window.addEventListener('scroll',u,{passive:true});u();})();
;document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.t-more');if(!b)return;var c=b.closest('.t-card');var o=c.classList.toggle('open');document.querySelectorAll('.t-card').forEach(function(x){if(x!==c&&x.querySelector('blockquote')&&c.querySelector('blockquote')&&x.querySelector('blockquote').textContent===c.querySelector('blockquote').textContent){x.classList.toggle('open',o)}});b.textContent=o?'Show less':'Read more';b.setAttribute('aria-expanded',o);});
;(function(){var s=document.querySelector('.proc-steps');if(!s)return;var steps=[].slice.call(s.querySelectorAll('.proc-step')),wrap=s.querySelector('.proc-line'),line=wrap.querySelector('i');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function c(st){var r=st.querySelector('.proc-n').getBoundingClientRect();return r.top+r.height/2}
function layout(){var top=s.getBoundingClientRect().top,a=c(steps[0]),b=c(steps[steps.length-1]);wrap.style.top=(a-top)+'px';wrap.style.height=(b-a)+'px';}
function u(){var vh=innerHeight,trig=vh*0.6;steps.forEach(function(st){if(st.getBoundingClientRect().top<vh*0.92)st.classList.add('in');st.classList.toggle('on',c(st)<trig)});
var a=c(steps[0]),b=c(steps[steps.length-1]);line.style.height=(Math.max(0,Math.min(1,(trig-a)/(b-a)))*100)+'%';}
layout();addEventListener('resize',function(){layout();u()});
if(rm){steps.forEach(function(x){x.classList.add('in','on')});line.style.height='100%';return}
addEventListener('scroll',u,{passive:true});setTimeout(function(){layout();u()},300);u();})();
;document.addEventListener('click',function(e){var q=e.target.closest&&e.target.closest('.hfaq-q');if(!q)return;var it=q.parentElement,o=!it.classList.contains('open');if(!o&&document.body.classList.contains('page-index')&&matchMedia('(min-width:901px)').matches&&q.closest('.hfaq'))return;it.parentElement.querySelectorAll('.hfaq-item.open').forEach(function(x){if(x!==it){x.classList.remove('open');x.querySelector('.hfaq-q').setAttribute('aria-expanded','false')}});it.classList.toggle('open',o);q.setAttribute('aria-expanded',o);});
;(function(){var g=document.querySelector('.incl-grid');if(!g)return;var cs=[].slice.call(g.querySelectorAll('.inc-card'));
cs.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');var rx=((e.clientY-r.top)/r.height-.5)*-4,ry=((e.clientX-r.left)/r.width-.5)*4;c.style.setProperty('--rx',rx.toFixed(2)+'deg');c.style.setProperty('--ry',ry.toFixed(2)+'deg');});c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');});});
if(!('IntersectionObserver' in window)){cs.forEach(function(c){c.classList.add('show')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.18});cs.forEach(function(c){io.observe(c)});})();
;(function(){var fm=document.querySelector('.foot-mark');if(!fm)return;var g=fm.querySelector('.fm-net'),NS='http://www.w3.org/2000/svg',W=1200,H=220,N=34,pts=[],run=false;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
for(var i=0;i<N;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.25});
function draw(){var s='';for(var a=0;a<N;a++){var p=pts[a];if(!rm){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}
for(var b=a+1;b<N;b++){var q=pts[b],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);if(d<170)s+='<line x1="'+p.x.toFixed(1)+'" y1="'+p.y.toFixed(1)+'" x2="'+q.x.toFixed(1)+'" y2="'+q.y.toFixed(1)+'" style="opacity:'+(1-d/170).toFixed(2)+'"/>';}
s+='<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="2.2"/>';}g.innerHTML=s;}
function loop(){if(!run)return;draw();requestAnimationFrame(loop);}
draw();if(!('IntersectionObserver' in window)){fm.classList.add('in');return}
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fm.classList.add('in');if(!run&&!rm){run=true;loop();}}else{run=false;}})},{threshold:.15}).observe(fm.closest('footer')||fm.parentElement);})();
;(function(){var d=document.querySelector('.tw-lightbox');if(!d)return;
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.ts-shot,.tw-phone')){if(d.showModal)d.showModal();else d.setAttribute('open','')}});
d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.tw-x')){if(d.close)d.close();else d.removeAttribute('open')}});
var cs=[].slice.call(document.querySelectorAll('.tw-card,.tw-feature'));if(!('IntersectionObserver' in window)){cs.forEach(function(c){c.classList.add('show')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.15});cs.forEach(function(c){io.observe(c)});})();
;(function(){var f=document.getElementById('sf');if(!f||!('IntersectionObserver' in window))return;new IntersectionObserver(function(es){document.body.classList.toggle('at-foot',es[0].isIntersecting)},{threshold:0.05}).observe(f);})();
;(function(){var c=document.getElementById('hflow');if(!c)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// lattice
var L=c.querySelector('.fc-lattice'),NS='http://www.w3.org/2000/svg',pts=[],s='';
for(var r=0;r<7;r++)for(var k=0;k<3;k++){var x=24+k*36+(r%2?0:0),y=16+r*28;pts.push([x,y]);}
for(var i=0;i<pts.length;i++){var a=pts[i];for(var j=i+1;j<pts.length;j++){var b=pts[j],dx=Math.abs(a[0]-b[0]),dy=Math.abs(a[1]-b[1]);if(dy===28&&dx===36)s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>';}}
pts.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3"/>';});L.innerHTML=s;
var cs=L.querySelectorAll('circle'),row=0;
// core label cycle
var lab=c.querySelector('.fc-core-l b'),labs=['Reading your profile…','Finding your story…','Mapping your goals…'],li=0;
// loop runner
var run=c.querySelector('.fc-runner'),nodes=[].slice.call(c.querySelectorAll('.fc-node')),stage=c.querySelector('.fc-stage');
var stageTxt={'Positioning':'Your story, sharpened','School list':'Schools that fit you','Essays & resume':'Every word earns its place','Interviews':'Walk in ready'};
var cx=280,cy=150,rx=215,ry=108,t=Math.PI,active=null,visible=true,last=0;
function setActive(n){if(n===active)return;active=n;nodes.forEach(function(x){x.classList.toggle('on',x===n)});if(stage){stage.style.opacity=0;setTimeout(function(){stage.textContent=stageTxt[n.querySelector('b').textContent]||'';stage.style.opacity=1},200);}}
function frame(ts){if(!visible){last=0;return}var dt=last?Math.min(ts-last,50):16;last=ts;
 t+=dt*0.00042;var x=cx+rx*Math.cos(t),y=cy+ry*Math.sin(t);run.setAttribute('cx',x.toFixed(1));run.setAttribute('cy',y.toFixed(1));
 var deg=((t*180/Math.PI)%360+360)%360,best=null,bd=999;nodes.forEach(function(n){var d=Math.abs(((+n.dataset.a-deg)+540)%360-180);if(d<bd){bd=d;best=n}});if(bd<40)setActive(best);
 requestAnimationFrame(frame);}
var lt=setInterval(function(){if(!visible||rm)return;[].forEach.call(cs,function(ci,ix){ci.classList.toggle('on',Math.floor(ix/3)===row)});row=(row+1)%7;},260);
var lb=setInterval(function(){if(!visible||rm)return;lab.style.opacity=0;setTimeout(function(){li=(li+1)%labs.length;lab.textContent=labs[li];lab.style.opacity=1},300)},2600);
setActive(nodes[0]);
if(rm)return;
if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)requestAnimationFrame(frame)}).observe(c);}else requestAnimationFrame(frame);
})();
/* v46: services bento */
;(function(){var cards=[].slice.call(document.querySelectorAll('.sv2-card'));if(!cards.length)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
cards.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});});
function reveal(c,i){setTimeout(function(){c.classList.add('in')},rm?0:i*90);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){reveal(e.target,cards.indexOf(e.target)%3);io.unobserve(e.target);}})},{threshold:.2});cards.forEach(function(c){io.observe(c)});}else cards.forEach(function(c){c.classList.add('in')});
// journey loop
var j=document.querySelector('.vis-journey');if(!j)return;var lis=[].slice.call(j.querySelectorAll('li')),line=j.querySelector('.vj-line i'),k=0,vis=false;
function step(){if(!vis){setTimeout(step,600);return}
 lis.forEach(function(li,i){li.classList.toggle('done',i<k);li.classList.toggle('now',i===k-1)});
 if(line)line.style.setProperty('--p',(k<=1?0:((k-1)/(lis.length-1))*100)+'%');
 if(k>=lis.length){k=0;setTimeout(step,2600)}else{k++;setTimeout(step,k===1?500:1100)}}
if(rm){lis.forEach(function(li){li.classList.add('done')});if(line)line.style.setProperty('--p','100%');return}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(j);else vis=true;
step();})();

/* v46: success stories */
;(function(){var root=document.querySelector('.stories');if(!root)return;
var tabs=[].slice.call(root.querySelectorAll('.st-tab')),panels=[].slice.call(root.querySelectorAll('.st-panel')),cnt=root.querySelector('.st-count b');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var cur=0,DUR=7000,t0=0,paused=false,inview=false,elapsed=0,last=0;
function countUp(p){var n=p.querySelector('.st-num');if(!n)return;var to=+n.dataset.to;if(rm||to<10){n.textContent=to;return}var s=performance.now();
 (function f(ts){var k=Math.min(1,(ts-s)/1400),e=1-Math.pow(1-k,3);n.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(s);}
function show(i,user){if(i===cur&&panels[i].classList.contains('show'))return;var old=panels[cur];
 old.classList.remove('show');old.hidden=true;old.classList.remove('on');
 tabs.forEach(function(t,x){t.classList.toggle('on',x===i);t.setAttribute('aria-selected',x===i?'true':'false');t.querySelector('.st-prog i').style.width='0'});
 cur=i;var p=panels[i];p.hidden=false;p.classList.add('on');requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.add('show');countUp(p)})});
 if(cnt)cnt.textContent=('0'+(i+1)).slice(-2);elapsed=0;
 if(user&&window.innerWidth<980){var t=tabs[i];t.parentNode.scrollTo({left:t.offsetLeft-16,behavior:'smooth'})}}
function loop(ts){var dt=last?ts-last:0;last=ts;
 if(inview&&!paused&&!rm){elapsed+=dt;var bar=tabs[cur].querySelector('.st-prog i');bar.style.width=Math.min(100,elapsed/DUR*100)+'%';if(elapsed>=DUR)show((cur+1)%panels.length)}
 requestAnimationFrame(loop)}
tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i,true)});
 t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();var n=(i+1)%tabs.length;tabs[n].focus();show(n,true)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();var n=(i-1+tabs.length)%tabs.length;tabs[n].focus();show(n,true)}})});
root.querySelector('.st-next').addEventListener('click',function(){show((cur+1)%panels.length,true)});
root.querySelector('.st-prev').addEventListener('click',function(){show((cur-1+panels.length)%panels.length,true)});
var board=root.querySelector('.st-board');board.addEventListener('mouseenter',function(){paused=true});board.addEventListener('mouseleave',function(){paused=false});
board.addEventListener('focusin',function(){paused=true});board.addEventListener('focusout',function(){paused=false});
var started=false;
function start(){if(started)return;started=true;var p=panels[0];p.classList.add('show');countUp(p)}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){inview=es[0].isIntersecting;if(inview)start()},{threshold:.3}).observe(board);else{inview=true;start()}
requestAnimationFrame(loop);})();

/* v46: blog */
;(function(){var cards=[].slice.call(document.querySelectorAll('.bc,.bf,.br'));
if(cards.length&&'IntersectionObserver' in window){cards.forEach(function(c){c.classList.add('rv')});var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var d=[].indexOf.call(e.target.parentNode.children,e.target)%3;setTimeout(function(){e.target.classList.add('in')},d*100);io.unobserve(e.target)}})},{threshold:.15});cards.forEach(function(c){io.observe(c)})}
var chips=document.querySelector('.bl-chips');if(chips){var all=[].slice.call(document.querySelectorAll('.bl-list .bf,.bl-list .br')),empty=document.querySelector('.bl-empty');
 chips.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(chips.children,function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f,n=0;
  all.forEach(function(c){var ok=f==='all'||c.dataset.cat===f;c.classList.toggle('hide',!ok);if(ok){n++;c.classList.add('in')}});if(empty)empty.hidden=n>0;})}
var bar=document.querySelector('.rd-bar i'),body=document.querySelector('.post-body');
if(bar&&body){var toc=[].slice.call(document.querySelectorAll('.post-toc a')),hs=toc.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
 var on=function(){var r=body.getBoundingClientRect(),h=r.height-innerHeight*.6;bar.style.width=Math.max(0,Math.min(100,(-r.top+innerHeight*.2)/h*100))+'%';
  var a=-1;hs.forEach(function(h,i){if(h&&h.getBoundingClientRect().top<160)a=i});toc.forEach(function(t,i){t.classList.toggle('on',i===a)})};
 addEventListener('scroll',on,{passive:true});on();}
})();
/* v47: counters, why cards, stacking outcomes, story cards */
;(function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var nums=[].slice.call(document.querySelectorAll('.ws-num'));
function run(n){var to=+n.dataset.to;if(rm){n.textContent=to;return}var s=null,D=1800;n.textContent='0';
 (function f(ts){if(s===null)s=ts;var k=Math.min(1,(ts-s)/D),e=1-Math.pow(1-k,4);n.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(performance.now()), requestAnimationFrame(function f2(ts){})}
function cnt(n){var to=+n.dataset.to,s=performance.now(),D=1800;n.textContent='0';(function f(t){var k=Math.min(1,(t-s)/D),e=1-Math.pow(1-k,4);n.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(s)}
if(nums.length){if('IntersectionObserver' in window&&!rm){nums.forEach(function(n){n.textContent='0'});var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){[].forEach.call(e.target.querySelectorAll('.ws-num'),function(n,i){setTimeout(function(){cnt(n)},i*150)});io.unobserve(e.target)}})},{threshold:.4});[].forEach.call(document.querySelectorAll('.why-stats'),function(w){io.observe(w)})}}
function revealAll(sel,cls){var els=[].slice.call(document.querySelectorAll(sel));if(!els.length)return;if(cls)els.forEach(function(e){e.classList.add(cls)});
 if(!('IntersectionObserver' in window)||rm){els.forEach(function(e){e.classList.add('in')});return}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var d=[].indexOf.call(e.target.parentNode.children,e.target)%4;setTimeout(function(){e.target.classList.add('in')},d*110);o.unobserve(e.target)}})},{threshold:.15});els.forEach(function(e){o.observe(e)})}
revealAll('.wy');revealAll('.s3');revealAll('.wv');revealAll('.ssd','rv');revealAll('.oc-card');
// stacking scale
var cards=[].slice.call(document.querySelectorAll('.oc-card'));if(cards.length&&!rm&&getComputedStyle(cards[0]).position==='sticky'){var tick=false;
 function upd(){tick=false;for(var i=0;i<cards.length-1;i++){var c=cards[i],n=cards[i+1],cr=c.getBoundingClientRect(),nr=n.getBoundingClientRect();
  var p=Math.max(0,Math.min(1,(cr.bottom-nr.top)/cr.height));c.style.transform='scale('+(1-p*.06).toFixed(4)+')';c.style.filter='brightness('+(1-p*.08).toFixed(3)+')';}}
 addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();}
})();
/* v49: header dropdowns + compact on scroll */
;(function(){var hd=document.querySelector('.hd');if(!hd)return;
[].forEach.call(hd.querySelectorAll('.dd-tg'),function(b){b.addEventListener('click',function(e){e.preventDefault();var li=b.parentNode,o=!li.classList.contains('open');[].forEach.call(hd.querySelectorAll('.has-dd.open'),function(x){if(x!==li){x.classList.remove('open');x.querySelector('.dd-tg').setAttribute('aria-expanded','false')}});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
document.addEventListener('click',function(e){if(!e.target.closest('.has-dd'))[].forEach.call(hd.querySelectorAll('.has-dd.open'),function(x){x.classList.remove('open')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){[].forEach.call(hd.querySelectorAll('.has-dd.open'),function(x){x.classList.remove('open')});document.body.classList.remove('menu-open')}});
})();
/* v51: about page reveals */
;(function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;var els=[].slice.call(document.querySelectorAll('.ab-ch,.adm-logos'));if(!els.length)return;
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});els.forEach(function(e){io.observe(e)})})();
/* v52: founder story scrollytelling */
;(function(){var root=document.querySelector('.fs');if(!root)return;
var chs=[].slice.call(root.querySelectorAll('.fs-ch')),now=root.querySelector('.fs-now'),big=root.querySelector('.fs-big'),sub=root.querySelector('.fs-sub'),cnt=root.querySelector('.fs-count b'),dots=[].slice.call(root.querySelectorAll('.fs-dots i')),line=root.querySelector('.fs-line i'),wrap=root.querySelector('.fs-chapters'),cur=0,t=false;
function set(i){if(i===cur)return;cur=i;chs.forEach(function(c,k){c.classList.toggle('on',k===i)});dots.forEach(function(d,k){d.classList.toggle('on',k<=i)});
 now.classList.add('swap');setTimeout(function(){big.textContent=chs[i].dataset.big;sub.textContent=chs[i].dataset.sub;cnt.textContent=('0'+(i+1)).slice(-2);now.classList.remove('swap')},220)}
function upd(){t=false;var mid=innerHeight*.5,best=0,bd=1e9;chs.forEach(function(c,k){var r=c.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=k}});set(best);
 var r=wrap.getBoundingClientRect(),p=Math.max(0,Math.min(1,(mid-r.top)/r.height));if(line)line.style.setProperty('--p',(p*100).toFixed(1)+'%')}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();})();
/* v53: included explorer */
;(function(){var root=document.querySelector('.ix');if(!root)return;var tabs=[].slice.call(root.querySelectorAll('.ix-tab')),panels=[].slice.call(root.querySelectorAll('.ix-panel'));
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,cur=0,DUR=6000,el=0,last=0,paused=false,vis=false;
function show(i,user){if(i===cur&&panels[i].classList.contains('show'))return;panels[cur].classList.remove('show','on');panels[cur].hidden=true;
 tabs.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i?'true':'false');t.querySelector('.ix-bar i').style.width='0'});
 cur=i;var p=panels[i];p.hidden=false;p.classList.add('on');requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.add('show')})});el=0;
 if(user&&innerWidth<980){tabs[i].parentNode.scrollTo({left:tabs[i].offsetLeft-12,behavior:'smooth'})}}
tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i,true)});t.addEventListener('mouseenter',function(){if(innerWidth>=980)show(i)})});
var box=root.querySelector('.ix-box');box.addEventListener('mouseenter',function(){paused=true});box.addEventListener('mouseleave',function(){paused=false});
function loop(ts){var dt=last?ts-last:0;last=ts;if(vis&&!paused&&!rm){el+=dt;tabs[cur].querySelector('.ix-bar i').style.width=Math.min(100,el/DUR*100)+'%';if(el>=DUR)show((cur+1)%tabs.length)}requestAnimationFrame(loop)}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)panels[cur].classList.add('show')},{threshold:.3}).observe(box);else{vis=true;panels[0].classList.add('show')}
requestAnimationFrame(loop);})();
/* v54: stories / testimonials */
;(function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var els=[].slice.call(document.querySelectorAll('.sx-card,.sp-row,.tx-card'));
if(els.length){if(rm||!('IntersectionObserver' in window))els.forEach(function(e){e.classList.add('in')});else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}}
[].forEach.call(document.querySelectorAll('.sx-filter'),function(f){var scope=f.closest('section');var items=[].slice.call(scope.querySelectorAll('.sx-card,.tx-card'));
 f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(f.children,function(x){x.classList.toggle('on',x===b)});var v=b.dataset.f;
  items.forEach(function(it){var k=it.dataset.p!==undefined?it.dataset.p:it.dataset.r;var ok=v==='all'||k===v;it.classList.toggle('hide',!ok);if(ok)it.classList.add('in')})})});
// stat counters on these pages reuse .ws-num
var nums=[].slice.call(document.querySelectorAll('.sx-stats .ws-num'));if(nums.length&&!rm&&'IntersectionObserver' in window){nums.forEach(function(n){n.textContent='0'});var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;[].forEach.call(e.target.querySelectorAll('.ws-num'),function(n){var to=+n.dataset.to,s=performance.now();(function f(t){var k=Math.min(1,(t-s)/1600);n.textContent=Math.round(to*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(f)})(s)});o.unobserve(e.target)})},{threshold:.4});o.observe(document.querySelector('.sx-stats'))}
})();
/* v54: header scrolled state */
;(function(){var hd=document.querySelector('.hd');if(!hd)return;var t=false;function u(){t=false;hd.classList.toggle('scrolled',scrollY>40)}addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(u)}},{passive:true});u()})();

/* v55: generic reveal + step progress */
;(function(){var sel='.pg2,.pgs-head,.bk2-copy,.bk2-list li,.ws,.wm-card,.wm-map,.oc-card .oc-mid,.gc,.gb-q,.bk,.bk-ask,.bp-author,.ug-how-list li,.ug-parents,.ug-r,.ug-tabs,.ug-trs,.px-who-c,.px-w,.px-head,.px-pr,.px-q,.px-faq-side,.px-stories .sx-card,.pg-who-i,.pg-w,.pg-s,.pg-head,.pg-steps-side,.pg-promise li,.pg-banner-in,.cx-steps li:not(.cx-steps-line),.cx-next-head,.cx-q,.cx-logos,.cx-faq-list details,.cx-faq-grid>div:first-child,.sp-prog,.sp-progs-head,.bl2-feat,.bl2-box,.bl2-promo,.pg-stories .bb-head,.res-free-in,.bl-cta-in,.privacy-body,.page-privacy .block .wrap>*';
var els=[].slice.call(document.querySelectorAll(sel));if(!els.length)return;
if(!('IntersectionObserver' in window)){return}
els.forEach(function(e){var p=e.parentNode,i=[].indexOf.call(p.children,e);if(!e.style.getPropertyValue('--d'))e.style.setProperty('--d',i%4);e.classList.add('mo')});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(e){io.observe(e)});
var list=document.querySelector('.pg-s-list');if(list){var f=function(){var r=list.getBoundingClientRect(),p=Math.max(0,Math.min(100,(innerHeight*.6-r.top)/r.height*100));list.style.setProperty('--p',p+'%')};addEventListener('scroll',f,{passive:true});f();}
})();

/* v56: timeline fills when in view */
;(function(){var t=[].slice.call(document.querySelectorAll('.px-s-list,.cx-steps'));if(!t.length)return;
if(!('IntersectionObserver' in window)){t.forEach(function(x){x.classList.add('go')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}})},{threshold:.3});
t.forEach(function(x){io.observe(x)});
[].forEach.call(document.querySelectorAll('.cx-steps li:not(.cx-steps-line)'),function(li,i){li.style.setProperty('--d',i)});})();

/* v60: split headlines, photo curtains, magnetic buttons, hero parallax */
;(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!('IntersectionObserver' in window))return;
function split(el){var i=0;(function walk(node){[].slice.call(node.childNodes).forEach(function(n){
  if(n.nodeType===3){var parts=n.textContent.split(/(\s+)/),frag=document.createDocumentFragment();
    parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p));return}
      var w=document.createElement('span');w.className='w';var wi=document.createElement('span');wi.className='wi';wi.style.setProperty('--i',i++);wi.textContent=p;w.appendChild(wi);frag.appendChild(w)});
    node.replaceChild(frag,n)}
  else if(n.nodeType===1&&n.tagName!=='BR'&&!n.classList.contains('w'))walk(n)})})(el);el.classList.add('sr')}
var heads=[].slice.call(document.querySelectorAll('main h1, main h2')).filter(function(h){return !h.closest('.cover,.ts,.oc-card,.fs-stage,.sx-feat,.ug-panel,.dd')&&h.offsetParent!==null&&h.textContent.trim().length<140});
if(!RM){heads.forEach(split);
 var hio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');hio.unobserve(e.target)}})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
 heads.forEach(function(h){if(h.tagName==='H1')h.style.setProperty('--sd','120ms');hio.observe(h)});
 // photo curtains
 var ph=[].slice.call(document.querySelectorAll('.px-photo,.ev-me,.bp-cover,.ab-photo,.bk-me img,.sp-ph.has-img'));
 ph.forEach(function(p){p.classList.add('ir')});
 var pio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.__ir.classList.add('in');pio.unobserve(e.target)}})},{threshold:.1});
 ph.forEach(function(p){var t=p.parentElement||p;t.__ir=p;pio.observe(t)});
 // hero photo parallax
 var par=document.querySelector('.px-photo img,.ab-photo img');if(par){var tick=false;addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){var y=Math.min(scrollY,700);par.style.translate='0 '+(y*.06).toFixed(1)+'px';tick=false})},{passive:true})}
}
// magnetic CTAs (fine pointers only)
if(!RM&&matchMedia('(pointer:fine)').matches){[].forEach.call(document.querySelectorAll('main .btn, .hd-cta, main .px-btn, main .px-ghost'),function(b){
  b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;b.style.transform='translate('+(x*10).toFixed(1)+'px,'+(y*8).toFixed(1)+'px)'});
  b.addEventListener('mouseleave',function(){b.style.transform=''})})}
})();
;(function(){var j=document.querySelector('.jr');if(!j)return;if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){j.classList.add('on');return}var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){j.classList.add('on');o.disconnect()}})},{threshold:.25});o.observe(j)})();
;(function(){var U='https://calendly.com/sharma-satyam0706/30min',Q='?hide_gdpr_banner=1&primary_color=008792&text_color=0e1f31',re=/^\s*(book (a|your) free (consultation|call|15-minute call)|still unsure\? book)/i,busy=false;
function want(a){var h=a.getAttribute('href')||'';return h.indexOf('calendly.com')>-1||a.hasAttribute('data-cal')||re.test(a.textContent||'')}
function load(cb){if(window.Calendly&&Calendly.initPopupWidget)return cb&&cb();if(!document.querySelector('link[href*="assets.calendly.com"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://assets.calendly.com/assets/external/widget.css';document.head.appendChild(l)}if(!document.querySelector('script[src*="assets.calendly.com"]')){var s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.async=true;document.head.appendChild(s)}if(!cb)return;var t=0,iv=setInterval(function(){if(window.Calendly&&Calendly.initPopupWidget){clearInterval(iv);cb()}else if(++t>50){clearInterval(iv);busy=false;window.open(U,'_blank','noopener')}},100)}
function pre(e){var a=e.target.closest&&e.target.closest('a');if(a&&want(a))load()}
document.addEventListener('pointerover',pre,{passive:true});document.addEventListener('touchstart',pre,{passive:true});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||!want(a)||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(busy)return;busy=true;load(function(){busy=false;Calendly.initPopupWidget({url:U+Q})})});
})();
