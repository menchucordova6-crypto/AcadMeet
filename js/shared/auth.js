document.addEventListener('DOMContentLoaded', () => {
  const users = () => AcadMeet.get('AcadMeetUsers', []);
  const showMessage = (id, text, success = false) => {
    const element = document.getElementById(id);
    if (!element) return;

    element.textContent = text;
    element.className = `message ${success ? 'success' : 'error'}`;
  };

  const loginForm = document.getElementById('login-form');
  loginForm?.addEventListener('submit', event => {
    event.preventDefault();

    const form = new FormData(loginForm);
    const email = String(form.get('email')).trim().toLowerCase();
    const password = String(form.get('password'));
    const user = users().find(account =>
      account.email.toLowerCase() === email && account.password === password
    );

    if (!user) {
      showMessage('login-message', 'Email or password is incorrect. Please try again.');
      return;
    }

    AcadMeet.set('AcadMeetCurrentUser', {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || '',
      section: user.section || ''
    });

    location.href = user.role === 'admin'
      ? 'admin/dashboard.html'
      : 'student/schedule.html';
  });

  const registerForm = document.getElementById('register-form');
  registerForm?.addEventListener('submit', event => {
    event.preventDefault();

    const form = new FormData(registerForm);
    const name = String(form.get('name')).trim();
    const email = String(form.get('email')).trim().toLowerCase();
    const phone = String(form.get('phone')).trim();
    const section = String(form.get('section')).trim();
    const password = String(form.get('password'));
    const confirmation = String(form.get('confirm'));

    if (password !== confirmation) {
      showMessage('register-message', 'Passwords do not match.');
      return;
    }

    const accountList = users();
    const emailExists = accountList.some(account => account.email.toLowerCase() === email);
    if (emailExists) {
      showMessage('register-message', 'An account with this email already exists.');
      return;
    }

    const user = {
      id: `u-${Date.now()}`,
      name,
      email,
      phone,
      section,
      password,
      role: 'user'
    };

    accountList.push(user);
    AcadMeet.set('AcadMeetUsers', accountList);
    AcadMeet.set('AcadMeetCurrentUser', {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      section: user.section,
      role: user.role
    });
    location.href = 'student/schedule.html';
  });
});
