// Smart Agriculture Monitoring System
// Environmental Measurements Management

const Measurements = {

    init() {

        const MEASUREMENTS_KEY = "smartAgricultureMeasurements";

        const measurementTableBody =
            document.getElementById("measurementTableBody");

        const measurementForm =
            document.getElementById("measurementForm");

        const measurementFormContainer =
            document.getElementById("measurementFormContainer");

        const measurementSensor =
            document.getElementById("measurementSensor");

        const measurementSensorFilter =
            document.getElementById("measurementSensorFilter");

        const measurementFeedback =
            document.getElementById("measurementFeedback");

        let measurements = [];

        // Load stored measurements

        try {
            const stored = JSON.parse(
                localStorage.getItem(MEASUREMENTS_KEY) || "[]"
            );

            measurements = Array.isArray(stored) ? stored : [];

        } catch (error) {
            console.error("Error loading measurements:", error);
            measurements = [];
        }

        // Save measurements

        function saveMeasurements() {
            try {
                localStorage.setItem(
                    MEASUREMENTS_KEY,
                    JSON.stringify(measurements)
                );

                return true;

            } catch (error) {
                console.error("Error saving measurements:", error);

                measurementFeedback.textContent =
                    "Unable to save measurements.";

                return false;
            }
        }

        // Load available sensors

        function loadAvailableSensors() {
            const sensors = loadSensors();

            measurementSensor.replaceChildren();
            measurementSensorFilter.replaceChildren();

            const defaultOption = document.createElement("option");
            defaultOption.value = "";
            defaultOption.textContent = "Select a sensor";

            measurementSensor.appendChild(defaultOption);

            const filterOption = document.createElement("option");
            filterOption.value = "all";
            filterOption.textContent = "All Sensors";

            measurementSensorFilter.appendChild(filterOption);

            sensors.forEach(sensor => {

                const option = document.createElement("option");
                option.value = sensor.id;
                option.textContent = `${sensor.name} (${sensor.type})`;

                measurementSensor.appendChild(option);

                const filterSensorOption = document.createElement("option");
                filterSensorOption.value = sensor.id;
                filterSensorOption.textContent = sensor.name;

                measurementSensorFilter.appendChild(filterSensorOption);
            });
        }

        // Determine measurement unit

        function getMeasurementUnit(sensorType) {
            const units = {
                "Temperature": "°C",
                "Air Humidity": "%",
                "Soil Moisture": "%",
                "Water Level": "%"
            };

            return units[sensorType] || "";
        }

        // Render measurements table

        function renderMeasurements() {
            measurementTableBody.replaceChildren();

            const selectedSensor = measurementSensorFilter.value;

            const filteredMeasurements = measurements.filter(measurement =>
                selectedSensor === "all" ||
                measurement.sensorId === selectedSensor
            );

            if (filteredMeasurements.length === 0) {
                const row = measurementTableBody.insertRow();
                const cell = row.insertCell();

                cell.colSpan = 7;
                cell.className = "measurement-empty";
                cell.textContent = "No measurements found.";

                return;
            }

            filteredMeasurements.forEach(measurement => {

                const row = measurementTableBody.insertRow();

                const values = [
                    measurement.id,
                    measurement.sensorName,
                    measurement.sensorType,
                    measurement.value,
                    measurement.unit,
                    new Date(measurement.timestamp).toLocaleString()
                ];

                values.forEach(value => {
                    const cell = row.insertCell();
                    cell.textContent = value;
                });

                const actionsCell = row.insertCell();

                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.textContent = "Delete";

                deleteButton.addEventListener("click", () => {
                    deleteMeasurement(measurement.id);
                });

                actionsCell.appendChild(deleteButton);
            });
        }

        // Delete measurement

        function deleteMeasurement(id) {
            if (!confirm("Are you sure you want to delete this measurement?")) {
                return;
            }

            const previousMeasurements = measurements;

            measurements = measurements.filter(
                measurement => measurement.id !== id
            );

            if (!saveMeasurements()) {
                measurements = previousMeasurements;
                return;
            }

            renderMeasurements();

            measurementFeedback.textContent =
                "Measurement deleted successfully.";
        }

        // Open measurement form

        document.getElementById("addMeasurementBtn")
            .addEventListener("click", () => {

                loadAvailableSensors();

                measurementForm.reset();

                const now = new Date();
                const localDateTime = new Date(
                    now.getTime() - now.getTimezoneOffset() * 60000
                ).toISOString().slice(0, 16);

                document.getElementById("measurementTimestamp").value =
                    localDateTime;

                measurementFormContainer.hidden = false;

            });

        // Cancel measurement

        document.getElementById("cancelMeasurementBtn")
            .addEventListener("click", () => {

                measurementFormContainer.hidden = true;

            });

        // Save new measurement

        measurementForm.addEventListener("submit", event => {
            event.preventDefault();

            const sensorId = measurementSensor.value;

            const value = Number(
                document.getElementById("measurementValue").value
            );

            const timestamp =
                document.getElementById("measurementTimestamp").value;

            const sensors = loadSensors();

            const selectedSensor = sensors.find(
                sensor => sensor.id === sensorId
            );

            if (!selectedSensor) {
                measurementFeedback.textContent =
                    "Please select a valid sensor.";
                return;
            }

            if (!Number.isFinite(value)) {
                measurementFeedback.textContent =
                    "Please enter a valid measurement value.";
                return;
            }

            if (!timestamp || Number.isNaN(new Date(timestamp).getTime())) {
                measurementFeedback.textContent =
                    "Please enter a valid date and time.";
                return;
            }

            const measurement = {
                id: crypto.randomUUID(),
                sensorId: selectedSensor.id,
                sensorName: selectedSensor.name,
                sensorType: selectedSensor.type,
                value,
                unit: getMeasurementUnit(selectedSensor.type),
                timestamp: new Date(timestamp).toISOString()
            };

            measurements.push(measurement);

            if (!saveMeasurements()) {
                measurements.pop();
                return;
            }

            renderMeasurements();
            // Notify other modules that a measurement was created

            document.dispatchEvent(
                new CustomEvent("measurementCreated", {
                    detail: measurement
                })
            );

            measurementFormContainer.hidden = true;

            measurementFeedback.textContent =
                "Measurement saved successfully.";
        });

        // Filter measurements

        measurementSensorFilter.addEventListener(
            "change",
            renderMeasurements
        );

        // Initial rendering

        loadAvailableSensors();
        renderMeasurements();
    }
};

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("measurementsPage")) {
        Measurements.init();
    }

});
