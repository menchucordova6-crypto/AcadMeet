(() => {
  const user = AcadMeetStudent.start();
  if (!user) return;

  const thread = document.getElementById('student-chat-thread');
  const form = document.getElementById('student-chat-form');
  const render = () => {
    const messages = AcadMeet.get('AcadMeetMessages', [])
      .filter(message => String(message.studentId) === String(user.id));
    thread.innerHTML = messages.length ? messages.map(message => `
      <div class="chat-message ${message.senderRole === 'admin' ? 'from-admin' : 'from-student'}">
        <b>${message.senderRole === 'admin' ? 'Admin' : 'You'}</b>
        <p>${AcadMeet.escapeHTML(message.text)}</p><small>${AcadMeet.escapeHTML(message.date)}</small>
      </div>`).join('') : '<p class="chat-empty">No messages yet. You can start the conversation below.</p>';
    thread.scrollTop = thread.scrollHeight;
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = new FormData(form).get('message').trim();
    if (!text) return;
    const messages = AcadMeet.get('AcadMeetMessages', []);
    messages.push({ id: `msg-${Date.now()}`, studentId: user.id, senderRole: 'user', senderName: user.name, text, date: new Date().toLocaleString() });
    AcadMeet.set('AcadMeetMessages', messages);
    form.reset();
    render();
  });

  window.addEventListener('storage', event => {
    if (event.key === 'AcadMeetMessages') render();
  });
  render();
})();
