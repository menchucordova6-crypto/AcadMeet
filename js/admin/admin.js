(() => {
  const page = document.body.dataset.adminPage;
  const user = AcadMeet.user();

  if (!user || user.role !== 'admin') {
    location.href = '../login.html';
    return;
  }

  const navigation = [
    ['dashboard', 'Dashboard', '▦'],
    ['activities', 'Activities', '✎'],
    ['registered-students', 'Registered students', '♙'],
    ['schedules', 'Schedules', '▤'],
    ['announcements', 'Announcements', '◉'],
    ['chat', 'Student chat', '✉']
  ];
  const pageTitles = {
    dashboard: 'Dashboard',
    activities: 'Activities',
    'registered-students': 'Registered students',
    schedules: 'Schedules',
    announcements: 'Announcements',
    chat: 'Student chat'
  };

  document.getElementById('admin-app').innerHTML = `
    <div class="admin-shell">
      <aside class="admin-sidebar" id="sidebar">
        <a class="admin-brand" href="dashboard.html">✦ AcadMeet<span>.</span></a>
        <div class="admin-nav-label">WORKSPACE</div>
        <nav class="admin-nav">
          ${navigation.map(([key, title, icon]) => `
            <a class="${page === key ? 'active' : ''}" href="${key}.html">
              <i>${icon}</i>${title}
            </a>`).join('')}
        </nav>
        <div class="sidebar-bottom">
          <nav class="admin-nav">
            <a href="../student/schedule.html"><i>↗</i>Student view</a>
            <a href="#" id="admin-logout"><i>⇥</i>Log out</a>
          </nav>
        </div>
      </aside>
      <section class="admin-main">
        <header class="admin-topbar">
          <div class="admin-topbar-left">
            <button class="mobile-menu" id="mobile-menu">☰</button>
            <h2>${pageTitles[page] || 'Dashboard'}</h2>
          </div>
          <div class="admin-top-user">Administrator · ${user.name}</div>
        </header>
        <main class="admin-content" id="admin-content"></main>
      </section>
    </div>
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal">
        <div class="modal-head">
          <h2 id="modal-title">Add item</h2>
          <button class="icon-btn" id="modal-close">✕</button>
        </div>
        <div id="modal-content"></div>
      </div>
    </div>`;

  const ui = {
    page,
    user,
    $: id => document.getElementById(id),
    get: key => AcadMeet.get(`AcadMeet${key}`, []),
    set: (key, value) => AcadMeet.set(`AcadMeet${key}`, value),
    esc: value => AcadMeet.escapeHTML(value),
    sectionOptions(selected = 'All sections') {
      const sections = [...new Set(this.get('Users')
        .filter(account => account.role === 'user')
        .map(account => account.section)
        .filter(Boolean))];

      if (selected !== 'All sections' && !sections.includes(selected)) {
        sections.push(selected);
      }

      const options = ['All sections', ...sections]
        .map(section => `<option ${section === selected ? 'selected' : ''}>${this.esc(section)}</option>`)
        .join('');

      return options;
    },
    table(headers, rows) {
      const body = rows || `<tr><td colspan="${headers.length}" class="admin-empty">Nothing here yet.</td></tr>`;
      return `
        <div class="admin-table">
          <table>
            <thead><tr>${headers.map(header => `<th>${header}</th>`).join('')}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>`;
    },
    log(text) {
      const activityLog = this.get('Activities');
      activityLog.unshift({ text, date: new Date().toLocaleString() });
      this.set('Activities', activityLog.slice(0, 30));
    },
    close() {
      this.$('modal-backdrop').classList.remove('open');
    },
    modal(title, html, save) {
      this.$('modal-title').textContent = title;
      this.$('modal-content').innerHTML = html;
      this.$('modal-backdrop').classList.add('open');
      this.$('modal-form').onsubmit = event => {
        event.preventDefault();
        save(new FormData(event.currentTarget));
        this.close();
        this.render();
      };
    },
    render() {
      window.AdminPage?.(this);
    }
  };

  window.AdminUI = ui;

  document.addEventListener('DOMContentLoaded', () => {
    ui.$('admin-logout').addEventListener('click', event => {
      event.preventDefault();
      localStorage.removeItem('AcadMeetCurrentUser');
      location.href = '../login.html';
    });

    ui.$('mobile-menu').addEventListener('click', () => {
      ui.$('sidebar').classList.toggle('open');
    });
    ui.$('modal-close').addEventListener('click', () => ui.close());
    ui.$('modal-backdrop').addEventListener('click', event => {
      if (event.target.id === 'modal-backdrop') ui.close();
    });

    window.addEventListener('storage', event => {
      const adminData = [
        'AcadMeetActivities',
        'AcadMeetAnnouncements',
        'AcadMeetSchedules',
        'AcadMeetUsers',
        'AcadMeetMessages'
      ];

      if (adminData.includes(event.key)) ui.render();
    });

    ui.render();
  });
})();
