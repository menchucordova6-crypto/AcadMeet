window.AdminPage=ui=>{
 const {$,get,set,esc,table}=ui,items=get('Announcements');
 $('admin-content').innerHTML=`<div class="admin-title-row"><div><h1>Announcements</h1><p>Share news with all students or a specific section.</p></div><button class="btn btn-primary" id="add">＋ New announcement</button></div><div class="admin-panel"><div id="table-area"></div></div>`;
 $('table-area').innerHTML=table(['Announcement','Audience','Posted','Actions'],items.map(x=>`<tr><td><b>${esc(x.title)}</b><br>${esc(x.message)}</td><td>${esc(x.section||'All sections')}</td><td>${esc(x.date)}</td><td><button class="btn btn-danger btn-small" data-del="${x.id}">Delete</button></td></tr>`).join(''));
 $('add').onclick=()=>ui.modal('New announcement',`<form id="modal-form" class="admin-form-grid"><label class="wide">Title<input name="title" required></label><label>Audience section<select name="section">${ui.sectionOptions()}</select></label><label class="wide">Message<textarea name="message" rows="4" required></textarea></label><div class="wide"><button class="btn btn-primary">Publish announcement</button></div></form>`,d=>{const list=get('Announcements');list.unshift({id:'ann-'+Date.now(),title:d.get('title'),section:d.get('section'),message:d.get('message'),date:new Date().toLocaleString()});set('Announcements',list)});
 $('table-area').onclick=e=>{const id=e.target.closest('[data-del]')?.dataset.del;if(id){set('Announcements',get('Announcements').filter(x=>x.id!==id));ui.render()}};
};



