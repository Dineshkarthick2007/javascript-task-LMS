const Dashboard = (() => {
    const ASSIGNMENTS_KEY = 'lms_assignments';
    const defaultAssignments = [
        { id: 1, title: 'Frontend UI Task', course: 'Web Development', dueDate: '2026-03-10', submitted: false },
        { id: 2, title: 'SQL Queries', course: 'Database Systems', dueDate: '2026-02-05', submitted: false },
        { id: 3, title: 'React Components', course: 'Web Development', dueDate: '2026-02-15', submitted: true },
        { id: 4, title: 'Algorithm Analysis', course: 'Data Structures', dueDate: '2026-03-01', submitted: false }
    ];
    const getAssignments = () => {
        const stored = localStorage.getItem(ASSIGNMENTS_KEY);
        return stored ? JSON.parse(stored) : defaultAssignments;
    };
    const assignments = getAssignments();
    const assignmentsDueCount = assignments.filter(a => !a.submitted).length;
    const stats = [
        { title: 'Total Courses', value: 8, icon: 'book' },
        { title: 'Assignments Due', value: assignmentsDueCount, icon: 'clock' },
        { title: 'Attendance', value: '92%', icon: 'check-circle' },
        { title: 'GPA', value: 3.8, icon: 'award' }
    ];
    const recentCourses = [
        { id: 1, title: 'Web Development', status: 'Active' },
        { id: 2, title: 'Data Structures', status: 'Active' },
        { id: 3, title: 'Database Systems', status: 'Completed' }
    ];
    const upcomingAssignments = assignments
        .filter(a => !a.submitted)
        .slice(0, 3)
        .map(a => ({
            id: a.id,
            title: a.title,
            dueDate: a.dueDate,
            status: 'Pending'
        }));
    const statsContainer = document.getElementById('stats-container');
    const recentCoursesList = document.getElementById('recent-courses-list');
    const upcomingAssignmentsList = document.getElementById('upcoming-assignments-list');
    const renderStats = () => {
        if (!statsContainer) return;
        statsContainer.innerHTML = '';
        stats.forEach(stat => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="stat-card-title">${stat.title}</div>
                <div class="stat-card-value">${stat.value}</div>
            `;
            statsContainer.appendChild(card);
        });
    };
    const renderRecentCourses = () => {
        if (!recentCoursesList) return;
        recentCoursesList.innerHTML = '';
        recentCourses.slice(0, 3).forEach(course => {
            const item = document.createElement('div');
            item.className = 'list-item';
            const badgeClass = course.status === 'Active' ? 'badge-active' : 'badge-completed';
            item.innerHTML = `
                <div>
                    <strong>${course.title}</strong>
                </div>
                <span class="badge ${badgeClass}">${course.status}</span>
            `;
            recentCoursesList.appendChild(item);
        });
    };
    const renderAssignments = () => {
        if (!upcomingAssignmentsList) return;
        upcomingAssignmentsList.innerHTML = '';
        if (upcomingAssignments.length === 0) {
            upcomingAssignmentsList.innerHTML = '<div style="padding:1rem;">No upcoming assignments!</div>';
            return;
        }
        upcomingAssignments.forEach(assignment => {
            const item = document.createElement('div');
            item.className = 'list-item';
            const today = new Date();
            const due = new Date(assignment.dueDate);
            today.setHours(0, 0, 0, 0);
            due.setHours(0, 0, 0, 0);
            const isLate = due < today;
            const statusLabel = isLate ? 'Late' : 'Pending';
            const badgeClass = isLate ? 'badge-late' : 'badge-pending';
            item.innerHTML = `
                <div>
                    <strong>${assignment.title}</strong>
                    <div class="text-secondary" style="font-size: 0.8rem;">Due: ${assignment.dueDate}</div>
                </div>
                <span class="badge ${badgeClass}">${statusLabel}</span>
            `;
            upcomingAssignmentsList.appendChild(item);
        });
    };
    const init = () => {
        renderStats();
        renderRecentCourses();
        renderAssignments();
    };
    return { init };
})();
document.addEventListener('DOMContentLoaded', Dashboard.init);
