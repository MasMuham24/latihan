let currentDate = new Date();

function renderCalendar() {
    const monthYear = document.getElementById("monthYear");
    const calendar = document.getElementById("calendar");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.innerText = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(currentDate);

    calendar.innerHTML = ""; // Kosongkan kalender sebelum menggambar ulang

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    // Tambah padding kosong sebelum tanggal 1
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement("div");
        calendar.appendChild(emptyCell);
    }

    // Tambah tanggal ke dalam kalender
    for (let day = 1; day <= lastDate; day++) {
        const dayCell = document.createElement("div");
        dayCell.classList.add("calendar-day");
        dayCell.innerText = day;

        // Tandai hari ini
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayCell.classList.add("today");
        }

        calendar.appendChild(dayCell);
    }
}

// Navigasi bulan
document.getElementById("prevMonth").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Render kalender saat halaman dimuat
renderCalendar();
