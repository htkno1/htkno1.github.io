(function(){
  'use strict';
  var root=document.documentElement;
  var saved=null;
  try{saved=localStorage.getItem('htk_theme');}catch(e){}
  if(saved==='light'||saved==='dark')root.dataset.theme=saved;
  var btn=document.getElementById('theme-toggle');
  if(btn)btn.addEventListener('click',function(){
    var next=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=next;
    try{localStorage.setItem('htk_theme',next);}catch(e){}
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});
    },{threshold:.08});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('visible');});
  }
})();
