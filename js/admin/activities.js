window.AdminPage = ui => {
  const { $, get, set, esc, table } = ui;

  function activityForm(activity = {}) {
    const section = activity.section || 'All sections';
    const status = activity.status || 'Published';

    ui.modal(
      activity.id ? 'Edit activity' : 'Post an activity',
      `<form id="modal-form" class="admin-form-grid">
        <label class="wide">Activity title
          <input name="title" required value="${esc(activity.title)}">
        </label>
        <label>Subject
          <input name="subject" required value="${esc(activity.subject)}">
        </label>
        <label>Section
          <select name="section" required>${ui.sectionOptions(section)}</select>
        </label>
        <label>Due date
          <input name="dueDate" type="date" value="${esc(activity.dueDate)}">
        </label>
        <label>Points
          <input name="points" type="number" min="0" value="${esc(activity.points || 0)}">
        </label>
        <label class="wide">Instructions
          <textarea name="description" rows="4" required>${esc(activity.description)}</textarea>
        </label>
        <label>Status
          <select name="status">
            <option ${status === 'Published' ? 'selected' : ''}>Published</option>
            <option ${status === 'Draft' ? 'selected' : ''}>Draft</option>
          </select>
        </label>
        <div class="wide"><button class="btn btn-primary">Save activity</button></div>
      </form>`,
      form => {
        const activities = get('Activities');
        const updated = {
          id: activity.id || `act-${Date.now()}`,
          title: form.get('title'),
          subject: form.get('subject'),
          section: form.get('section'),
          dueDate: form.get('dueDate'),
          points: form.get('points'),
          description: form.get('description'),
          status: form.get('status'),
          createdAt: activity.createdAt || new Date().toISOString(),
          submissions: activity.submissions || []
        };
        const index = activities.findIndex(item => item.id === updated.id);

        if (index < 0) activities.unshift(updated);
        else activities[index] = updated;

        set('Activities', activities);
        ui.log(`${updated.status} activity: ${updated.title}`);
      }
    );
  }

  const activities = get('Activities').filter(activity => activity.id);
  const submissions = activities.flatMap(activity =>
    (activity.submissions || []).map(submission => ({ activity, submission }))
  );

  $('admin-content').innerHTML = `
    <div class="admin-title-row">
      <div>
        <h1>Activities</h1>
        <p>Create assignments, publish them to a section, or save a draft.</p>
      </div>
      <button class="btn btn-primary" id="add">＋ New activity</button>
    </div>
    <div class="admin-panel">
      <div id="activity-table"></div>
    </div>
    <div class="admin-panel">
      <div class="admin-panel-head">
        <h3>Student submissions (${submissions.length})</h3>
      </div>
      <div id="submission-table"></div>
    </div>`;

  $('activity-table').innerHTML = table(
    ['Activity', 'Subject', 'Section', 'Due date', 'Status', 'Actions'],
    activities.map(activity => `
      <tr>
        <td><b>${esc(activity.title)}</b><br><small>${esc(activity.description)}</small></td>
        <td>${esc(activity.subject)}</td>
        <td>${esc(activity.section)}</td>
        <td>${esc(activity.dueDate || '—')}</td>
        <td><span class="status ${activity.status === 'Draft' ? 'pending' : ''}">${esc(activity.status)}</span></td>
        <td><div class="admin-actions">
          <button class="btn btn-outline btn-small" data-edit="${esc(activity.id)}">Edit</button>
          <button class="btn btn-outline btn-small" data-toggle="${esc(activity.id)}">${activity.status === 'Published' ? 'Unpublish' : 'Publish'}</button>
          <button class="btn btn-danger btn-small" data-delete="${esc(activity.id)}">Delete</button>
        </div></td>
      </tr>`).join('')
  );

  $('submission-table').innerHTML = table(
    ['Student', 'Activity', 'Section', 'Submitted', 'Response'],
    submissions.map(({ activity, submission }) => {
      const date = new Date(submission.submittedAt);
      const submittedAt = Number.isNaN(date.getTime()) ? '—' : date.toLocaleString();

      return `
        <tr>
          <td>${esc(submission.userName || 'Student')}</td>
          <td>${esc(activity.title)}</td>
          <td>${esc(activity.section || '—')}</td>
          <td>${esc(submittedAt)}</td>
          <td class="submission-response">${esc(submission.response || 'No response text')}</td>
        </tr>`;
    }).join('')
  );

  $('add').addEventListener('click', () => activityForm());
  $('activity-table').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;

    const activities = get('Activities');
    const id = button.dataset.edit || button.dataset.toggle || button.dataset.delete;
    const activity = activities.find(item => item.id === id);
    if (!activity) return;

    if (button.dataset.edit) activityForm(activity);

    if (button.dataset.toggle) {
      activity.status = activity.status === 'Published' ? 'Draft' : 'Published';
      set('Activities', activities);
      ui.log(`${activity.status} activity: ${activity.title}`);
      ui.render();
    }

    if (button.dataset.delete && confirm('Delete this activity and its submissions?')) {
      set('Activities', activities.filter(item => item !== activity));
      ui.render();
    }
  });
};
