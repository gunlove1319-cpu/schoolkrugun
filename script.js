// Premium Timetable Interactivity
document.addEventListener('DOMContentLoaded', () => {
    highlightCurrentDay();
    setupCardInteractivity();
});

function highlightCurrentDay() {
    // getDay() returns 0 for Sunday, 1 for Monday, etc.
    const now = new Date();
    const day = now.getDay(); 

    // Our timetable uses 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri
    // Highlight the header cell for the current day
    if (day >= 1 && day <= 5) {
        const headerCells = document.querySelectorAll('.header-cell');
        headerCells.forEach(cell => {
            if (cell.getAttribute('data-day') == day) {
                cell.style.color = 'var(--secondary)';
                cell.style.borderBottom = '2px solid var(--secondary)';
                cell.style.background = 'rgba(236, 72, 153, 0.1)';
                cell.style.borderRadius = '8px 8px 0 0';
            }
        });

        // Highlight cards for the current day
        const cards = document.querySelectorAll(`.class-card[data-day="${day}"]`);
        cards.forEach(card => {
            card.style.borderColor = 'var(--primary-light)';
            card.style.background = 'rgba(99, 102, 241, 0.1)';
        });
    }
}

function setupCardInteractivity() {
    const cards = document.querySelectorAll('.class-card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const className = card.querySelector('.class-name').textContent;
            const classInfo = card.querySelector('.class-info').textContent;
            const room = card.querySelector('.class-room').textContent;

            // Simple "Premium" Alert/Modal simulation
            showToast(`กำลังเข้าสู่บทเรียน: ${className}\n${classInfo}\n${room}`);
        });
    });
}

function showToast(message) {
    // Check if toast already exists
    let toast = document.getElementById('timetable-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'timetable-toast';
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: 'var(--bg-card)',
            backdropFilter: 'blur(10px)',
            border: '1px solid var(--primary-light)',
            color: 'var(--text-main)',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            zIndex: '1000',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            opacity: '0',
            transform: 'translateY(20px)',
            whiteSpace: 'pre-line'
        });
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 3000);
}
