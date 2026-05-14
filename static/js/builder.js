// AuraCV Builder Logic

// State
let experienceItems = [
    {
        id: 'exp1',
        title: 'Software Engineer',
        company: 'Google',
        date: '2021 - Present',
        description: 'Developed and maintained core services for Google Cloud. Improved API response time by 30% through caching and query optimization. Mentored junior developers.'
    }
];

let educationItems = [
    {
        id: 'edu1',
        degree: 'B.S. Computer Science',
        school: 'University of California, Berkeley',
        date: '2017 - 2021',
        description: 'GPA: 3.8. Relevant Coursework: Data Structures, Algorithms, Machine Learning.'
    }
];

let linkItems = [
    { id: 'link1', label: 'LinkedIn', url: 'linkedin.com/in/johndoe' },
    { id: 'link2', label: 'GitHub', url: 'github.com/johndoe' }
];

let projectItems = [
    {
        id: 'proj1',
        title: 'E-commerce Platform',
        link: 'github.com/johndoe/ecommerce',
        date: 'Jan 2022 - Mar 2022',
        description: 'Built a full-stack e-commerce platform using React and Node.js. Integrated Stripe for payments.'
    }
];

let customSections = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderLinks();
    renderExperienceForms();
    renderEducationForms();
    renderProjectForms();
    renderCustomSections();
    updatePreview();
});

// Accordion Toggle
function toggleSection(element) {
    const card = element.parentElement;
    card.classList.toggle('active');
}

// Generate ID
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Links Logic
function renderLinks() {
    const container = document.getElementById('links-list');
    if(!container) return;
    container.innerHTML = '';
    
    linkItems.forEach(item => {
        const html = `
            <div class="item-card" style="padding: 0.75rem;">
                <div class="item-actions">
                    <button type="button" class="icon-btn danger" onclick="removeLink('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-right: 2rem;">
                    <input type="text" class="builder-form-control" placeholder="Label (e.g. GitHub)" value="${item.label}" oninput="updateLink('${item.id}', 'label', this.value)" style="width: 40%; padding: 0.4rem;">
                    <input type="text" class="builder-form-control" placeholder="URL" value="${item.url}" oninput="updateLink('${item.id}', 'url', this.value)" style="flex: 1; padding: 0.4rem;">
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function addLink() {
    linkItems.push({ id: generateId(), label: '', url: '' });
    renderLinks();
    updatePreview();
}

function updateLink(id, field, value) {
    const item = linkItems.find(i => i.id === id);
    if(item) {
        item[field] = value;
        updatePreview();
    }
}

function removeLink(id) {
    linkItems = linkItems.filter(i => i.id !== id);
    renderLinks();
    updatePreview();
}

// Experience Logic
function renderExperienceForms() {
    const container = document.getElementById('exp-list');
    if(!container) return;
    container.innerHTML = '';
    
    experienceItems.forEach(item => {
        const html = `
            <div class="item-card" id="card-${item.id}">
                <div class="item-actions">
                    <button type="button" class="icon-btn danger" onclick="removeExperience('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="builder-form-row">
                    <div class="builder-form-group">
                        <label>Job Title</label>
                        <input type="text" class="builder-form-control" value="${item.title}" oninput="updateExp('${item.id}', 'title', this.value)">
                    </div>
                    <div class="builder-form-group">
                        <label>Company</label>
                        <input type="text" class="builder-form-control" value="${item.company}" oninput="updateExp('${item.id}', 'company', this.value)">
                    </div>
                </div>
                <div class="builder-form-group">
                    <label>Dates (e.g. Jan 2021 - Present)</label>
                    <input type="text" class="builder-form-control" value="${item.date}" oninput="updateExp('${item.id}', 'date', this.value)">
                </div>
                <div class="builder-form-group">
                    <label>Description</label>
                    <textarea class="builder-form-control" oninput="updateExp('${item.id}', 'description', this.value)">${item.description}</textarea>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function addExperience() {
    experienceItems.push({ id: generateId(), title: '', company: '', date: '', description: '' });
    renderExperienceForms();
    updatePreview();
}

function updateExp(id, field, value) {
    const item = experienceItems.find(i => i.id === id);
    if(item) {
        item[field] = value;
        updatePreview();
    }
}

function removeExperience(id) {
    experienceItems = experienceItems.filter(i => i.id !== id);
    renderExperienceForms();
    updatePreview();
}

// Education Logic
function renderEducationForms() {
    const container = document.getElementById('edu-list');
    if(!container) return;
    container.innerHTML = '';
    
    educationItems.forEach(item => {
        const html = `
            <div class="item-card" id="card-${item.id}">
                <div class="item-actions">
                    <button type="button" class="icon-btn danger" onclick="removeEducation('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="builder-form-row">
                    <div class="builder-form-group">
                        <label>Degree</label>
                        <input type="text" class="builder-form-control" value="${item.degree}" oninput="updateEdu('${item.id}', 'degree', this.value)">
                    </div>
                    <div class="builder-form-group">
                        <label>School</label>
                        <input type="text" class="builder-form-control" value="${item.school}" oninput="updateEdu('${item.id}', 'school', this.value)">
                    </div>
                </div>
                <div class="builder-form-group">
                    <label>Dates</label>
                    <input type="text" class="builder-form-control" value="${item.date}" oninput="updateEdu('${item.id}', 'date', this.value)">
                </div>
                <div class="builder-form-group">
                    <label>Description (Optional)</label>
                    <textarea class="builder-form-control" oninput="updateEdu('${item.id}', 'description', this.value)">${item.description}</textarea>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function addEducation() {
    educationItems.push({ id: generateId(), degree: '', school: '', date: '', description: '' });
    renderEducationForms();
    updatePreview();
}

function updateEdu(id, field, value) {
    const item = educationItems.find(i => i.id === id);
    if(item) {
        item[field] = value;
        updatePreview();
    }
}

function removeEducation(id) {
    educationItems = educationItems.filter(i => i.id !== id);
    renderEducationForms();
    updatePreview();
}

// Projects Logic
function renderProjectForms() {
    const container = document.getElementById('proj-list');
    if(!container) return;
    container.innerHTML = '';
    
    projectItems.forEach(item => {
        const html = `
            <div class="item-card" id="card-${item.id}">
                <div class="item-actions">
                    <button type="button" class="icon-btn danger" onclick="removeProject('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="builder-form-row">
                    <div class="builder-form-group">
                        <label>Project Title</label>
                        <input type="text" class="builder-form-control" value="${item.title}" oninput="updateProj('${item.id}', 'title', this.value)">
                    </div>
                    <div class="builder-form-group">
                        <label>Link / Tech Stack</label>
                        <input type="text" class="builder-form-control" value="${item.link}" oninput="updateProj('${item.id}', 'link', this.value)">
                    </div>
                </div>
                <div class="builder-form-group">
                    <label>Dates (Optional)</label>
                    <input type="text" class="builder-form-control" value="${item.date}" oninput="updateProj('${item.id}', 'date', this.value)">
                </div>
                <div class="builder-form-group">
                    <label>Description</label>
                    <textarea class="builder-form-control" oninput="updateProj('${item.id}', 'description', this.value)">${item.description}</textarea>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function addProject() {
    projectItems.push({ id: generateId(), title: '', link: '', date: '', description: '' });
    renderProjectForms();
    updatePreview();
}

function updateProj(id, field, value) {
    const item = projectItems.find(i => i.id === id);
    if(item) {
        item[field] = value;
        updatePreview();
    }
}

function removeProject(id) {
    projectItems = projectItems.filter(i => i.id !== id);
    renderProjectForms();
    updatePreview();
}

// Custom Sections Logic
function renderCustomSections() {
    const container = document.getElementById('custom-sections-container');
    if(!container) return;
    container.innerHTML = '';

    customSections.forEach(section => {
        let itemsHtml = '';
        section.items.forEach(item => {
            itemsHtml += `
                <div class="item-card" style="margin-bottom: 1rem;">
                    <div class="item-actions">
                        <button type="button" class="icon-btn danger" onclick="removeCustomItem('${section.id}', '${item.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="builder-form-row">
                        <div class="builder-form-group">
                            <label>Title/Header</label>
                            <input type="text" class="builder-form-control" value="${item.title}" oninput="updateCustomItem('${section.id}', '${item.id}', 'title', this.value)">
                        </div>
                        <div class="builder-form-group">
                            <label>Subtitle/Date</label>
                            <input type="text" class="builder-form-control" value="${item.subtitle}" oninput="updateCustomItem('${section.id}', '${item.id}', 'subtitle', this.value)">
                        </div>
                    </div>
                    <div class="builder-form-group">
                        <label>Description</label>
                        <textarea class="builder-form-control" oninput="updateCustomItem('${section.id}', '${item.id}', 'description', this.value)">${item.description}</textarea>
                    </div>
                </div>
            `;
        });

        const html = `
            <div class="section-card">
                <div class="section-header" onclick="toggleSection(this)">
                    <div style="display: flex; align-items: center; gap: 0.5rem; flex: 1;">
                        <i class="fa-solid fa-star"></i>
                        <input type="text" value="${section.title}" oninput="updateCustomSectionTitle('${section.id}', this.value)" onclick="event.stopPropagation()" style="border: none; background: transparent; font-size: 1.1rem; font-family: inherit; font-weight: bold; color: inherit; outline: none; border-bottom: 1px dashed #ccc; width: 50%;">
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <button class="icon-btn danger" onclick="event.stopPropagation(); removeCustomSection('${section.id}')" title="Delete Section"><i class="fa-solid fa-trash"></i></button>
                        <i class="fa-solid fa-chevron-down toggle-icon"></i>
                    </div>
                </div>
                <div class="section-body">
                    <div class="item-list">
                        ${itemsHtml}
                    </div>
                    <button class="add-item-btn" onclick="addCustomItem('${section.id}')">
                        <i class="fa-solid fa-plus"></i> Add Item
                    </button>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function addCustomSection() {
    customSections.push({
        id: generateId(),
        title: 'Custom Section',
        items: []
    });
    renderCustomSections();
    updatePreview();
}

function removeCustomSection(id) {
    if(confirm('Are you sure you want to delete this entire section?')) {
        customSections = customSections.filter(s => s.id !== id);
        renderCustomSections();
        updatePreview();
    }
}

function updateCustomSectionTitle(id, title) {
    const section = customSections.find(s => s.id === id);
    if(section) {
        section.title = title;
        updatePreview();
    }
}

function addCustomItem(sectionId) {
    const section = customSections.find(s => s.id === sectionId);
    if(section) {
        section.items.push({ id: generateId(), title: '', subtitle: '', description: '' });
        renderCustomSections();
        updatePreview();
    }
}

function updateCustomItem(sectionId, itemId, field, value) {
    const section = customSections.find(s => s.id === sectionId);
    if(section) {
        const item = section.items.find(i => i.id === itemId);
        if(item) {
            item[field] = value;
            updatePreview();
        }
    }
}

function removeCustomItem(sectionId, itemId) {
    const section = customSections.find(s => s.id === sectionId);
    if(section) {
        section.items = section.items.filter(i => i.id !== itemId);
        renderCustomSections();
        updatePreview();
    }
}


// Live Preview Updater
function updatePreview() {
    // Get values
    const name = document.getElementById('pd-name')?.value || '';
    const title = document.getElementById('pd-title')?.value || '';
    const email = document.getElementById('pd-email')?.value || '';
    const phone = document.getElementById('pd-phone')?.value || '';
    const location = document.getElementById('pd-location')?.value || '';
    const summary = document.getElementById('pd-summary')?.value || '';
    
    // Process Skills
    const skillsText = document.getElementById('pd-skills')?.value || '';
    const skillsHtml = skillsText.split(',').map(s => s.trim()).filter(s => s).join(' • ');

    // Contact HTML
    const contactArr = [];
    if(email) contactArr.push(`<span><i class="fa-solid fa-envelope"></i> ${email}</span>`);
    if(phone) contactArr.push(`<span><i class="fa-solid fa-phone"></i> ${phone}</span>`);
    if(location) contactArr.push(`<span><i class="fa-solid fa-location-dot"></i> ${location}</span>`);
    
    linkItems.forEach(l => {
        if(l.url) {
            let label = l.label || l.url;
            contactArr.push(`<span><i class="fa-solid fa-link"></i> ${label}</span>`);
        }
    });

    // Build HTML
    let html = `
        <div class="cv-header">
            <div class="cv-name">${name}</div>
            <div style="font-size: 14pt; color: #333; margin-bottom: 0.5rem;">${title}</div>
            <div class="cv-contact">
                ${contactArr.join(' | ')}
            </div>
        </div>
    `;

    if(summary) {
        html += `
            <div class="cv-section">
                <div class="cv-section-title">Summary</div>
                <div style="font-size: 10pt;">${summary}</div>
            </div>
        `;
    }

    if(experienceItems.length > 0) {
        let expHtml = experienceItems.map(item => `
            <div class="cv-item">
                <div class="cv-item-header">
                    <div class="cv-item-title">${item.title}</div>
                    <div class="cv-item-date">${item.date}</div>
                </div>
                <div class="cv-item-subtitle">${item.company}</div>
                <div class="cv-item-desc">${item.description.replace(/\n/g, '<br>')}</div>
            </div>
        `).join('');

        html += `
            <div class="cv-section">
                <div class="cv-section-title">Experience</div>
                ${expHtml}
            </div>
        `;
    }

    if(educationItems.length > 0) {
        let eduHtml = educationItems.map(item => `
            <div class="cv-item">
                <div class="cv-item-header">
                    <div class="cv-item-title">${item.degree}</div>
                    <div class="cv-item-date">${item.date}</div>
                </div>
                <div class="cv-item-subtitle">${item.school}</div>
                ${item.description ? `<div class="cv-item-desc">${item.description.replace(/\n/g, '<br>')}</div>` : ''}
            </div>
        `).join('');

        html += `
            <div class="cv-section">
                <div class="cv-section-title">Education</div>
                ${eduHtml}
            </div>
        `;
    }

    if(projectItems.length > 0) {
        let projHtml = projectItems.map(item => `
            <div class="cv-item">
                <div class="cv-item-header">
                    <div class="cv-item-title">${item.title}</div>
                    <div class="cv-item-date">${item.date}</div>
                </div>
                <div class="cv-item-subtitle">${item.link}</div>
                <div class="cv-item-desc">${item.description.replace(/\n/g, '<br>')}</div>
            </div>
        `).join('');

        html += `
            <div class="cv-section">
                <div class="cv-section-title">Projects</div>
                ${projHtml}
            </div>
        `;
    }

    if(skillsHtml) {
        html += `
            <div class="cv-section">
                <div class="cv-section-title">Skills</div>
                <div style="font-size: 10pt; line-height: 1.6;">${skillsHtml}</div>
            </div>
        `;
    }

    customSections.forEach(section => {
        if(section.items.length > 0) {
            let sectionHtml = section.items.map(item => `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <div class="cv-item-title">${item.title}</div>
                        <div class="cv-item-date">${item.subtitle}</div>
                    </div>
                    <div class="cv-item-desc">${item.description.replace(/\n/g, '<br>')}</div>
                </div>
            `).join('');

            html += `
                <div class="cv-section">
                    <div class="cv-section-title">${section.title}</div>
                    ${sectionHtml}
                </div>
            `;
        }
    });

    const previewContainer = document.getElementById('resume-preview-content');
    if(previewContainer) {
        previewContainer.innerHTML = html;
    }
}

// AI Functions (Mock)
function generateAISummary() {
    const btn = document.querySelector('.btn-ai');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing Profile...';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Improve with AI';
        btn.disabled = false;
        document.getElementById('ai-summary-box').style.display = 'block';
        
        const currentTitle = document.getElementById('pd-title').value || 'Professional';
        const currentSkills = document.getElementById('pd-skills').value || '';
        const skillsArr = currentSkills.split(',').filter(s => s.trim());
        const skillStr = skillsArr.length > 0 ? skillsArr.slice(0,3).join(', ') : 'modern technologies';
        
        const targetText = `Results-driven ${currentTitle} with a strong track record of building robust applications. Skilled in ${skillStr}. Proven ability to collaborate with cross-functional teams to deliver high-quality solutions on time.`;
        
        const textElement = document.getElementById('ai-summary-text');
        textElement.innerHTML = ''; // Clear previous
        
        // Typing Effect
        let i = 0;
        function typeWriter() {
            if (i < targetText.length) {
                textElement.innerHTML += targetText.charAt(i);
                i++;
                setTimeout(typeWriter, 15); // typing speed
            }
        }
        typeWriter();
        
    }, 1500);
}

function applyAISummary() {
    document.getElementById('pd-summary').value = document.getElementById('ai-summary-text').innerText;
    document.getElementById('ai-summary-box').style.display = 'none';
    updatePreview();
}

function discardAISummary() {
    document.getElementById('ai-summary-box').style.display = 'none';
}

// PDF Export using html2pdf
function exportPDF() {
    const element = document.getElementById('resume-paper');
    
    // Add temporary styling to fix layout for PDF export
    element.style.boxShadow = 'none';
    element.style.transform = 'none';
    
    const opt = {
        margin:       0,
        filename:     'resume.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    if(typeof window.showToast === 'function') {
        window.showToast('Generating PDF...', 'info');
    }

    html2pdf().set(opt).from(element).save().then(() => {
        // Restore styles
        element.style.boxShadow = '';
    });
}
