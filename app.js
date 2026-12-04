const domesticRoutes = [
  { number: "AA101", destination: "Basra", destinationCode: "BSR", departure: "07:10", durationMinutes: 70, basePrice: 80, seats: 5 },
  { number: "AA102", destination: "Nineveh (Mosul)", destinationCode: "NIN", departure: "07:45", durationMinutes: 75, basePrice: 100, seats: 5 },
  { number: "AA103", destination: "Erbil", destinationCode: "EBL", departure: "08:20", durationMinutes: 75, basePrice: 95, seats: 4 },
  { number: "AA104", destination: "Sulaymaniyah", destinationCode: "ISU", departure: "08:55", durationMinutes: 75, basePrice: 100, seats: 5 },
  { number: "AA105", destination: "Duhok", destinationCode: "DUH", departure: "09:30", durationMinutes: 90, basePrice: 115, seats: 4 },
  { number: "AA106", destination: "Kirkuk", destinationCode: "KIK", departure: "10:05", durationMinutes: 55, basePrice: 80, seats: 5 },
  { number: "AA107", destination: "Diyala (Baqubah)", destinationCode: "DIY", departure: "10:40", durationMinutes: 40, basePrice: 65, seats: 4 },
  { number: "AA108", destination: "Anbar (Ramadi)", destinationCode: "ANB", departure: "11:15", durationMinutes: 50, basePrice: 75, seats: 5 },
  { number: "AA109", destination: "Babil (Hillah)", destinationCode: "BAB", departure: "11:50", durationMinutes: 40, basePrice: 65, seats: 4 },
  { number: "AA110", destination: "Karbala", destinationCode: "KRB", departure: "12:25", durationMinutes: 45, basePrice: 70, seats: 5 },
  { number: "AA111", destination: "Najaf", destinationCode: "NJF", departure: "13:00", durationMinutes: 55, basePrice: 75, seats: 5 },
  { number: "AA112", destination: "Wasit (Kut)", destinationCode: "WAS", departure: "13:35", durationMinutes: 45, basePrice: 65, seats: 4 },
  { number: "AA113", destination: "Al-Qadisiyyah (Diwaniyah)", destinationCode: "QAD", departure: "14:10", durationMinutes: 55, basePrice: 80, seats: 4 },
  { number: "AA114", destination: "Maysan (Amarah)", destinationCode: "MAY", departure: "14:45", durationMinutes: 65, basePrice: 85, seats: 5 },
  { number: "AA115", destination: "Dhi Qar (Nasiriyah)", destinationCode: "DQR", departure: "15:20", durationMinutes: 70, basePrice: 90, seats: 5 },
  { number: "AA116", destination: "Al-Muthanna (Samawah)", destinationCode: "MTH", departure: "15:55", durationMinutes: 75, basePrice: 95, seats: 4 },
  { number: "AA117", destination: "Saladin (Tikrit)", destinationCode: "SAL", departure: "16:30", durationMinutes: 55, basePrice: 75, seats: 5 },
  { number: "AA118", destination: "Halabja", destinationCode: "HLB", departure: "17:05", durationMinutes: 85, basePrice: 110, seats: 4 }
];

const internationalRoutes = [
  { number: "CA201", destination: "Istanbul", destinationCode: "IST", departure: "08:10", durationMinutes: 165, basePrice: 220, seats: 5 },
  { number: "CA202", destination: "Dubai", destinationCode: "DXB", departure: "10:35", durationMinutes: 150, basePrice: 180, seats: 5 },
  { number: "CA203", destination: "Doha", destinationCode: "DOH", departure: "13:20", durationMinutes: 135, basePrice: 160, seats: 4 },
  { number: "CA204", destination: "Amman", destinationCode: "AMM", departure: "16:05", durationMinutes: 140, basePrice: 190, seats: 4 },
  { number: "CA205", destination: "Cairo", destinationCode: "CAI", departure: "19:15", durationMinutes: 165, basePrice: 250, seats: 5 }
];

function buildFlights(routes, kind) {
  return routes.map((route) => ({
  ...route,
  origin: "Baghdad",
  originCode: "BGW",
  arrival: addMinutesToTime(route.departure, route.durationMinutes),
  duration: formatDuration(route.durationMinutes),
    kind
  }));
}

const flights = [
  ...buildFlights(domesticRoutes, "Domestic"),
  ...buildFlights(internationalRoutes, "International")
];

const storageKey = "altitude-air-bookings";
const iqdPerUsd = 1310;
const flightList = document.querySelector("#flight-list");
const flightCount = document.querySelector("#flight-count");
const emptyState = document.querySelector("#empty-state");
const destinationFilter = document.querySelector("#destination-filter");
const destinationPicker = document.querySelector("#destination-picker");
const destinationTrigger = document.querySelector("#destination-trigger");
const destinationValue = document.querySelector("#destination-value");
const destinationMenu = document.querySelector("#destination-menu");
const returnDateField = document.querySelector("#return-date-field");
const returnDateInput = document.querySelector("#return-date");
const returnDateHint = document.querySelector("#return-date-hint");
const tripTypeInputs = document.querySelectorAll("input[name='tripType']");
const seatMap = document.querySelector("#seat-map");
const selectedFlightSummary = document.querySelector("#selected-flight-summary");
const totalPrice = document.querySelector("#total-price");
const seatHint = document.querySelector("#seat-hint");
const cardDetails = document.querySelector("#card-details");
const confirmation = document.querySelector("#confirmation");
const bookingCount = document.querySelector("#booking-count");
const bookingsDialog = document.querySelector("#bookings-dialog");
const bookingsList = document.querySelector("#bookings-list");
const cancelDialog = document.querySelector("#cancel-dialog");
const cancelBackButton = document.querySelector("#cancel-back");
const cancelConfirmButton = document.querySelector("#cancel-confirm");
const form = document.querySelector("#reservation-form");
const cardNumberInput = document.querySelector("#demo-card-number");
const cardExpiryInput = document.querySelector("#demo-card-expiry");
const cardCvcInput = document.querySelector("#demo-card-cvc");

let selectedFlight = flights[0];
let selectedSeat = "";
let bookings = readBookings();
let confirmationTimer;
let pendingCancellationTicket = "";

function setupDestinationPicker() {
  if (!destinationPicker || !destinationTrigger || !destinationMenu) return;

  [...destinationFilter.children].forEach((group) => {
    if (group.tagName === "OPTGROUP") {
      const heading = document.createElement("div");
      heading.className = "destination-group-label";
      heading.textContent = group.label;
      destinationMenu.append(heading);
      [...group.children].forEach((option) => addDestinationOption(option));
    } else {
      addDestinationOption(group);
    }
  });

  function addDestinationOption(option) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "destination-option";
    item.dataset.value = option.value;
    item.setAttribute("role", "option");
    item.textContent = option.textContent;
    item.addEventListener("click", () => {
      destinationFilter.value = option.value;
      destinationFilter.dispatchEvent(new Event("change", { bubbles: true }));
      closeDestinationPicker();
    });
    destinationMenu.append(item);
  }

  destinationTrigger.addEventListener("click", () => {
    const isOpen = destinationPicker.classList.toggle("is-open");
    destinationTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!destinationPicker.contains(event.target)) closeDestinationPicker();
  });

  destinationFilter.addEventListener("change", () => {
    destinationValue.textContent = destinationFilter.selectedOptions[0].textContent;
    destinationMenu.querySelectorAll(".destination-option").forEach((item) => {
      const isSelected = item.dataset.value === destinationFilter.value;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
    });
  });

  function closeDestinationPicker() {
    destinationPicker.classList.remove("is-open");
    destinationTrigger.setAttribute("aria-expanded", "false");
  }

  destinationFilter.dispatchEvent(new Event("change"));
}

setupDestinationPicker();

function readBookings() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.map((booking) => booking.currency === "IQD" ? booking : {
      ...booking,
      price: Math.round(Number(booking.price) * iqdPerUsd),
      currency: "IQD"
    });
  } catch {
    return [];
  }
}

function currentTripType() {
  return document.querySelector("input[name='tripType']:checked").value;
}

function priceFor(flight, tripType = currentTripType()) {
  const oneWayFare = Math.round(flight.basePrice * 1.1 * iqdPerUsd);
  return tripType === "round-trip" ? oneWayFare * 2 : oneWayFare;
}

function addMinutesToTime(time, minutesToAdd) {
  const [hours, minutes] = time.split(":").map(Number);
  const totalMinutes = (hours * 60 + minutes + minutesToAdd) % (24 * 60);
  return `${String(Math.floor(totalMinutes / 60)).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}`;
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (!hours) return `${remainingMinutes} min`;
  return remainingMinutes ? `${hours} hr ${remainingMinutes} min` : `${hours} hr`;
}

function formatPrice(amount) {
  return `${Math.round(amount).toLocaleString("en-US")} د.ع`;
}

function showConfirmation(message, isError = false) {
  confirmation.classList.remove("booking-success");
  confirmation.removeAttribute("tabindex");
  confirmation.removeAttribute("aria-label");
  confirmation.textContent = message;
  confirmation.classList.toggle("is-error", isError);
  confirmation.hidden = false;
  window.clearTimeout(confirmationTimer);
  confirmationTimer = window.setTimeout(() => {
    confirmation.hidden = true;
  }, 6500);
}

function showBookingConfirmation(booking) {
  confirmation.classList.remove("is-error");
  confirmation.classList.add("booking-success");
  confirmation.setAttribute("tabindex", "0");
  confirmation.setAttribute("aria-label", "Open My bookings");
  confirmation.innerHTML = `
    <div class="confirmation-heading"><i class="bx bx-check-circle" aria-hidden="true"></i><strong>تم تأكيد الحجز</strong></div>
    <p>رحلتك من ${escapeHtml(booking.origin)} إلى ${escapeHtml(booking.destination)} جاهزة.</p>
    <div class="confirmation-ticket">
      <span><small>Booking code</small><b>${escapeHtml(booking.ticketNumber)}</b></span>
      <span><small>Flight</small><b>${escapeHtml(booking.flightNumber)}</b></span>
      <span><small>Seat</small><b>${escapeHtml(booking.seat)}</b></span>
      <button class="confirmation-bookings-link" type="button">View My bookings <i class="bx bx-right-arrow-alt" aria-hidden="true"></i></button>
    </div>
    <small class="confirmation-note">تم الحجز للتجربة فقط، ولم يتم خصم أي مبلغ.</small>`;
  confirmation.hidden = false;
  window.clearTimeout(confirmationTimer);
  confirmationTimer = window.setTimeout(() => {
    confirmation.hidden = true;
  }, 8500);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function isSeatBooked(flightNumber, seatNumber) {
  return bookings.some((booking) => booking.flightNumber === flightNumber && booking.seat === seatNumber);
}

function renderFlights() {
  const destination = destinationFilter.value;
  const visibleFlights = flights.filter((flight) => destination === "all" || flight.destination === destination);
  flightCount.textContent = String(visibleFlights.length);
  emptyState.hidden = visibleFlights.length > 0;
  flightList.innerHTML = visibleFlights.map((flight) => `
    <article class="flight-row${selectedFlight.number === flight.number ? " selected" : ""}">
      <div class="flight-code">${flight.number}<small>${flight.kind}</small></div>
      <div class="flight-time"><strong>${flight.departure}</strong><span>${flight.origin}</span></div>
      <div class="flight-route"><i></i>${flight.duration}<i></i></div>
      <div class="flight-time"><strong>${flight.arrival}</strong><span>${flight.destination}</span></div>
      <div class="flight-price"><strong>${formatPrice(priceFor(flight))}</strong><span>${currentTripType() === "round-trip" ? "round trip" : "one way"}</span></div>
      <button class="choose-flight" type="button" data-flight="${flight.number}" aria-label="Choose flight ${flight.number}">
        ${selectedFlight.number === flight.number ? 'Selected <i class="bx bx-check" aria-hidden="true"></i>' : 'Choose <i class="bx bx-right-arrow-alt" aria-hidden="true"></i>'}
      </button>
    </article>`).join("");
}

function renderSelectedFlight() {
  const returnDateText = currentTripType() === "round-trip"
    ? ` · Return ${returnDateInput.value || "select a date"}`
    : " · One way";
  selectedFlightSummary.innerHTML = `
    <div class="selected-route"><span>${selectedFlight.originCode}</span><i>→</i><span>${selectedFlight.destinationCode}</span></div>
    <strong class="selected-fare">${formatPrice(priceFor(selectedFlight))}</strong>
    <div class="selected-meta">${selectedFlight.number} · ${selectedFlight.departure} – ${selectedFlight.arrival} · ${selectedFlight.destination}${returnDateText}</div>`;
  totalPrice.textContent = formatPrice(priceFor(selectedFlight));
}

function renderSeats() {
  const seats = Array.from({ length: selectedFlight.seats }, (_, index) => `S${index + 1}`);
  seatMap.innerHTML = seats.map((seat) => {
    const booked = isSeatBooked(selectedFlight.number, seat);
    return `<button class="seat${selectedSeat === seat ? " selected" : ""}" type="button"
      data-seat="${seat}" aria-pressed="${selectedSeat === seat}" ${booked ? "disabled aria-label=\"Seat " + seat + " is booked\"" : "aria-label=\"Select seat " + seat + "\""}>${seat}</button>`;
  }).join("");
  if (selectedSeat && isSeatBooked(selectedFlight.number, selectedSeat)) {
    selectedSeat = "";
  }
  seatHint.classList.remove("is-error");
  seatHint.removeAttribute("role");
  seatHint.textContent = selectedSeat ? `Seat ${selectedSeat} selected.` : "Select an available seat to continue.";
}

function renderBookings() {
  bookingCount.textContent = String(bookings.length);
  if (bookings.length === 0) {
    bookingsList.innerHTML = '<p class="dialog-empty">No reservations yet. Your confirmed trips will appear here.</p>';
    return;
  }

  bookingsList.innerHTML = bookings.slice().reverse().map((booking) => `
    <article class="booking-record">
      <div class="booking-record-topline">
        <span class="booking-status"><i class="bx bx-check" aria-hidden="true"></i> Confirmed</span>
        <span class="booking-ticket">${escapeHtml(booking.ticketNumber)}</span>
      </div>
      <strong class="booking-route">${escapeHtml(booking.origin)} <i class="bx bx-right-arrow-alt" aria-hidden="true"></i> ${escapeHtml(booking.destination)}</strong>
      <div class="booking-details">
        <span><i class="bx bx-user" aria-hidden="true"></i>${escapeHtml(booking.passenger)}</span>
        <span><i class="bx bx-chair" aria-hidden="true"></i>Seat ${escapeHtml(booking.seat)}</span>
        <span><i class="bx bx-plane" aria-hidden="true"></i>${escapeHtml(booking.flightNumber)}</span>
        <span><i class="bx bx-wallet" aria-hidden="true"></i>${escapeHtml(booking.payment)} · ${formatPrice(Number(booking.price))}</span>
      </div>
      <div class="booking-date"><i class="bx bx-calendar" aria-hidden="true"></i>${booking.tripType === "round-trip" ? "Round trip" : "One way"} · Depart ${escapeHtml(booking.departureDate || "")}${booking.returnDate ? ` · Return ${escapeHtml(booking.returnDate)}` : ""}</div>
      <button class="cancel-booking" type="button" data-ticket="${escapeHtml(booking.ticketNumber)}"><i class="bx bx-trash" aria-hidden="true"></i> Cancel booking</button>
    </article>`).join("");
}

function syncPaymentFields() {
  const isCardPayment = form.querySelector("input[name='paymentMethod']:checked").value === "Visa";
  cardDetails.hidden = !isCardPayment;
  cardDetails.querySelectorAll("input").forEach((input) => {
    input.required = isCardPayment;
    input.disabled = !isCardPayment;
    input.setAttribute("aria-required", String(isCardPayment));
    if (!isCardPayment) input.setCustomValidity("");
  });
}

function passesLuhn(digits) {
  let sum = 0;
  let doubleDigit = false;
  for (let index = digits.length - 1; index >= 0; index--) {
    let digit = Number(digits[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

function isSupportedCardNumber(digits) {
  return digits.startsWith("4") && [13, 16, 19].includes(digits.length) && passesLuhn(digits);
}

function formatCardNumber() {
  const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 19);
  cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  const valid = digits.length === 0 || isSupportedCardNumber(digits);
  cardNumberInput.setCustomValidity(valid
    ? ""
    : "Enter a valid Visa number. For this demo, use 4242 4242 4242 4242.");
  cardNumberInput.classList.toggle("is-invalid", !valid);
}

function formatCardExpiry() {
  const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
  cardExpiryInput.value = digits.length > 2
    ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
    : digits;

  const month = Number(digits.slice(0, 2));
  const year = 2000 + Number(digits.slice(2));
  const now = new Date();
  const valid = digits.length === 0 || (digits.length === 4
    && month >= 1 && month <= 12
    && (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1)));
  cardExpiryInput.setCustomValidity(valid ? "" : "Enter a future expiry date in MM / YY format.");
  cardExpiryInput.classList.toggle("is-invalid", !valid);
}

function formatCardCvc() {
  const digits = cardCvcInput.value.replace(/\D/g, "").slice(0, 3);
  cardCvcInput.value = digits;
  const valid = digits.length === 0 || digits.length === 3;
  cardCvcInput.setCustomValidity(valid ? "" : "Enter the 3-digit security code.");
  cardCvcInput.classList.toggle("is-invalid", !valid);
}

cardNumberInput.addEventListener("input", formatCardNumber);
cardExpiryInput.addEventListener("input", formatCardExpiry);
cardCvcInput.addEventListener("input", formatCardCvc);

function showSeatReminder() {
  seatHint.textContent = "Choose an available seat number (S1-S5) before confirming.";
  seatHint.classList.add("is-error");
  seatHint.setAttribute("role", "alert");
  seatMap.scrollIntoView({ behavior: "smooth", block: "center" });
}

form.querySelector(".confirm-button").addEventListener("click", (event) => {
  if (!selectedSeat || isSeatBooked(selectedFlight.number, selectedSeat)) {
    event.preventDefault();
    showSeatReminder();
  }
});

function selectFlight(flightNumber) {
  selectedFlight = flights.find((flight) => flight.number === flightNumber) || flights[0];
  selectedSeat = "";
  window.clearTimeout(confirmationTimer);
  confirmation.hidden = true;
  renderFlights();
  renderSelectedFlight();
  renderSeats();
  if (window.matchMedia("(max-width: 760px)").matches) {
    document.querySelector("#booking-heading").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

destinationFilter.addEventListener("change", renderFlights);
document.querySelector("#search-flights").addEventListener("click", () => {
  renderFlights();
  document.querySelector("#flights-heading").scrollIntoView({ behavior: "smooth", block: "center" });
});

flightList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-flight]");
  if (button) selectFlight(button.dataset.flight);
});

seatMap.addEventListener("click", (event) => {
  const button = event.target.closest("[data-seat]");
  if (!button || button.disabled) return;
  selectedSeat = selectedSeat === button.dataset.seat ? "" : button.dataset.seat;
  renderSeats();
});

document.querySelectorAll("input[name='paymentMethod']").forEach((input) => {
  input.addEventListener("change", () => {
    document.querySelectorAll(".payment-option").forEach((option) => option.classList.remove("selected"));
    input.closest(".payment-option").classList.add("selected");
    syncPaymentFields();
  });
});
syncPaymentFields();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedSeat || isSeatBooked(selectedFlight.number, selectedSeat)) {
    showSeatReminder();
    return;
  }

  const formData = new FormData(form);
  const passenger = String(formData.get("passengerName")).trim();
  const passengerId = String(formData.get("passengerId")).trim();
  const paymentMethod = String(formData.get("paymentMethod"));
  const tripType = currentTripType();
  if (!passenger || !passengerId) return;
  if (tripType === "round-trip" && (!returnDateInput.value || returnDateInput.value < dateInput.value)) {
    returnDateHint.textContent = "Choose a return date on or after the departure date.";
    returnDateHint.hidden = false;
    returnDateInput.focus();
    return;
  }
  returnDateHint.hidden = true;

  const booking = {
    ticketNumber: `ALT-${String(Date.now()).slice(-6)}`,
    passenger,
    passengerId,
    flightNumber: selectedFlight.number,
    origin: selectedFlight.origin,
    destination: selectedFlight.destination,
    seat: selectedSeat,
    price: priceFor(selectedFlight, tripType),
    currency: "IQD",
    payment: paymentMethod,
    tripType,
    departureDate: dateInput.value,
    returnDate: tripType === "round-trip" ? returnDateInput.value : ""
  };

  bookings.push(booking);
  try {
    localStorage.setItem(storageKey, JSON.stringify(bookings));
  } catch {
    bookings = bookings.filter((item) => item.ticketNumber !== booking.ticketNumber);
    showConfirmation("تعذر حفظ الحجز بهذا المتصفح. تأكد من إعدادات التخزين وحاول مرة ثانية.", true);
    return;
  }

  showBookingConfirmation(booking);
  selectedSeat = "";
  renderFlights();
  renderSeats();
  renderBookings();
  form.reset();
  document.querySelectorAll(".payment-option").forEach((option, index) => option.classList.toggle("selected", index === 0));
  syncPaymentFields();
});

document.querySelector("#open-bookings").addEventListener("click", () => {
  renderBookings();
  bookingsDialog.showModal();
});

function openBookingsFromConfirmation() {
  if (!confirmation.classList.contains("booking-success")) return;
  confirmation.hidden = true;
  renderBookings();
  if (!bookingsDialog.open) bookingsDialog.showModal();
}

confirmation.addEventListener("click", openBookingsFromConfirmation);
confirmation.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openBookingsFromConfirmation();
  }
});

bookingsList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticket]");
  if (!button) return;

  pendingCancellationTicket = button.dataset.ticket;
  cancelDialog.showModal();
});

cancelConfirmButton.addEventListener("click", () => {
  if (!pendingCancellationTicket) return;
  const remainingBookings = bookings.filter((booking) => booking.ticketNumber !== pendingCancellationTicket);
  try {
    localStorage.setItem(storageKey, JSON.stringify(remainingBookings));
  } catch {
    return;
  }

  bookings = remainingBookings;
  pendingCancellationTicket = "";
  cancelDialog.close();
  renderBookings();
  renderFlights();
  renderSeats();
});
cancelBackButton.addEventListener("click", () => {
  pendingCancellationTicket = "";
  cancelDialog.close();
});
cancelDialog.addEventListener("click", (event) => {
  if (event.target === cancelDialog) cancelBackButton.click();
});
document.querySelector("#close-bookings").addEventListener("click", () => bookingsDialog.close());
bookingsDialog.addEventListener("click", (event) => {
  if (event.target === bookingsDialog) bookingsDialog.close();
});

const dateInput = document.querySelector("#travel-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;
dateInput.value = localToday;
returnDateInput.min = localToday;

function syncTripType() {
  const isRoundTrip = currentTripType() === "round-trip";
  returnDateField.hidden = !isRoundTrip;
  returnDateInput.disabled = !isRoundTrip;
  returnDateInput.required = isRoundTrip;
  returnDateHint.hidden = true;
  document.querySelectorAll(".trip-option").forEach((option) => {
    option.classList.toggle("active", option.querySelector("input").checked);
  });
  renderFlights();
  renderSelectedFlight();
}

tripTypeInputs.forEach((input) => input.addEventListener("change", syncTripType));
dateInput.addEventListener("change", () => {
  returnDateInput.min = dateInput.value;
  if (returnDateInput.value && returnDateInput.value < dateInput.value) {
    returnDateInput.value = "";
  }
  renderSelectedFlight();
});
returnDateInput.addEventListener("change", () => {
  returnDateHint.hidden = true;
  renderSelectedFlight();
});

renderFlights();
renderSelectedFlight();
renderSeats();
renderBookings();
