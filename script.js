const referenceMonday = new Date(2026, 2, 23); // 23 marzo 2026, turno manana
const dateInput = document.getElementById("work-date");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

function normalizeDate(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfWeek(date) {
  const normalized = normalizeDate(date);
  const day = normalized.getDay(); // 0 domingo, 1 lunes...
  const offsetToMonday = day === 0 ? -6 : 1 - day;
  normalized.setDate(normalized.getDate() + offsetToMonday);
  return normalized;
}

function getShiftForDate(selectedDate) {
  const selectedWeekMonday = startOfWeek(selectedDate);
  const referenceUtc = Date.UTC(
    referenceMonday.getFullYear(),
    referenceMonday.getMonth(),
    referenceMonday.getDate()
  );
  const selectedUtc = Date.UTC(
    selectedWeekMonday.getFullYear(),
    selectedWeekMonday.getMonth(),
    selectedWeekMonday.getDate()
  );
  const diffDays = Math.round((selectedUtc - referenceUtc) / (24 * 60 * 60 * 1000));
  const diffWeeks = Math.floor(diffDays / 7);

  return Math.abs(diffWeeks) % 2 === 0 ? "manana" : "tarde";
}

function formatDateEs(date) {
  return date.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function checkShift() {
  if (!dateInput.value) {
    result.className = "result";
    result.textContent = "Selecciona una fecha para consultar tu turno.";
    return;
  }

  const selected = new Date(dateInput.value + "T00:00:00");
  const shift = getShiftForDate(selected);

  if (shift === "manana") {
    result.className = "result morning";
    result.textContent = `El ${formatDateEs(selected)} trabajas de MAÑANA.`;
  } else {
    result.className = "result afternoon";
    result.textContent = `El ${formatDateEs(selected)} trabajas de TARDE.`;
  }
}

checkBtn.addEventListener("click", checkShift);
dateInput.addEventListener("change", checkShift);

const today = new Date();
dateInput.value = toDateInputValue(today);
checkShift();
