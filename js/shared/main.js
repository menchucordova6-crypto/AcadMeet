const AcadMeet = {
  get(key, fallback = []) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  user() {
    return this.get('AcadMeetCurrentUser', null);
  },

  escapeHTML(value = '') {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  },

  seed() {
    if (!localStorage.getItem('AcadMeetEvents')) {
      this.set('AcadMeetEvents', [
        {
          id: 'ev1',
          title: 'Student Research & Innovation Forum',
          date: '2027-02-18',
          time: '09:00',
          location: 'University Research Hall',
          organizer: 'AcadMeet Academic Affairs',
          description: 'A campus forum for students to present research, exchange ideas, and explore emerging technologies.',
          category: 'Research',
          section: 'BSIT 3-A',
          subject: 'Research Methods',
          status: 'Published',
          theme: 'blue'
        },
        {
          id: 'ev2',
          title: 'Sustainability & Society Seminar',
          date: '2027-03-12',
          time: '10:00',
          location: 'Faculty Learning Center',
          organizer: 'Green Leaders Network',
          description: 'Explore current research and campus initiatives shaping a more sustainable community.',
          category: 'Seminar',
          section: 'BSBA 2-B',
          subject: 'Environmental Science',
          status: 'Published',
          theme: 'purple'
        },
        {
          id: 'ev3',
          title: 'Creative Practice Workshop',
          date: '2027-04-06',
          time: '08:30',
          location: 'Campus Arts Studio',
          organizer: 'Creative Collective',
          description: 'A hands-on workshop where students share creative methods and develop practical skills.',
          category: 'Workshop',
          section: 'BFA 1-A',
          subject: 'Creative Design',
          status: 'Published',
          theme: 'teal'
        }
      ]);
    }

    this.addMissingEventDetails();
    this.addDemoUsers();
    this.addDefaultData();
    this.updateDemoStudentSection();
    this.addDemoActivity();
  },

  addMissingEventDetails() {
    const events = this.get('AcadMeetEvents', []);
    let changed = false;

    events.forEach(event => {
      if (!event.section) {
        event.section = 'Open to all sections';
        changed = true;
      }
      if (!event.subject) {
        const subjects = {
          Research: 'Research Methods',
          Seminar: 'Interdisciplinary Studies',
          Workshop: 'Practical Skills'
        };
        event.subject = subjects[event.category] || 'General Studies';
        changed = true;
      }
    });

    if (changed) this.set('AcadMeetEvents', events);
  },

  addDemoUsers() {
    if (localStorage.getItem('AcadMeetUsers')) return;

    this.set('AcadMeetUsers', [
      {
        id: 'u-admin',
        name: 'AcadMeet Administrator',
        email: 'admin@AcadMeet.local',
        phone: '',
        password: 'Admin123!',
        role: 'admin'
      },
      {
        id: 'u-demo',
        name: 'Demo Participant',
        email: 'user@AcadMeet.local',
        phone: '09123456789',
        password: 'User123!',
        role: 'user'
      }
    ]);
  },

  addDefaultData() {
    if (!localStorage.getItem('AcadMeetRegistrations')) {
      this.set('AcadMeetRegistrations', []);
    }

    if (!localStorage.getItem('AcadMeetSchedules')) {
      this.set('AcadMeetSchedules', [
        { id: 'sch-demo-1', section: 'BSIT 1-A', subject: 'Introduction to Computing', day: 'Monday', start: '08:00', end: '10:00', room: 'Room 204' },
        { id: 'sch-demo-2', section: 'BSIT 1-A', subject: 'Web Development', day: 'Tuesday', start: '10:30', end: '12:00', room: 'Computer Lab 1' },
        { id: 'sch-demo-3', section: 'BSIT 1-A', subject: 'Purposive Communication', day: 'Wednesday', start: '13:00', end: '14:30', room: 'Room 108' }
      ]);
    }

    if (!localStorage.getItem('AcadMeetAnnouncements')) {
      this.set('AcadMeetAnnouncements', [{
        id: 'ann-demo',
        title: 'Welcome to AcadMeet',
        section: 'All sections',
        message: 'Check your section schedule and keep an eye on this page for class updates.',
        date: new Date().toLocaleDateString()
      }]);
    }

    if (!localStorage.getItem('AcadMeetActivities')) {
      this.set('AcadMeetActivities', [{
        text: 'AcadMeet demo data initialized',
        date: new Date().toLocaleString()
      }]);
    }
  },

  updateDemoStudentSection() {
    const users = this.get('AcadMeetUsers', []);
    const demoStudent = users.find(user => user.id === 'u-demo');

    if (demoStudent && !demoStudent.section) {
      demoStudent.section = 'BSIT 1-A';
      this.set('AcadMeetUsers', users);
    }
  },

  addDemoActivity() {
    const activities = this.get('AcadMeetActivities', []);
    if (activities.some(activity => activity.id)) return;

    this.set('AcadMeetActivities', [
      ...activities,
      {
        id: 'act-demo',
        title: 'HTML Profile Page',
        subject: 'Web Development',
        section: 'BSIT 1-A',
        dueDate: '2026-12-05',
        points: 20,
        description: 'Create a simple profile page using semantic HTML and CSS.',
        status: 'Published',
        createdAt: new Date().toISOString(),
        submissions: []
      }
    ]);
  },

  header() {
    const container = document.getElementById('site-header');
    if (!container) return;

    const user = this.user();
    const actions = user
      ? `<a class="btn btn-outline" href="${user.role === 'admin' ? 'admin/dashboard.html' : 'student/schedule.html'}">Dashboard</a>
         <button class="btn btn-primary" id="nav-logout">Logout</button>`
      : '<a class="btn btn-outline" href="login.html">Log in</a><a class="btn btn-primary" href="register.html">Get started</a>';

    container.innerHTML = `
      <header class="site-header">
        <div class="nav-inner">
          <a class="brand" href="index.html"><span class="brand-mark">A</span>AcadMeet</a>
          <div class="nav-actions">${actions}</div>
        </div>
      </header>`;

    document.getElementById('nav-logout')?.addEventListener('click', () => {
      localStorage.removeItem('AcadMeetCurrentUser');
      location.href = 'index.html';
    });
  },

  footer() {
    const container = document.getElementById('site-footer');
    if (!container) return;

    container.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <a class="brand" href="index.html" style="color:white">
            <span class="brand-mark">A</span>AcadMeet
          </a>
          <p>© 2026 AcadMeet. A shared calendar for learning, research, and campus life.</p>
        </div>
      </footer>`;
  }
};

AcadMeet.seed();
AcadMeet.header();
AcadMeet.footer();

document.querySelectorAll('[data-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.toggle);
    if (!input) return;

    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show' : 'Hide';
  });
});
