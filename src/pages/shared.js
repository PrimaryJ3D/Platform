(function(){
var toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('site-nav');
if(toggle&&nav){toggle.addEventListener('click',function(){var open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});}
document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===location.pathname)a.setAttribute('aria-current','page');});
document.querySelectorAll('form[data-form-kind]').forEach(function(form){
  form.addEventListener('submit',async function(event){
    event.preventDefault();
    if(!form.reportValidity())return;
    var status=form.querySelector('.form-status'),button=form.querySelector('button[type="submit"]');
    if(!status||!button)return;
    var label=button.textContent;
    button.disabled=true;button.textContent='Sending...';status.textContent='';status.className='form-status';
    try{
      var data=Object.fromEntries(new FormData(form));
      var response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      var result=await response.json();
      if(!response.ok||result.ok!==true){throw new Error(result.message||'Your message could not be sent. Please try again.');}
      status.textContent=result.message;status.classList.add('success');form.reset();
    }catch(error){status.textContent=error instanceof Error?error.message:'Your message could not be sent. Please try again.';status.classList.add('error');}
    finally{button.disabled=false;button.textContent=label;}
  });
});
})();