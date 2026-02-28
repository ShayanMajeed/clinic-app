// Dummy Data (Simulation)
let doctors = [
  { name: "Dr A", status: "Active" },
  { name: "Dr B", status: "Inactive" },
  { name: "Dr C", status: "Active" }
];

let appointments = [
  { fee: 2000 },
  { fee: 3000 },
  { fee: 2500 },
  { fee: 2000 }
];

// Analytics Logic
document.getElementById("totalDoctors").innerText = doctors.length;

let activeCount = doctors.filter(d => d.status === "Active").length;
document.getElementById("activeDoctors").innerText = activeCount;

document.getElementById("totalAppointments").innerText = appointments.length;

let revenue = appointments.reduce((sum, a) => sum + a.fee, 0);
document.getElementById("totalRevenue").innerText = "Rs " + revenue;