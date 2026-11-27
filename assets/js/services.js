(function(){
  'use strict';
  var box=document.getElementById('service-list');
  if(!box)return;
  fetch('/assets/data/services.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(function(items){
    box.innerHTML='';
    items.forEach(function(s){
      var a=document.createElement('article');a.className='card reveal';
      a.innerHTML='<div class="icon">'+escapeHtml(s.icon)+'</div><h3>'+escapeHtml(s.name)+'</h3><p>'+escapeHtml(s.description)+'</p>';
      box.appendChild(a);
    });
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.08});box.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});}
  }).catch(function(){box.innerHTML='<p>Services could not be loaded. Please refresh the page.</p>';});
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
})();
