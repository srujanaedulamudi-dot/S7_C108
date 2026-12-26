
// 1. ROVER DATA
const rovers = [
    {
        id: "R-01",
        zone: "Library",
        status: "Online",
        battery: 92,
        temperature: 32.0,
        sonar: 120,
        speed: 1.2
    },
    {
        id: "R-02",
        zone: "Admin Block",
        status: "Online",
        battery: 78,
        temperature: 35.0,
        sonar: 95,
        speed: 0.9
    },
    {
        id: "R-03",
        zone: "R&D Block",
        status: "Online",
        battery: 85,
        temperature: 38.0,
        sonar: 100,
        speed: 1.5
    },
    {
        id: "R-04",
        zone: "Hostel Gate",
        status: "Online",
        battery: 84,
        temperature: 33.0,
        sonar: 110,
        speed: 1.1
    },
    {
        id: "R-05",
        zone: "Food Court",
        status: "Online",
        battery: 48,
        temperature: 41.0,
        sonar: 75,
        speed: 0.7
    },
    {
        id: "R-06",
        zone: "Sports Arena",
        status: "Online",
        battery: 89,
        temperature: 31.0,
        sonar: 160,
        speed: 1.3
    }
];

// 2. DISPLAY ROVERS
function renderFleet(data = rovers) {

    const body = document.getElementById("fleet-body");

    body.innerHTML = "";

    data.forEach((rover, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td class="status">${rover.status}</td>
            <td class="${rover.battery < 50 ? 'battery-low' : ''}">
                ${rover.battery}%
            </td>
            <td>${rover.temperature.toFixed(1)}°C</td>
            <td>${rover.sonar} cm</td>
            <td>${rover.speed.toFixed(1)} m/s</td>
        `;

        // SELECT ROVER
        row.addEventListener("click", function () {

            document.querySelectorAll("#fleet-body tr")
                .forEach(r => r.classList.remove("selected"));

            row.classList.add("selected");

            console.log("Selected Rover:", rover.id);
        });

        body.appendChild(row);
    });

    updateDashboard();
}

// 3. UPDATE DASHBOARD CARDS
function updateDashboard() {

    const online = rovers.filter(
        rover => rover.status === "Online"
    ).length;

    const totalBattery = rovers.reduce(
        (sum, rover) => sum + rover.battery, 0
    );

    const average = Math.round(
        totalBattery / rovers.length
    );

    document.getElementById("onlineCount").innerText =
        online + "/" + rovers.length;

    document.getElementById("averageBattery").innerText =
        average + "%";
}

// 4. SEARCH ROVERS
function searchRovers() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filteredRovers = rovers.filter(rover => {

        return rover.id.toLowerCase().includes(searchValue) ||
               rover.zone.toLowerCase().includes(searchValue) ||
               rover.status.toLowerCase().includes(searchValue);

    });

    renderFleet(filteredRovers);
}

// 5. LIVE CLOCK
function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("clock").innerText = time;
}

// 6. DISPATCH MISSION
function dispatchMission() {

    const message = document.getElementById("alertMessage");

    const availableRovers = rovers.filter(
        rover => rover.status === "Online"
    );

    if (availableRovers.length === 0) {
        alert("No online rovers available!");
        return;
    }

    alert("Mission dispatch initiated successfully!");

    message.innerText =
        "Mission dispatch initiated. " +
        availableRovers.length + " rovers are available.";
}

// 7. INITIALIZE PROJECT
renderFleet();

updateClock();

setInterval(updateClock, 1000);
