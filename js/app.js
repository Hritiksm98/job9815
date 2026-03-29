const data = {
    jobs: [
        { id: 1, title: 'Frontend Developer', company: 'Google', tags: ['Remote', '6-12 LPA'], type: 'Full-time' },
        { id: 2, title: 'Software Engineer II', company: 'Microsoft', tags: ['On-site', '15-20 LPA'], type: 'Full-time' },
        { id: 3, title: 'Backend Developer', company: 'Amazon', tags: ['Hybrid', '10-15 LPA'], type: 'Contract' },
        { id: 4, title: 'Data Scientist', company: 'Meta', tags: ['Remote', '22+ LPA'], type: 'Full-time' },
        { id: 5, title: 'UX Designer', company: 'Apple', tags: ['On-site', '12-18 LPA'], type: 'Full-time' },
        { id: 6, title: 'DevOps Engineer', company: 'Adobe', tags: ['Hybrid', '14-19 LPA'], type: 'Full-time' },
    ],
    dsa: [
        { id: 1, name: 'Two Sum', topic: 'Array', solved: true },
        { id: 2, name: 'Reverse Linked List', topic: 'Linked List', solved: false },
        { id: 3, name: 'Valid Parentheses', topic: 'Stack', solved: true },
        { id: 4, name: 'Binary Tree Level Order Traversal', topic: 'Tree', solved: false },
        { id: 5, name: 'Merge Intervals', topic: 'Array', solved: false },
        { id: 6, name: 'Group Anagrams', topic: 'Hash Table', solved: false },
    ],
    companies: [
        { id: 1, name: 'Google', pattern: '5-6 rounds (Coding, System Design, G&L)', eligibility: '60% throughout academics', syllabus: 'DSA, OS, CN' },
        { id: 2, name: 'Microsoft', pattern: '4 rounds (Hiring Manager, Technical)', eligibility: 'No active backlogs', syllabus: 'Problem Solving, Algorithms' },
        { id: 3, name: 'Amazon', pattern: 'OA + 3 Virtual Rounds', eligibility: 'Degree in CS/IT', syllabus: 'Coding, Leadership Principles' },
    ],
    notes: {
        'aptitude': {
            title: 'Aptitude Preparation Guide',
            content: `
                <p>Aptitude is checking your logical reasoning and mathematical speed. Here are some key topics:</p>
                <ul>
                    <li>Quantitative Aptitude: Profit & Loss, Percentage, Time & Work, Speed Distance Time.</li>
                    <li>Logical Reasoning: Seating Arrangement, Syllogism, Blood Relations, Coding-Decoding.</li>
                    <li>Verbal Ability: Sentence Completion, Para Jumbles, Reading Comprehension.</li>
                </ul>
                <p><b>Practice Tip:</b> Always use elimination methods to solve MCQs faster.</p>
            `
        },
        'technical': {
            title: 'Technical Round Preparation',
            content: `
                <p>Technical rounds focus on core Computer Science fundamentals.</p>
                <ul>
                    <li>Operating Systems: Processes, Threads, Paging, Virtual Memory.</li>
                    <li>Database Management: SQL Joins, Normalization, ACID properties.</li>
                    <li>Computer Networks: TCP/IP, DNS, OSI Model layers.</li>
                    <li>OOPS Concepts: Abstraction, Polymorphism, Inheritance, Encapsulation.</li>
                </ul>
            `
        },
        'hr': {
            title: 'HR Round & behavioral Questions',
            content: `
                <p>HR interviewers look for your personality and culture fit.</p>
                <ul>
                    <li>Tell me about yourself? (Keep it professional and concise)</li>
                    <li>Why do you want to join this company?</li>
                    <li>Where do you see yourself in 5 years?</li>
                    <li>How do you handle conflict in a team?</li>
                </ul>
                <p><b>Pro-tip:</b> Use the STAR (Situation, Task, Action, Result) method for answering behavioral questions.</p>
            `
        }
    }
};

function switchSection(sectionId) {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    sections.forEach(s => {
        s.classList.remove('active', 'animate-fade-in');
        if (s.id === sectionId) {
            s.classList.add('active', 'animate-fade-in');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === sectionId) {
            item.classList.add('active');
        }
    });

    // Handle home link which doesn't have a data-section normally on clicking 'logo'
    if(sectionId === 'home') {
        const homeNav = document.querySelector('[data-section="home"]');
        if(homeNav) homeNav.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(noteKey) {
    const note = data.notes[noteKey];
    if (!note) return;
    
    document.getElementById('modal-body').innerHTML = `
        <h3>${note.title}</h3>
        <div>${note.content}</div>
    `;
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function renderJobs() {
    const jobListings = document.getElementById('job-listings');
    if (!jobListings) return;
    
    jobListings.innerHTML = data.jobs.map(job => `
        <div class="glass-card job-card">
            <span class="job-tag">${job.tags[0]}</span>
            <h3 class="job-title">${job.title}</h3>
            <p class="job-company">${job.company} | ${job.tags[1]}</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.8rem; color: var(--text-secondary);">${job.type}</span>
                <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8rem;" onclick="alert('Applied successfully to ${job.company}')">Apply</button>
            </div>
        </div>
    `).join('');
}

function renderDSA() {
    const dsaProblems = document.getElementById('dsa-problems');
    if (!dsaProblems) return;

    dsaProblems.innerHTML = data.dsa.map(p => `
        <div class="table-row">
            <div><input type="checkbox" ${p.solved ? 'checked' : ''} style="cursor: pointer; width: 18px; height: 18px;"></div>
            <div style="font-weight: 500;">${p.name}</div>
            <div><span class="job-tag" style="margin: 0; padding: 0.15rem 0.6rem;">${p.topic}</span></div>
            <div><button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.7rem;" onclick="window.open('https://leetcode.com/problemset/all/', '_blank')">Solve Practice</button></div>
        </div>
    `).join('');
}

function renderCompanies() {
    const companyCards = document.getElementById('company-cards');
    if (!companyCards) return;

    companyCards.innerHTML = data.companies.map(c => `
        <div class="glass-card">
            <h3 style="margin-bottom: 1rem;">${c.name}</h3>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><b style="color: var(--accent-color);">Pattern:</b> ${c.pattern}</p>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><b style="color: var(--accent-color);">Eligibility:</b> ${c.eligibility}</p>
            <p style="font-size: 0.9rem; margin-bottom: 1.5rem;"><b style="color: var(--accent-color);">Syllabus:</b> ${c.syllabus}</p>
            <button class="btn btn-primary" style="width: 100%; border-radius: 0.5rem;" onclick="openModal('technical')">View Full Guide</button>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    // Nav Click Handling
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('data-section');
            if(section) {
                switchSection(section);
                // Also update URL hash to stay on page refresh maybe
                window.location.hash = section;
            }
        });
    });

    // Check for hash on load
    if (window.location.hash) {
        const section = window.location.hash.substring(1);
        if (section) switchSection(section);
    }

    // Modal Close on backdrop click
    const modal = document.getElementById('modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Connect Preparation buttons
    const prepHub = document.getElementById('preparation');
    if(prepHub) {
        const buttons = prepHub.querySelectorAll('.btn-secondary');
        if(buttons[0]) buttons[0].onclick = () => openModal('aptitude');
        if(buttons[1]) buttons[1].onclick = () => openModal('technical');
        if(buttons[2]) buttons[2].onclick = () => openModal('hr');
    }

    // Content Rendering
    renderJobs();
    renderDSA();
    renderCompanies();
});
