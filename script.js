const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxQgrd4SLeZvFffCcFwMP_dzWkDn3VjxrZa-8coP6D_VvJQgwjvp87DPUzFdI3tf_7Q/exec";

let myChart; // ស្តុកទុកក្រាហ្វិក

async function fetchData() {
    try {
        const response = await fetch(WEB_APP_URL);
        const data = await response.json();
        
        updateDashboard(data);
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

function updateDashboard(data) {
    // ១. បង្ហាញ Summary Stats
    const summaryContainer = document.getElementById('summaryStats');
    const totalStaff = data.summary.length;
    
    // សន្មតទិន្នន័យសាកល្បង (អ្នកអាចកែតាម logic ពិត)
    summaryContainer.innerHTML = `
        ${createStatCard("បុគ្គលិកសរុប", totalStaff, "border-blue-500", "text-blue-600")}
        ${createStatCard("វត្តមានថ្ងៃនេះ", "15", "border-green-500", "text-green-600")}
        ${createStatCard("ច្បាប់", "2", "border-yellow-500", "text-yellow-600")}
        ${createStatCard("អវត្តមាន", "1", "border-red-500", "text-red-600")}
    `;

    // ២. បង្ហាញតារាង Attendance
    const tbody = document.getElementById('attendanceTable');
    tbody.innerHTML = '';
    
    data.attendance.forEach(row => {
        tbody.innerHTML += `
            <tr class="hover:bg-slate-50 transition">
                <td class="p-4 font-bold text-slate-700">${row.name}</td>
                <td class="p-4 text-sm text-slate-500">${row.position}</td>
                <td class="p-4 text-sm font-mono">${row.clockIn} - ${row.clockOut}</td>
                <td class="p-4">
                    <span class="status-badge ${row.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
                        ${row.status === 'Present' ? 'មកធ្វើការ' : 'អវត្តមាន'}
                    </span>
                </td>
            </tr>
        `;
    });

    // ៣. បង្កើតក្រាហ្វិក
    initChart(15, 2, 1);
}

function createStatCard(title, value, border, text) {
    return `
        <div class="bg-white p-6 rounded-2xl shadow-sm border-l-8 ${border}">
            <p class="text-sm font-bold text-slate-500 mb-1 uppercase tracking-wider">${title}</p>
            <p class="text-3xl font-black ${text}">${value}</p>
        </div>
    `;
}

function initChart(present, leave, absent) {
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    if (myChart) myChart.destroy();
    
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['វត្តមាន', 'ច្បាប់', 'អវត្តមាន'],
            datasets: [{
                data: [present, leave, absent],
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            cutout: '70%',
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

// ចាប់ផ្តើមទាញទិន្នន័យនៅពេលបើក Page
fetchData();