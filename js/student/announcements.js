document.addEventListener('DOMContentLoaded', () => {
  const user = AcadMeetStudent.start();
  if (!user) return;
  const section = user.section || 'Unassigned';

  const announcements = AcadMeet.get('AcadMeetAnnouncements', [])
    .filter(item => !item.section || item.section === 'All sections' || item.section === section);

  const announcementList = document.getElementById('student-announcements');
  announcementList.innerHTML = announcements.map(item => `
    <article class="student-card announcement-card">
      <div class="announcement-mark">✦</div>
      <div class="student-card-main">
        <span class="student-meta">${AcadMeet.escapeHTML(item.section || 'All sections')} · ${AcadMeet.escapeHTML(item.date || '')}</span>
        <h3>${AcadMeet.escapeHTML(item.title)}</h3>
        <p>${AcadMeet.escapeHTML(item.message)}</p>
      </div>
    </article>`
  ).join('') || '<div class="empty-state">No announcements for your section.</div>';

});
