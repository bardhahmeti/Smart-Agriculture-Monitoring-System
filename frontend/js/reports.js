// Smart Agriculture Monitoring System
// Statistical Reports Management

const Reports = {

    init() {

        const MEASUREMENTS_KEY = "smartAgricultureMeasurements";

        const reportType = document.getElementById("reportType");
        const reportSensor = document.getElementById("reportSensor");
        const reportDate = document.getElementById("reportDate");

        const generateReportBtn =
            document.getElementById("generateReportBtn");

        const reportTableBody =
            document.getElementById("reportTableBody");

        const reportFeedback =
            document.getElementById("reportFeedback");

        const reportTotal = document.getElementById("reportTotal");
        const reportMin = document.getElementById("reportMin");
        const reportMax = document.getElementById("reportMax");
        const reportAverage = document.getElementById("reportAverage");

        // Set today's date using local time

        const today = new Date();

        reportDate.value = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        // Load stored measurements

        function loadMeasurements() {
            try {
                const stored = JSON.parse(
                    localStorage.getItem(MEASUREMENTS_KEY) || "[]"
                );

                return Array.isArray(stored) ? stored : [];

            } catch (error) {
                console.error("Error loading measurements:", error);
                return [];
            }
        }

        // Load sensors into dropdown

        function loadReportSensors() {
            const sensors = loadSensors();

            reportSensor.replaceChildren();

            const allOption = document.createElement("option");
            allOption.value = "all";
            allOption.textContent = "All Sensors";
            reportSensor.appendChild(allOption);

            sensors.forEach(sensor => {
                const option = document.createElement("option");
                option.value = sensor.id;
                option.textContent = `${sensor.name} (${sensor.type})`;

                reportSensor.appendChild(option);
            });
        }

        // Check whether measurement belongs to selected period

        function isWithinPeriod(timestamp, type, referenceDate) {
            const measurementDate = new Date(timestamp);

            if (Number.isNaN(measurementDate.getTime())) {
                return false;
            }

            const year = referenceDate.getFullYear();
            const month = referenceDate.getMonth();
            const day = referenceDate.getDate();

            let start;
            let end;

            if (type === "daily") {
                start = new Date(year, month, day);
                end = new Date(year, month, day + 1);

            } else if (type === "weekly") {
                const dayOfWeek = (referenceDate.getDay() + 6) % 7;

                start = new Date(year, month, day - dayOfWeek);
                end = new Date(
                    start.getFullYear(),
                    start.getMonth(),
                    start.getDate() + 7
                );

            } else if (type === "monthly") {
                start = new Date(year, month, 1);
                end = new Date(year, month + 1, 1);

            } else {
                return false;
            }

            return measurementDate >= start && measurementDate < end;
        }

        // Update statistics

        function updateReportStatistics(measurements) {

            reportTotal.textContent = measurements.length;

            const selectedSensor = reportSensor.value;

            // Do not combine measurements from different sensors
            if (selectedSensor === "all") {

                reportMin.textContent = "N/A";
                reportMax.textContent = "N/A";
                reportAverage.textContent = "N/A";

                return;
            }

            // No measurements available
            if (measurements.length === 0) {

                reportMin.textContent = "--";
                reportMax.textContent = "--";
                reportAverage.textContent = "--";

                return;
            }

            // Extract valid numeric values
            const values = measurements
                .map(measurement => Number(measurement.value))
                .filter(value => Number.isFinite(value));

            if (values.length === 0) {

                reportMin.textContent = "--";
                reportMax.textContent = "--";
                reportAverage.textContent = "--";

                return;
            }

            const min = Math.min(...values);
            const max = Math.max(...values);

            const sum = values.reduce(
                (total, value) => total + value,
                0
            );

            const average = sum / values.length;

            reportMin.textContent = min.toFixed(2);
            reportMax.textContent = max.toFixed(2);
            reportAverage.textContent = average.toFixed(2);
        }

        // Render report table

        function renderReportTable(measurements) {
            reportTableBody.replaceChildren();

            if (measurements.length === 0) {
                const row = reportTableBody.insertRow();
                const cell = row.insertCell();

                cell.colSpan = 5;
                cell.className = "report-empty";
                cell.textContent =
                    "No measurements found for the selected period.";

                return;
            }

            measurements.forEach(measurement => {
                const row = reportTableBody.insertRow();

                const values = [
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
            });
        }

        // Generate report

        function generateReport() {
            const type = reportType.value;
            const sensorId = reportSensor.value;

            if (!reportDate.value) {
                reportFeedback.textContent =
                    "Please select a reference date.";
                return;
            }

            const referenceDate = new Date(
                reportDate.value + "T12:00:00"
            );

            if (Number.isNaN(referenceDate.getTime())) {
                reportFeedback.textContent =
                    "Invalid reference date.";
                return;
            }

            const measurements = loadMeasurements();

            const filtered = measurements.filter(measurement => {
                const matchesSensor =
                    sensorId === "all" ||
                    measurement.sensorId === sensorId;

                const matchesPeriod = isWithinPeriod(
                    measurement.timestamp,
                    type,
                    referenceDate
                );

                return matchesSensor && matchesPeriod;
            });

            updateReportStatistics(filtered);
            renderReportTable(filtered);

            if (sensorId === "all") {

                reportFeedback.textContent =
                    `Report generated successfully. ${filtered.length} measurements found. ` +
                    "Select a specific sensor to view minimum, maximum and average values.";

            } else {

                reportFeedback.textContent =
                    `Report generated successfully. ${filtered.length} measurements found.`;

            }
        }

        // Event listeners

        generateReportBtn.addEventListener("click", generateReport);

        // Refresh sensor options when user opens Reports

        // Initial state

        loadReportSensors();
        updateReportStatistics([]);
        renderReportTable([]);
    }
};

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("reportsPage")) {
        Reports.init();
    }

});