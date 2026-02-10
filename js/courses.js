const Courses = (() => {
    const courses = [
        { id: 1, title: 'Introduction to Web Development', instructor: 'Dr. Smith', status: 'Active', progress: 75, thumbnail: 'https://placehold.co/600x400/indigo/white?text=Web+Dev' },
        { id: 2, title: 'Advanced Data Structures', instructor: 'Prof. Johnson', status: 'Active', progress: 40, thumbnail: 'https://placehold.co/600x400/emerald/white?text=Data+Structures' },
        { id: 3, title: 'Database Systems', instructor: 'Dr. Lee', status: 'Completed', progress: 100, thumbnail: 'https://placehold.co/600x400/amber/white?text=Databases' },
        { id: 4, title: 'Operating Systems', instructor: 'Prof. Williams', status: 'Active', progress: 10, thumbnail: 'https://placehold.co/600x400/red/white?text=OS' },
        { id: 5, title: 'Computer Networks', instructor: 'Dr. Brown', status: 'Active', progress: 60, thumbnail: 'https://placehold.co/600x400/blue/white?text=Networks' },
    ];
    const container = document.getElementById('course-list-container');
    const render = () => {
        if (!container) return;
        container.innerHTML = '';
        courses.forEach(course => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.padding = '0';
            card.style.overflow = 'hidden';
            const statusClass = course.status === 'Active' ? 'badge-active' : 'badge-completed';
            card.innerHTML = `
                <img src="${course.thumbnail}" alt="${course.title}" style="width: 100%; height: 150px; object-fit: cover;">
                <div style="padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                        <h3 style="font-size: 1.125rem; font-weight: 600;">${course.title}</h3>
                        <span class="badge ${statusClass}">${course.status}</span>
                    </div>
                    <p class="text-secondary" style="font-size: 0.875rem; margin-bottom: 1rem;">Instructor: ${course.instructor}</p>
                    <div style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
                            <span>Progress</span>
                            <span>${course.progress}%</span>
                        </div>
                        <div style="height: 6px; background-color: var(--border-color); border-radius: 9999px; overflow: hidden;">
                            <div style="height: 100%; width: ${course.progress}%; background-color: var(--primary-color);"></div>
                        </div>
                    </div>
                    <a href="course-detail.html?id=${course.id}" class="btn btn-secondary btn-sm" style="width: 100%;">View Details</a>
                </div>
            `;
            container.appendChild(card);
        });
    };
    return { render };
})();
document.addEventListener('DOMContentLoaded', Courses.render);
