const Sensors = {

    init() {
        // Sensor Management - Frontend prototype

        const STORAGE_KEY = "smartAgricultureSensors";

        const sensorTableBody = document.getElementById("sensorTableBody");
        const sensorFormContainer = document.getElementById("sensorFormContainer");
        const sensorForm = document.getElementById("sensorForm");
        const sensorFilter = document.getElementById("sensorFilter");
        const sensorFeedback = document.getElementById("sensorFeedback");

        let sensors = loadSensors();

        function saveSensors() {
            const success = saveSensorsToStorage(sensors);

            if (!success) {
                sensorFeedback.textContent =
                    "Unable to save sensors in this browser.";
            }

            return success;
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
    }
};

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("sensorsPage")) {
        Sensors.init();
    }

});