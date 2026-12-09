(function(){
 var JSD='https://cdn.jsdelivr.net/gh/LanaBelous/erp-atlas-site@main/partners/';
 // product mockup in iframe
 var f=document.getElementById('mock');
 if(f){var fit=function(){try{var d=f.contentDocument;if(d&&d.documentElement)f.style.height=d.documentElement.scrollHeight+'px'}catch(e){}};
  f.addEventListener('load',function(){fit();setTimeout(fit,600);setTimeout(fit,1500)});window.addEventListener('resize',function(){setTimeout(fit,200)});
  fetch(JSD+'mockup-projects.html').then(function(r){return r.text()}).then(function(t){f.srcdoc=t}).catch(function(){});}
 // EBITDA chart animation
 var svg=document.querySelector('.nap-chart.nap-one svg');
 if(svg){var L=[].slice.call(svg.querySelectorAll('.nap-gl')),B=svg.getElementById?svg.getElementById('gband'):document.getElementById('gband'),E=svg.querySelector('.nap-gend');
  var set=function(t){L.forEach(function(l){var y=+l.getAttribute('data-y');l.setAttribute('x2',50+340*t);l.setAttribute('y2',200+(y-200)*t)});
   B.setAttribute('points','50,200 '+(50+340*t)+','+(200-140*t)+' '+(50+340*t)+','+(200-70*t));E.style.opacity=t>=1?1:0};
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!still&&'IntersectionObserver' in window){set(0);
   var go=function(){var t0=performance.now(),D=1800;var step=function(n){var k=Math.min(1,(n-t0)/D),t=1-Math.pow(1-k,3);set(t);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
   var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();go()}},{threshold:.4});io.observe(svg);}}
 // sliders
 function slider(tid,pid,nid,gap){var t=document.getElementById(tid),p=document.getElementById(pid),n=document.getElementById(nid);if(!t)return;
  var step=function(){return (gap==='full'?t.clientWidth:t.firstElementChild.getBoundingClientRect().width)+(gap==='full'?20:16)};
  var upd=function(){p.disabled=t.scrollLeft<4;n.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4};
  p.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'})});n.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'})});
  t.addEventListener('scroll',function(){requestAnimationFrame(upd)});window.addEventListener('resize',upd);upd();
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')n.click();if(e.key==='ArrowLeft')p.click()});}
 slider('fbTrack','fbPrev','fbNext','card');slider('csTrack','csPrev','csNext','full');
})();
