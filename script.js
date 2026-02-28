// A simple list of students; in a real app this might be fetched from a server
const students = [
    "Alice Johnson",
    "Bob Smith",
    "Charlie Williams",
    "Diana Brown",
    "Ethan Davis"
];

const tableBody = document.querySelector('#student-table tbody');
const dateInput = document.getElementById('attendance-date');
const presentCountEl = document.getElementById('present-count');
const totalCountEl = document.getElementById('total-count');
const percentageEl = document.getElementById('percentage');

let attendanceData = {}; // in-memory representation of all dates

// load from localStorage on start
function loadStorage() {
    const raw = localStorage.getItem('attendance');
    if (raw) {
        attendanceData = JSON.parse(raw);
    }
}

// save the current attendanceData back to localStorage
function saveStorage() {
    localStorage.setItem('attendance', JSON.stringify(attendanceData));
}

// generate table rows for the student list
function renderTable(dateKey) {
    tableBody.innerHTML = '';
    const record = attendanceData[dateKey] || {};
    students.forEach(name => {
        const tr = document.createElement('tr');
        const tdName = document.createElement('td');
        tdName.textContent = name;
        const tdCheck = document.createElement('td');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = !!record[name];
        checkbox.addEventListener('change', () => {
            record[name] = checkbox.checked;
            attendanceData[dateKey] = record;
            saveStorage();
            updateSummary(record);
        });
        tdCheck.appendChild(checkbox);
        tr.appendChild(tdName);
        tr.appendChild(tdCheck);
        tableBody.appendChild(tr);
    });
    updateSummary(record);
}

function updateSummary(record) {
    const total = students.length;
    const present = students.filter(name => record[name]).length;
    const perc = total === 0 ? 0 : Math.round((present / total) * 100);
    presentCountEl.textContent = present;
    totalCountEl.textContent = total;
    percentageEl.textContent = perc;
}

// when the date changes, load the record for that date
dateInput.addEventListener('change', () => {
    const key = dateInput.value;
    if (!key) return;
    if (!attendanceData[key]) {
        attendanceData[key] = {};
    }
    renderTable(key);
});

// initialize
(function init() {
    loadStorage();
    // default date to today
    const today = new Date().toISOString().slice(0, 10);
    dateInput.value = today;
    if (!attendanceData[today]) {
        attendanceData[today] = {};
    }
    renderTable(today);
})();
