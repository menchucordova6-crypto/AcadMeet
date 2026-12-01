document.addEventListener('DOMContentLoaded', () => {
  const user = AcadMeetStudent.start();
  if (!user) return;
  const section = user.section || 'Unassigned';

  const activities = AcadMeet.get('AcadMeetActivities', []).filter(activity =>
    activity.id &&
    activity.status === 'Published' &&
    (activity.section === section || activity.section === 'All sections')
  );

  const activityList = document.getElementById('student-activities');
  activityList.innerHTML = activities.map(activity => {
    const submitted = (activity.submissions || []).some(
      submission => submission.userId === user.id
    );
    const dueDate = activity.dueDate
      ? `Due ${AcadMeet.escapeHTML(activity.dueDate)}`
      : 'No due date';
    const points = activity.points
      ? ` · ${AcadMeet.escapeHTML(activity.points)} points`
      : '';
    const submitForm = submitted
      ? '<span class="submission-done">✓ Submitted</span>'
      : `<form class="submission-form" data-activity="${AcadMeet.escapeHTML(activity.id)}">
           <textarea name="response" required rows="2" placeholder="Write your answer or submission note"></textarea>
           <button class="btn btn-primary btn-small">Submit activity</button>
         </form>`;

    return `
      <article class="student-card activity-card">
        <div class="activity-mark">✎</div>
        <div class="student-card-main">
          <span class="student-meta">${AcadMeet.escapeHTML(activity.subject)} · ${AcadMeet.escapeHTML(activity.section)}</span>
          <h3>${AcadMeet.escapeHTML(activity.title)}</h3>
          <p>${AcadMeet.escapeHTML(activity.description)}</p>
          <small>${dueDate}${points}</small>
          ${submitForm}
        </div>
      </article>`;
  }).join('') || '<div class="empty-state">No activities have been posted for your section yet.</div>';

  activityList.addEventListener('submit', event => {
    if (!event.target.matches('.submission-form')) return;
    event.preventDefault();

    const list = AcadMeet.get('AcadMeetActivities', []);
    const activity = list.find(item => item.id === event.target.dataset.activity);
    if (!activity) return;

    activity.submissions = activity.submissions || [];
    activity.submissions.push({
      userId: user.id,
      userName: user.name,
      response: new FormData(event.target).get('response'),
      submittedAt: new Date().toISOString()
    });

    AcadMeet.set('AcadMeetActivities', list);
    location.reload();
  });

});
