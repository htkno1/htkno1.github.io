(function(){
  'use strict';
  var form=document.getElementById('project-form');
  if(!form)return;
  var status=document.getElementById('form-status');
  var btn=document.getElementById('submit-btn');
  var started=Date.now();
  var sending=false;

  function show(msg,ok){
    status.textContent=msg;
    status.className='status show '+(ok?'ok':'err');
    status.setAttribute('role',ok?'status':'alert');
  }
  function clean(v){return String(v||'').trim().replace(/[\u0000-\u001F\u007F]/g,'');}

  function validate(){
    var ok=true;
    form.querySelectorAll('.invalid').forEach(function(el){el.classList.remove('invalid');});
    var checks=[
      ['full_name',function(v){return v.length>=2;}],
      ['email',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);}],
      ['project_title',function(v){return v.length>=3;}],
      ['description',function(v){return v.length>=10;}],
      ['category',function(v){return v.length>0;}]
    ];
    checks.forEach(function(c){
      var el=form.elements[c[0]];
      if(!el)return;
      if(!c[1](clean(el.value))){el.closest('.field').classList.add('invalid');ok=false;}
    });
    var consent=document.getElementById('consent');
    if(!consent.checked){consent.closest('fieldset').classList.add('invalid');document.getElementById('consent-error').style.display='block';ok=false;}
    else document.getElementById('consent-error').style.display='none';
    if(!ok)show('Please check the highlighted fields before sending.',false);
    return ok;
  }

  function payload(){
    var d={};
    Array.prototype.forEach.call(form.elements,function(el){
      if(!el.name||el.name==='consent'||el.name==='website')return;
      if(el.type==='checkbox')return;
      d[el.name]=clean(el.value);
    });
    d.consent=true;
    d._t=Date.now()-started;
    return d;
  }

  function fingerprint(d){
    var s=[d.email,d.project_title,d.description].join('|').toLowerCase();
    var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))|0;}
    return 'req_'+Math.abs(h).toString(36);
  }

  form.addEventListener('submit',async function(e){
    e.preventDefault();
    if(sending)return;
    if(clean(document.getElementById('website').value))return; // honeypot: silent
    if(!validate())return;
    var d=payload();
    if(d._t<2500){show('Please take a moment to review your request before sending.',false);return;}
    var fp=fingerprint(d);
    try{
      if(sessionStorage.getItem(fp)){show('This request appears to have already been submitted. Please refresh and add new details if needed.',false);return;}
    }catch(err){}

    var endpoint=(window.PROJECT_REQUEST_ENDPOINT||'').replace(/\/$/,'');
    if(!endpoint){show('The request service is not configured yet. Please try again shortly.',false);return;}

    sending=true;btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Sending…';
    show('Sending your request…',true);
    try{
      var res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d),signal:AbortSignal.timeout(20000)});
      var body={};try{body=await res.json();}catch(err){}
      if(!res.ok)throw new Error(body.error||('Server returned '+res.status));
      try{sessionStorage.setItem(fp,Date.now().toString());}catch(err){}
      show('Your project request has been received successfully. Thank you! I will review your requirements.',true);
      form.reset();started=Date.now();
    }catch(err){
      show('Sorry, your request could not be sent ('+(err&&err.message?err.message:'network error')+'). Please try again.',false);
    }finally{
      sending=false;btn.disabled=false;btn.textContent='Send project request';
    }
  });
})();
