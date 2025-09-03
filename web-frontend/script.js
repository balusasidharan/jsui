const API_BASE_URL = 'http://localhost:4141';

const elements = {
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    peopleGrid: document.getElementById('people-grid')
};

function showLoading() {
    elements.loading.classList.remove('hidden');
    elements.error.classList.add('hidden');
}

function hideLoading() {
    elements.loading.classList.add('hidden');
}

function showError(message) {
    elements.error.textContent = message;
    elements.error.classList.remove('hidden');
    hideLoading();
}

function createPersonCard(person) {
    const card = document.createElement('div');
    card.className = 'person-card';
    
    card.innerHTML = `
        <div class="person-name">${escapeHtml(person.name)}</div>
        <div class="person-details">
            <div class="detail-row">
                <span class="detail-label">Age:</span>
                <span class="age-badge">${person.age}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Address:</span>
                <span class="detail-value address-text">${escapeHtml(person.address)}</span>
            </div>
        </div>
    `;
    
    return card;
}

function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function renderPeople(people) {
    elements.peopleGrid.innerHTML = '';
    
    if (!people || people.length === 0) {
        elements.peopleGrid.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No people found.</p>';
        return;
    }
    
    people.forEach(person => {
        const card = createPersonCard(person);
        elements.peopleGrid.appendChild(card);
    });
}

async function fetchPeople() {
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/people`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const people = await response.json();
        
        if (people.error) {
            throw new Error(people.error);
        }
        
        hideLoading();
        renderPeople(people);
        
    } catch (error) {
        console.error('Error fetching people:', error);
        showError(`Failed to load people data: ${error.message}`);
    }
}

async function checkAPIHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/health`);
        if (response.ok) {
            return true;
        }
    } catch (error) {
        return false;
    }
    return false;
}

async function initializeApp() {
    const isAPIHealthy = await checkAPIHealth();
    
    if (!isAPIHealthy) {
        showError('Unable to connect to the API. Please make sure the Python API server is running on http://localhost:4141');
        return;
    }
    
    await fetchPeople();
}

document.addEventListener('DOMContentLoaded', initializeApp);