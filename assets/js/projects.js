(function(){
  'use strict';
  var box=document.getElementById('project-list');
  if(!box)return;
  fetch('/assets/data/projects.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(function(items){
    box.innerHTML='';
    items.forEach(function(p){
      var a=document.createElement('article');a.className='card reveal';
      var chips=(p.technologies||[]).map(function(t){return '<span class="chip">'+escapeHtml(t)+'</span>';}).join('');
      var links=(p.links||[]).map(function(l){return '<a href="'+escapeHtml(l.url)+'" rel="noopener">'+escapeHtml(l.label)+'</a>';}).join(' · ');
      a.innerHTML='<h3>'+escapeHtml(p.name)+'</h3><p>'+escapeHtml(p.description)+'</p><div class="chips">'+chips+'</div><p>'+links+'</p>';
      box.appendChild(a);
    });
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.08});box.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});}
  }).catch(function(){box.innerHTML='<p>Projects could not be loaded. Please refresh the page.</p>';});
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
})();
