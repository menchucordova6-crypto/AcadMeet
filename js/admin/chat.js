window.AdminPage = ui => {
  const { $, get, set, esc } = ui;
  const students = get('Users').filter(user => user.role === 'user');
  const messages = get('Messages');
  const studentId = new URLSearchParams(location.search).get('student') || students[0]?.id || '';
  const student = students.find(user => String(user.id) === String(studentId));
  const thread = messages.filter(message => String(message.studentId) === String(studentId));

  $('admin-content').innerHTML = `
    <div class="admin-title-row"><div><h1>Student chat</h1><p>Reply to messages from registered students.</p></div></div>
    <div class="admin-panel chat-panel">
      <label class="chat-picker">Choose student<select id="chat-student">${students.map(user => `<option value="${esc(user.id)}" ${String(user.id) === String(studentId) ? 'selected' : ''}>${esc(user.name)} · ${esc(user.section || 'No section')}</option>`).join('')}</select></label>
      ${student ? `<div class="chat-heading"><b>${esc(student.name)}</b><small>${esc(student.section || 'No section')}</small></div>
        <div class="chat-thread" id="chat-thread">${thread.length ? thread.map(message => `<div class="chat-message ${message.senderRole === 'admin' ? 'from-admin' : 'from-student'}"><b>${message.senderRole === 'admin' ? 'Admin' : esc(student.name)}</b><p>${esc(message.text)}</p><small>${esc(message.date)}</small></div>`).join('') : '<p class="admin-empty">No messages yet. Start the conversation below.</p>'}</div>
        <form id="chat-form" class="chat-compose"><textarea name="message" rows="2" maxlength="1000" placeholder="Write a reply…" required></textarea><button class="btn btn-primary">Send</button></form>` : '<p class="admin-empty">No registered students are available to chat.</p>'}
    </div>`;

  $('chat-student').onchange = event => { location.href = `chat.html?student=${encodeURIComponent(event.target.value)}`; };
  $('chat-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get('message').trim();
    if (!text || !student) return;
    const latest = get('Messages');
    latest.push({ id: `msg-${Date.now()}`, studentId: student.id, senderRole: 'admin', senderName: ui.user.name, text, date: new Date().toLocaleString() });
    set('Messages', latest);
    ui.render();
  });
};
