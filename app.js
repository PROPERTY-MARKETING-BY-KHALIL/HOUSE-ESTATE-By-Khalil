
// Animated stat counters
document.addEventListener('DOMContentLoaded',function(){
  var nums=document.querySelectorAll('.num[data-count]');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return; io.unobserve(e.target);
    var target=parseFloat(e.target.getAttribute('data-count')),t0=null,dur=1400;
    function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/dur,1);
      e.target.textContent=Math.floor(target*p).toLocaleString()+(p===1?'+':'');
      if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  });},{threshold:.4});
  nums.forEach(function(n){io.observe(n);});

  // Listing filters (projects page)
  var cards=document.querySelectorAll('.card[data-type]');
  function val(id){var el=document.getElementById(id);return el?el.value:'all';}
  function apply(){
    var t=val('f-type'),c=val('f-city'),s=val('f-status'),b=val('f-budget'),pu=val('f-purpose');
    var qEl=document.getElementById('f-search');
    var q=qEl?qEl.value.toLowerCase():'';
    var shown=0;
    cards.forEach(function(card){
      var ok=(t==='all'||card.dataset.type===t)&&(c==='all'||card.dataset.city===c)
        &&(s==='all'||card.dataset.status===s)&&(b==='all'||card.dataset.budget===b)
        &&(pu==='all'||card.dataset.purpose===pu)
        &&(!q||card.textContent.toLowerCase().indexOf(q)>-1);
      card.style.display=ok?'':'none'; if(ok)shown++;
    });
    var n=document.getElementById('result-count'); if(n)n.textContent=shown;
  }
  ['f-type','f-city','f-status','f-budget','f-purpose','f-search'].forEach(function(id){
    var el=document.getElementById(id); if(el){el.addEventListener('change',apply);el.addEventListener('input',apply);}
  });
  if(cards.length)apply();

  // Lead forms: save to localStorage + WhatsApp fallback link
  document.querySelectorAll('form.lead').forEach(function(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var data={form:f.getAttribute('data-form')||'lead',at:new Date().toISOString()};
      var lines=[];
      f.querySelectorAll('input,select,textarea').forEach(function(inp){
        if(inp.type==='checkbox'){data[inp.name]=inp.checked;return;}
        if(inp.name){data[inp.name]=inp.value;lines.push(inp.name+': '+inp.value);}
      });
      var key='estate_leads'; var all=[];
      try{all=JSON.parse(localStorage.getItem(key)||'[]');}catch(e){}
      all.push(data); localStorage.setItem(key,JSON.stringify(all));
      var wa=f.getAttribute('data-wa');
      var msg=f.querySelector('.formmsg');
      if(wa){
        var url='https://wa.me/'+wa+'?text='+encodeURIComponent('New website enquiry\n'+lines.join('\n'));
        if(msg)msg.innerHTML='Saved. <a href="'+url+'" target="_blank" rel="noopener">Tap here to also send it on WhatsApp</a>.';
        window.open(url,'_blank');
      }else if(msg){msg.textContent='Thank you. Your details have been saved.';}
      f.reset();
    });
  });
});
