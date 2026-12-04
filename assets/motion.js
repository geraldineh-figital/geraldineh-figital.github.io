/* aparición al scroll: cada página indica qué revelar con data-sel y qué escalonar con data-stagger */
(function(){
  var me=document.currentScript,sel=me.getAttribute('data-sel')||'',stg=me.getAttribute('data-stagger')||'';
  var h=document.querySelector('main h1, .hero h1, .ahero h1, .head h1, h1');
  if(h){var parts=h.innerHTML.split(/<br\s*\/?>/i);h.innerHTML=parts.map(function(p,i){return '<span class="ln"><span style="transition-delay:'+(0.15+i*0.18)+'s">'+p+'</span></span>'}).join('');requestAnimationFrame(function(){requestAnimationFrame(function(){h.classList.add('in')})})}
  if(!sel)return;
  var els=document.querySelectorAll(sel);
  els.forEach(function(e){e.classList.add('rv')});
  if(stg){document.querySelectorAll(stg).forEach(function(g){var k=0;[].forEach.call(g.children,function(c){if(c.classList.contains('rv')){c.style.transitionDelay=((k%4)*0.12)+'s';k++}})})}
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
})();
