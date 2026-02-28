
let doctor= [];

function addDoctor() {
  let name = document.getElementById("name").value;
  let specialization = document.getElementById("specialization").value;
  let fee = document.getElementById("fee").value;
  let schedule = document.getElementById("schedule").value;

  let doctor = {
    name,
    specialization,
    fee,
    schedule,
    status: "Active"
  };

  doctors.push(doctor);
  displayDoctors();
}

function toggleStatus(index) {
  doctors[index].status =
    doctors[index].status === "Active" ? "Inactive" : "Active";
  displayDoctors();
}

function deleteDoctor(index) {
  doctors.splice(index, 1);
  displayDoctors();
}

function displayDoctors() {
  let list = document.getElementById("doctorList");
  list.innerHTML = "";

  doctors.forEach((doc, index) => {
    list.innerHTML += `
      <tr class="${doc.status === 'Inactive' ? 'inactive' : ''}">
        <td>${doc.name}</td>
        <td>${doc.specialization}</td>
        <td>${doc.fee}</td>
        <td>${doc.schedule}</td>
        <td>${doc.status}</td>
        <td>
          <button onclick="toggleStatus(${index})">Activate / Deactivate</button>
          <button onclick="deleteDoctor(${index})">Remove</button>
        </td>
      </tr>
    `;
  });
}