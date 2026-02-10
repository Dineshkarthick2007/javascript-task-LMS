const Assignments = (() => {
    const STORAGE_KEY = 'lms_assignments';
    const defaultAssignments = [
        { id: 1, title: 'Frontend UI Task', course: 'Web Development', dueDate: '2026-03-10', submitted: false },
        { id: 2, title: 'SQL Queries', course: 'Database Systems', dueDate: '2026-02-05', submitted: false },
        { id: 3, title: 'React Components', course: 'Web Development', dueDate: '2026-02-15', submitted: true },
        { id: 4, title: 'Algorithm Analysis', course: 'Data Structures', dueDate: '2026-03-01', submitted: false }
    ];
    let assignments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultAssignments;
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    }
    const listContainer = document.getElementById('assignments-list');
    const getStatus = (assignment) => {
        if (assignment.submitted) return 'Submitted';
        const today = new Date();
        const due = new Date(assignment.dueDate);
        today.setHours(0, 0, 0, 0);
        due.setHours(0, 0, 0, 0);
        return due < today ? 'Late' : 'Pending';
    };
    const getStatusClass = (status) => {
        switch (status) {
            case 'Submitted': return 'badge-submitted';
            case 'Late': return 'badge-late';
            default: return 'badge-pending';
        }
    };
    const saveToStorage = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    };
    const render = () => {
        if (!listContainer) return;
        listContainer.innerHTML = '';
        assignments.forEach(assignment => {
            const status = getStatus(assignment);
            const statusClass = getStatusClass(status);
            const isSubmitDisabled = status === 'Submitted';
            const item = document.createElement('div');
            item.className = 'list-item';
            const buttonText = status === 'Submitted' ? 'Submitted' : 'Submit';
            item.innerHTML = `
                <div style="flex: 1;">
                    <h4 style="margin-bottom: 0.25rem;">${assignment.title}</h4>
                    <p class="text-secondary" style="font-size: 0.875rem;">${assignment.course} • Due: ${assignment.dueDate}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span class="badge ${statusClass}" id="status-${assignment.id}">${status}</span>
                    <button class="btn btn-primary btn-sm submit-btn" 
                            data-id="${assignment.id}" 
                            ${isSubmitDisabled ? 'disabled' : ''}>
                        ${buttonText}
                    </button>
                </div>
            `;
            listContainer.appendChild(item);
        });
        attachListeners();
    };
    const attachListeners = () => {
        const buttons = document.querySelectorAll('.submit-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                submitAssignment(id);
            });
        });
    };
    const submitAssignment = (id) => {
        const assignment = assignments.find(a => a.id === id);
        if (assignment && !assignment.submitted) {
            assignment.submitted = true;
            saveToStorage();
            if (typeof AlertSystem !== 'undefined') {
                AlertSystem.show(`Assignment "${assignment.title}" submitted successfully!`, 'success');
            } else {
                alert(`Assignment "${assignment.title}" submitted successfully!`);
            }
            render();
        }
    };
    return { render };
})();
document.addEventListener('DOMContentLoaded', Assignments.render);
