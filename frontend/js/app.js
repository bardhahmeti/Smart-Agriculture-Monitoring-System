document.addEventListener("DOMContentLoaded", () => {

    // Demonstration data - backend integration comes later.
    const dashboardData = {
        totalSensors: 12,
        totalMeasurements: 1250,
        activeAlerts: 3,

        temperature: 24.5,
        humidity: 65,
        soilMoisture: 42,
        waterLevel: 78,

        alerts: [
            {
                title: "Low Soil Moisture",
                message: "Soil moisture is below the recommended level."
            },
            {
                title: "High Temperature",
                message: "Temperature exceeded the configured threshold."
            },
            {
                title: "Low Water Level",
                message: "Water tank level requires attention."
            }
        ]
    };

    document.getElementById("totalSensors").textContent =
        dashboardData.totalSensors;

    document.getElementById("totalMeasurements").textContent =
        dashboardData.totalMeasurements;

    document.getElementById("activeAlerts").textContent =
        dashboardData.activeAlerts;

    document.getElementById("temperature").textContent =
        dashboardData.temperature + " °C";

    document.getElementById("humidity").textContent =
        dashboardData.humidity + " %";

    document.getElementById("soilMoisture").textContent =
        dashboardData.soilMoisture + " %";

    document.getElementById("waterLevel").textContent =
        dashboardData.waterLevel + " %";

    const alertsContainer = document.getElementById("alertsContainer");

    dashboardData.alerts.forEach(alert => {
        const alertElement = document.createElement("div");
        alertElement.className = "alert-item";

        const title = document.createElement("strong");
        title.textContent = alert.title;

        const message = document.createElement("p");
        message.textContent = alert.message;

        alertElement.appendChild(title);
        alertElement.appendChild(message);

        alertsContainer.appendChild(alertElement);
    });

    // Sidebar navigation: visual selection only.
    // Individual pages will be implemented in upcoming steps.
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Sensor Management - Frontend prototype

    const STORAGE_KEY = "smartAgricultureSensors";

    const sensorTableBody = document.getElementById("sensorTableBody");
    const sensorFormContainer = document.getElementById("sensorFormContainer");
    const sensorForm = document.getElementById("sensorForm");
    const sensorFilter = document.getElementById("sensorFilter");
    const sensorFeedback = document.getElementById("sensorFeedback");

    let sensors;

    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        sensors = Array.isArray(stored) ? stored : [];
    } catch {
        sensors = [];
        sensorFeedback.textContent = "Stored sensor data could not be loaded.";
    }

    function saveSensors() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sensors));
            return true;
        } catch {
            sensorFeedback.textContent = "Unable to save sensors in this browser.";
            return false;
        }
    }

    function renderSensors() {
        sensorTableBody.replaceChildren();

        const filter = sensorFilter.value;
        const filtered = sensors.filter(sensor =>
            filter === "all" || sensor.type === filter
        );

        if (filtered.length === 0) {
            const row = sensorTableBody.insertRow();
            const cell = row.insertCell();
            cell.colSpan = 6;
            cell.textContent = "No sensors found.";
            return;
        }

        filtered.forEach(sensor => {
            const row = sensorTableBody.insertRow();

            [
                sensor.id,
                sensor.name,
                sensor.type,
                sensor.location
            ].forEach(value => {
                const cell = row.insertCell();
                cell.textContent = value;
            });

            const statusCell = row.insertCell();
            const badge = document.createElement("span");
            badge.className = "status-badge " + sensor.status.toLowerCase();
            badge.textContent = sensor.status;
            statusCell.appendChild(badge);

            const actions = row.insertCell();

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editSensor(sensor.id));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteSensor(sensor.id));

            actions.append(editButton, deleteButton);
        });
    }

    function showSensorForm(sensor = null) {
        sensorForm.reset();

        document.getElementById("sensorId").value = sensor?.id || "";
        document.getElementById("sensorName").value = sensor?.name || "";
        document.getElementById("sensorType").value =
            sensor?.type || "Temperature";
        document.getElementById("sensorLocation").value =
            sensor?.location || "";
        document.getElementById("sensorStatus").value =
            sensor?.status || "Active";

        document.getElementById("sensorFormTitle").textContent =
            sensor ? "Edit Sensor" : "Add Sensor";

        sensorFormContainer.hidden = false;
        document.getElementById("sensorName").focus();
    }

    function editSensor(id) {
        const sensor = sensors.find(item => item.id === id);
        if (sensor) showSensorForm(sensor);
    }

    function deleteSensor(id) {
        if (!confirm("Are you sure you want to delete this sensor?")) return;

        const previous = sensors;
        sensors = sensors.filter(sensor => sensor.id !== id);

        if (!saveSensors()) {
            sensors = previous;
            return;
        }

        renderSensors();
        sensorFeedback.textContent = "Sensor deleted successfully.";
    }

    document.getElementById("addSensorBtn").addEventListener("click", () => {
        showSensorForm();
    });

    document.getElementById("cancelSensorBtn").addEventListener("click", () => {
        sensorFormContainer.hidden = true;
    });

    sensorForm.addEventListener("submit", event => {
        event.preventDefault();

        const id = document.getElementById("sensorId").value;
        const name = document.getElementById("sensorName").value.trim();
        const type = document.getElementById("sensorType").value;
        const location = document.getElementById("sensorLocation").value.trim();
        const status = document.getElementById("sensorStatus").value;

        if (!name || !location) {
            sensorFeedback.textContent = "Name and location are required.";
            return;
        }

        const previous = sensors.map(sensor => ({ ...sensor }));

        if (id) {
            const sensor = sensors.find(item => item.id === id);
            if (!sensor) return;

            Object.assign(sensor, { name, type, location, status });
        } else {
            sensors.push({
                id: crypto.randomUUID(),
                name,
                type,
                location,
                status
            });
        }

        if (!saveSensors()) {
            sensors = previous;
            return;
        }

        renderSensors();
        sensorFormContainer.hidden = true;
        sensorFeedback.textContent = "Sensor saved successfully.";
    });

    sensorFilter.addEventListener("change", renderSensors);

    renderSensors();

    // Navigation between application pages

    const dashboardContent = document.getElementById("dashboardContent");
    const sensorsPage = document.getElementById("sensorsPage");
    const comingSoonPage = document.getElementById("comingSoonPage");

    const pageTitle = document.getElementById("pageTitle");
    const pageDescription = document.getElementById("pageDescription");
    const comingSoonTitle = document.getElementById("comingSoonTitle");

    const pageNames = {
        dashboard: "Dashboard Overview",
        sensors: "Sensor Management",
        measurements: "Measurements",
        alerts: "Alerts",
        reports: "Reports",
        settings: "Settings"
    };

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            const page = link.dataset.page;

            // Update active navigation
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            // Hide all pages
            dashboardContent.hidden = true;
            sensorsPage.hidden = true;
            comingSoonPage.hidden = true;

            // Update page title
            pageTitle.textContent = pageNames[page] || "Dashboard";

            if (page === "dashboard") {

                dashboardContent.hidden = false;

                pageDescription.textContent =
                    "Monitor your farm environmental conditions";

            } else if (page === "sensors") {

                sensorsPage.hidden = false;

                pageDescription.textContent =
                    "Register and manage agricultural sensors";

            } else {

                comingSoonPage.hidden = false;

                comingSoonTitle.textContent =
                    pageNames[page] + " - Coming Soon";

                pageDescription.textContent =
                    "This functionality will be implemented soon.";
            }

        });

    });

});