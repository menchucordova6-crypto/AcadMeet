const AcadMeetStudent = {
  start() {
    const user = AcadMeet.user();
    if (!user || user.role !== 'user') {
      location.href = '../login.html';
      return null;
    }

    document.getElementById('student-name').textContent = user.name;
    document.getElementById('student-section').textContent = user.section || 'Unassigned';
    document.getElementById('student-logout').addEventListener('click', this.logout);
    window.addEventListener('storage', event => {
      const studentData = [
        'AcadMeetActivities',
        'AcadMeetAnnouncements',
        'AcadMeetSchedules'
      ];

      if (studentData.includes(event.key)) location.reload();
    });
    return user;
  },

  logout() {
    localStorage.removeItem('AcadMeetCurrentUser');
    location.href = '../login.html';
  }
};
