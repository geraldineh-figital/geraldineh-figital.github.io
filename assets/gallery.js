/* Visor de imágenes: cualquier elemento con data-gallery="img1|img2|..." abre el visor al tocarlo. */
(function(){
  var d=document.createElement('dialog');d.className='viewer';d.setAttribute('aria-label','Visor de imágenes');
  d.innerHTML='<figure><img alt=""><figcaption><span class="t"></span><span class="n"></span></figcaption></figure>'+
    '<button class="v-close" aria-label="Cerrar">Cerrar</button>'+
    '<button class="v-prev" aria-label="Imagen anterior">‹</button><button class="v-next" aria-label="Imagen siguiente">›</button>';
  document.body.appendChild(d);
  var img=d.querySelector('img'),t=d.querySelector('.t'),n=d.querySelector('.n'),list=[],i=0,title='';
  function show(){img.src=list[i];img.alt=title+', imagen '+(i+1);t.textContent=title;n.textContent=list.length>1?(i+1)+' de '+list.length:'';
    d.querySelector('.v-prev').hidden=d.querySelector('.v-next').hidden=list.length<2}
  function go(k){i=(i+k+list.length)%list.length;show()}
  function open(el){list=el.getAttribute('data-gallery').split('|');i=0;title=el.getAttribute('data-title')||'';show();
    if(d.showModal)d.showModal();else d.setAttribute('open','')}
  document.addEventListener('click',function(e){var el=e.target.closest('[data-gallery]');if(el){e.preventDefault();open(el)}});
  document.querySelectorAll('[data-gallery]').forEach(function(el){if(!el.matches('a,button')){el.tabIndex=0;el.setAttribute('role','button')}
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(el)}})});
  d.querySelector('.v-close').onclick=function(){d.close()};
  d.querySelector('.v-prev').onclick=function(){go(-1)};
  d.querySelector('.v-next').onclick=function(){go(1)};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  var x0=null;d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  d.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(dx<0?1:-1);x0=null});
})();
