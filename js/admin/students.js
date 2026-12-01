window.AdminPage=ui=>{
 const {$,get,esc,table}=ui,students=get('Users').filter(u=>u.role==='user'),groups=[...new Set(students.map(s=>s.section||'Unassigned'))];
 $('admin-content').innerHTML=`<div class="admin-title-row"><div><h1>Registered students</h1><p>Browse student accounts by section.</p></div><div class="admin-tools"><select id="section-filter"><option value="all">All sections</option>${groups.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div></div><div class="admin-panel"><div id="table-area"></div></div>`;
 const draw=()=>{const section=$('section-filter').value,filtered=students.filter(s=>section==='all'||(s.section||'Unassigned')===section);$('table-area').innerHTML=table(['Student','Email','Contact','Section'],filtered.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.email)}</td><td>${esc(s.phone||'—')}</td><td><span class="status">${esc(s.section||'Unassigned')}</span></td></tr>`).join(''))};$('section-filter').onchange=draw;draw();
};
