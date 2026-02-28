// Sample Data (In MERN, this comes from your Express/MongoDB backend)
const doctors = [
    { name: "Dr. Sarah Smith", spec: "Cardiology", status: "Active" },
    { name: "Dr. James Wilson", spec: "Pediatrics", status: "On Leave" },
    { name: "Dr. Elena Rodriguez", spec: "AI Diagnosis Specialist", status: "Active" }
];

// Display current date
document.getElementById('current-date').innerText = new Date().toDateString();

// Navigation Function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    document.getElementById(sectionId).style.display = 'block';
    
    // Update Header
    document.getElementById('section-title').innerText = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
    
    if(sectionId === 'doctors') renderDoctors();
}

// Render Table Rows
function renderDoctors() {
    const tableBody = document.getElementById('doctor-table-body');
    tableBody.innerHTML = doctors.map(doc => `
        <tr>
            <td><strong>${doc.name}</strong></td>
            <td>${doc.spec}</td>
            <td><span class="badge">${doc.status}</span></td>
            <td><button class="edit-btn">Edit</button></td>
        </tr>
    `).join('');
}

// Initialize
showSection('dashboard');