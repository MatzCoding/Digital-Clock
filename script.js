const hrs = document.getElementById("hrs");
const min = document.getElementById("min");
const sec = document.getElementById("sec");
const monthYear = document.querySelector(".month-year");
const currentDayLabel = document.getElementById("currentDayLabel");
const daysGrid = document.querySelector(".days-grid");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const today = new Date();
let calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);

// Update the time every second
function updateClock() {
    const currentTime = new Date();
    const h = currentTime.getHours();
    const m = currentTime.getMinutes();
    const s = currentTime.getSeconds();

    hrs.textContent = (h < 10 ? "0" : "") + h;
    min.textContent = (m < 10 ? "0" : "") + m;
    sec.textContent = (s < 10 ? "0" : "") + s;
}

function formatDateLabel(date) {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date);
}
// Calendar building function
function buildCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    monthYear.textContent = new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
    }).format(date);

    currentDayLabel.textContent = `Today is ${formatDateLabel(today)}`;
    daysGrid.innerHTML = "";

    for (let i = 0; i < firstDay; i += 1) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "day empty";
        daysGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= totalDays; day += 1) {
        const dateItem = new Date(year, month, day);
        const cell = document.createElement("div");
        cell.className = "day";
        if (dateItem.getDay() === 0 || dateItem.getDay() === 6) {
            cell.classList.add("weekend");
        }
        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        cell.innerHTML = `<span>${day}</span>`;
        daysGrid.appendChild(cell);
    }
}

//Change month function
function changeMonth(offset) {
    calendarDate.setMonth(calendarDate.getMonth() + offset);
    buildCalendar(calendarDate);
}

prevBtn.addEventListener("click", () => changeMonth(-1));
nextBtn.addEventListener("click", () => changeMonth(1));

updateClock();
setInterval(updateClock, 1000);
buildCalendar(calendarDate);
