const todayAppointments = [
    { id: 1, name: "Alice Johnson", age: 28, gender: "F", time: "09:00 AM" },
    { id: 2, name: "Mark Peterson", age: 45, gender: "M", time: "09:30 AM" }
];

function loadDoctorView() {
    const queue = document.getElementById('queue-list');
    queue.innerHTML = todayAppointments.map(app => `
        <div class="patient-card" onclick="selectPatient(${app.id})">
            <strong>${app.name}</strong>
            <p>${app.time}</p>
        </div>
    `).join('');
}

function selectPatient(id) {
    const p = todayAppointments.find(x => x.id === id);
    document.getElementById('current-p-name').innerText = p.name;
    document.getElementById('current-p-meta').innerText = `Age: ${p.age} | Gender: ${p.gender}`;
}

// SIMULATED AI ASSISTANCE
async function getAIDiagnosis() {
    const symptoms = document.getElementById('symptoms-input').value;
    if (!symptoms) return alert("Please enter symptoms first.");

    const btn = document.querySelector('.ai-btn');
    btn.innerText = "Analyzing...";
    
    // In MERN, replace this with: axios.post('/api/ai/diagnose', { symptoms })
    setTimeout(() => {
        const suggestion = "Potential Diagnosis: Upper Respiratory Infection. Recommended: Rest, Hydration, and Ibuprofen.";
        alert("MedAI Suggestion:\n" + suggestion);
        document.getElementById('diagnosis-input').value = "Respiratory Infection";
        btn.innerHTML = '<i class="fas fa-robot"></i> Ask MedAI';
    }, 1500);
}