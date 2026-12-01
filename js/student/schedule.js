document.addEventListener('DOMContentLoaded', () => {
  const user = AcadMeetStudent.start();
  if (!user) return;
  const section = user.section || 'Unassigned';

  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const schedules = AcadMeet.get('AcadMeetSchedules', [])
    .filter(schedule => schedule.section === section)
    .sort((a, b) => weekdays.indexOf(a.day) - weekdays.indexOf(b.day));

  const scheduleList = document.getElementById('student-schedule');
  scheduleList.innerHTML = schedules.map(schedule => `
    <article class="student-card">
      <div class="schedule-day">${AcadMeet.escapeHTML(schedule.day)}</div>
      <div class="student-card-main">
        <h3>${AcadMeet.escapeHTML(schedule.subject)}</h3>
        <p>${AcadMeet.escapeHTML(schedule.start)}–${AcadMeet.escapeHTML(schedule.end)} · ${AcadMeet.escapeHTML(schedule.room || 'Room TBA')}</p>
      </div>
    </article>`
  ).join('') || '<div class="empty-state">No classes are scheduled for your section yet.</div>';

});
