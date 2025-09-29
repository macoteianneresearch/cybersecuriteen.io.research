
(function(){
  function qs(s){return document.querySelector(s)}
  function qsa(s){return document.querySelectorAll(s)}
  const USERS='cst_users', LOG='cst_log', CUR='cst_current';
  function loadUsers(){return JSON.parse(localStorage.getItem(USERS)||'[]')}
  function saveUsers(u){localStorage.setItem(USERS, JSON.stringify(u))}
  function pushLog(d){ const l=JSON.parse(localStorage.getItem(LOG)||'[]'); l.unshift({time:new Date().toLocaleString(), detail:d, user: localStorage.getItem(CUR)||'guest'}); localStorage.setItem(LOG, JSON.stringify(l)); }
  function getLogs(){return JSON.parse(localStorage.getItem(LOG)||'[]')}
  // signup
  const sf = qs('#signupForm'); if(sf) sf.addEventListener('submit', function(e){ e.preventDefault(); const fd=new FormData(sf); const u={name:fd.get('name'), birthday:fd.get('birthday'), age:fd.get('age'), scanId:fd.get('scanId'), role:fd.get('role')}; const users=loadUsers(); users.unshift(u); saveUsers(users); localStorage.setItem(CUR,u.scanId); pushLog(u.name+' signed up'); alert('Signed up'); window.location.href='dashboard.html'; });
  // login
  const lf = qs('#loginForm'); if(lf) lf.addEventListener('submit', function(e){ e.preventDefault(); const fd=new FormData(lf); const scan=fd.get('scanId'); const users=loadUsers(); const u=users.find(x=>x.scanId===scan); if(!u){alert('Not found'); return;} localStorage.setItem(CUR,scan); pushLog(u.name+' logged in'); window.location.href='dashboard.html'; });
  // dashboard render
  function renderDashboard(){ if(!qs('#activityFeed')) return; const feed=qs('#activityFeed'); const logs=getLogs(); feed.innerHTML=''; if(logs.length===0) feed.innerHTML='<div>No activity yet</div>'; logs.slice(0,200).forEach(it=>{ const d=document.createElement('div'); d.className='card'; d.style.marginBottom='8px'; d.innerHTML='<strong>'+it.detail+'</strong><div style="font-size:12px;color:#99a">'+it.user+' • '+it.time+'</div>'; feed.appendChild(d); }); }
  document.addEventListener('DOMContentLoaded', renderDashboard);
  window.CST = {
    genFB: function(container){
      if(!container) return;
      container.innerHTML='';
      const posts = ['Lovely day at the beach!','Reminder: Project due','New pastries at bakery','Win ₱100,000 now! Click here: claim-now-free.xyz'];
      posts.sort(()=>0.5-Math.random()).forEach(p=>{ const art=document.createElement('article'); art.className='post'; if(p.includes('Win')){ art.classList.add('suspicious'); art.dataset.reason='scam-post'; art.innerHTML='<div class="post-header"><strong>Promo</strong></div><div class="post-body">'+p+'</div><div><button class="btn small warn">Inspect</button></div>'; } else art.innerHTML='<div class="post-header"><strong>User</strong></div><div class="post-body">'+p+'</div>'; container.appendChild(art); });
      setTimeout(()=>{ qsa('.suspicious').forEach(el=> el.addEventListener('click', function(e){ e.preventDefault(); const msg='This looks like a scam.'; document.getElementById('iosBody').textContent=msg; document.getElementById('iosWarning').style.display='flex'; pushLog('Inspected suspicious post: '+msg); })); qsa('.warn').forEach(b=> b.addEventListener('click', function(e){ e.preventDefault(); const p=b.closest('.suspicious'); if(p) p.click(); })); },100);
    },
    genGm: function(container){
      if(!container) return;
      container.innerHTML='';
      const mails = [{from:'friend@example.com',subject:'Lunch?'},{from:'security@googIe.com',subject:'URGENT: Verify account',scam:true}];
      mails.sort(()=>0.5-Math.random()).forEach(m=>{ const div=document.createElement('div'); div.className='email-row'; if(m.scam){ div.classList.add('suspicious'); div.dataset.reason='phishing-email'; div.innerHTML='<div><strong>'+m.from+'</strong></div><div>'+m.subject+'</div><div><button class="btn small warn">Inspect</button></div>'; } else div.innerHTML='<div><strong>'+m.from+'</strong></div><div>'+m.subject+'</div>'; container.appendChild(div); });
      setTimeout(()=>{ qsa('.suspicious').forEach(el=> el.addEventListener('click', function(e){ e.preventDefault(); const msg='This email seems phishing'; document.getElementById('iosBody').textContent=msg; document.getElementById('iosWarning').style.display='flex'; pushLog('Inspected suspicious email: '+msg); })); qsa('.warn').forEach(b=> b.addEventListener('click', function(e){ e.preventDefault(); const p=b.closest('.suspicious'); if(p) p.click(); })); },100);
    }
  };
  document.addEventListener('DOMContentLoaded', function(){ const report=qs('#reportBtn'); if(report) report.addEventListener('click', function(){ pushLog('Reported content'); document.getElementById('iosWarning').style.display='none'; alert('Reported (demo)'); }); const dismiss=qs('#dismissBtn'); if(dismiss) dismiss.addEventListener('click', function(){ pushLog('Dismissed warning'); document.getElementById('iosWarning').style.display='none'; }); });
})();
