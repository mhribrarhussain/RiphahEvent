let eventsData = [
    {
        eventPart: "Welcome Speech",
        responsible: "Ahmed Khan",
        participants: "All Students",
        timeSlot: "9:00 AM - 9:30 AM",
        location: "Main Auditorium",
        resources: "Microphone, Podium, Projector",
        status: "not-started"
    },
    {
        eventPart: "E-Games",
        responsible: "Sara Ali",
        participants: "50 Students",
        timeSlot: "10:00 AM - 12:00 PM",
        location: "Computer Lab A",
        resources: "PCs, Gaming Peripherals, Headsets",
        status: "not-started"
    },
    {
        eventPart: "GK Competition",
        responsible: "Usman Tariq",
        participants: "30 Students",
        timeSlot: "12:30 PM - 2:00 PM",
        location: "Seminar Hall",
        resources: "Buzzers, Scoreboard, Question Cards",
        status: "ongoing"
    },
    {
        eventPart: "Talent Hunt",
        responsible: "Fatima Zahra",
        participants: "25 Students",
        timeSlot: "2:30 PM - 4:30 PM",
        location: "Main Auditorium",
        resources: "Sound System, Stage Lights, Backdrop",
        status: "not-started"
    },
    {
        eventPart: "Physical Games",
        responsible: "Hassan Raza",
        participants: "60 Students",
        timeSlot: "5:00 PM - 7:00 PM",
        location: "Sports Ground",
        resources: "Sports Equipment, First Aid Kit, Trophies",
        status: "completed"
    }
];

const statusOrder = ["not-started", "ongoing", "completed"];
const statusLabels = {
    "not-started": "Not Started",
    "ongoing": "Ongoing",
    "completed": "Completed"
};

function getStatusClass(status) {
    const classMap = {
        "not-started": "status-not-started",
        "ongoing": "status-ongoing",
        "completed": "status-completed"
    };
    return classMap[status] || "status-not-started";
}

function renderTable(data, useOriginalIndex = false) {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="no-results">No events found. Click "+ Add Event" to create one.</td>
            </tr>
        `;
        return;
    }

    data.forEach((event, index) => {
        const eventIndex = useOriginalIndex ? event.originalIndex : index;
        const row = document.createElement("tr");
        row.onclick = function(e) {
            if (!e.target.classList.contains('status-cell')) {
                openEditModal(eventIndex);
            }
        };
        row.innerHTML = `
            <td>${event.eventPart}</td>
            <td>${event.responsible}</td>
            <td>${event.participants}</td>
            <td>${event.timeSlot}</td>
            <td>${event.location}</td>
            <td>${event.resources}</td>
            <td>
                <span 
                    class="status-cell ${getStatusClass(event.status)}" 
                    data-index="${eventIndex}"
                    onclick="handleStatusClick(event, ${eventIndex})"
                >
                    ${statusLabels[event.status]}
                </span>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function renderCards(data, useOriginalIndex = false) {
    const cardsContainer = document.getElementById("cardsContainer");
    cardsContainer.innerHTML = "";

    if (data.length === 0) {
        cardsContainer.innerHTML = `
            <div class="event-card">
                <div class="card-body">
                    <p class="no-results">No events found. Tap "+ Add Event" to create one.</p>
                </div>
            </div>
        `;
        return;
    }

    data.forEach((event, index) => {
        const eventIndex = useOriginalIndex ? event.originalIndex : index;
        const card = document.createElement("div");
        card.className = "event-card";
        card.onclick = function(e) {
            if (!e.target.classList.contains('status-cell') && !e.target.classList.contains('card-status')) {
                openEditModal(eventIndex);
            }
        };
        card.innerHTML = `
            <div class="card-header">
                <span class="card-title">${event.eventPart}</span>
                <span 
                    class="card-status status-cell ${getStatusClass(event.status)}" 
                    data-index="${eventIndex}"
                    onclick="handleStatusClick(event, ${eventIndex})"
                >
                    ${statusLabels[event.status]}
                </span>
            </div>
            <div class="card-body">
                <div class="card-row">
                    <span class="card-label">Responsible:</span>
                    <span class="card-value">${event.responsible}</span>
                </div>
                <div class="card-row">
                    <span class="card-label">Participants:</span>
                    <span class="card-value">${event.participants}</span>
                </div>
                <div class="card-row">
                    <span class="card-label">Time:</span>
                    <span class="card-value">${event.timeSlot}</span>
                </div>
                <div class="card-row">
                    <span class="card-label">Location:</span>
                    <span class="card-value">${event.location}</span>
                </div>
                <div class="card-row">
                    <span class="card-label">Resources:</span>
                    <span class="card-value">${event.resources}</span>
                </div>
            </div>
        `;
        cardsContainer.appendChild(card);
    });
}

function renderAll(data, useOriginalIndex = false) {
    renderTable(data, useOriginalIndex);
    renderCards(data, useOriginalIndex);
}

function handleStatusClick(e, index) {
    e.stopPropagation();
    cycleStatus(index);
}

function cycleStatus(index) {
    const currentStatus = eventsData[index].status;
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    eventsData[index].status = statusOrder[nextIndex];
    
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    filterAndRender(searchTerm);
}

function filterAndRender(searchTerm) {
    if (!searchTerm) {
        renderAll(eventsData, false);
        return;
    }

    const filteredData = eventsData.map((event, index) => ({
        ...event,
        originalIndex: index
    })).filter(event => {
        const eventPart = event.eventPart.toLowerCase();
        const responsible = event.responsible.toLowerCase();
        return eventPart.includes(searchTerm) || responsible.includes(searchTerm);
    });

    renderAll(filteredData, true);
}

function openAddModal() {
    document.getElementById("modalTitle").textContent = "Add New Event";
    document.getElementById("editIndex").value = "-1";
    document.getElementById("eventPart").value = "";
    document.getElementById("responsible").value = "";
    document.getElementById("participants").value = "";
    document.getElementById("timeSlot").value = "";
    document.getElementById("location").value = "";
    document.getElementById("resources").value = "";
    document.getElementById("status").value = "not-started";
    document.getElementById("deleteRow").style.display = "none";
    document.getElementById("modalOverlay").classList.add("active");
}

function openEditModal(index) {
    const event = eventsData[index];
    document.getElementById("modalTitle").textContent = "Edit Event";
    document.getElementById("editIndex").value = index;
    document.getElementById("eventPart").value = event.eventPart;
    document.getElementById("responsible").value = event.responsible;
    document.getElementById("participants").value = event.participants;
    document.getElementById("timeSlot").value = event.timeSlot;
    document.getElementById("location").value = event.location;
    document.getElementById("resources").value = event.resources;
    document.getElementById("status").value = event.status;
    document.getElementById("deleteRow").style.display = "block";
    document.getElementById("modalOverlay").classList.add("active");
}

function closeModal() {
    document.getElementById("modalOverlay").classList.remove("active");
}

function saveEvent() {
    const index = parseInt(document.getElementById("editIndex").value);
    const eventData = {
        eventPart: document.getElementById("eventPart").value.trim(),
        responsible: document.getElementById("responsible").value.trim(),
        participants: document.getElementById("participants").value.trim(),
        timeSlot: document.getElementById("timeSlot").value.trim(),
        location: document.getElementById("location").value.trim(),
        resources: document.getElementById("resources").value.trim(),
        status: document.getElementById("status").value
    };

    if (!eventData.eventPart) {
        alert("Please enter an Event Part name.");
        return;
    }

    if (index === -1) {
        eventsData.push(eventData);
    } else {
        eventsData[index] = eventData;
    }

    closeModal();
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    filterAndRender(searchTerm);
}

function deleteEvent() {
    const index = parseInt(document.getElementById("editIndex").value);
    if (index >= 0 && confirm("Are you sure you want to delete this event?")) {
        eventsData.splice(index, 1);
        closeModal();
        const searchTerm = document.getElementById("searchInput").value.toLowerCase();
        filterAndRender(searchTerm);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("searchInput").addEventListener("input", function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterAndRender(searchTerm);
    });

    document.getElementById("modalOverlay").addEventListener("click", function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    renderAll(eventsData, false);
});
