// Smart Agriculture Monitoring System
// Dashboard Management

const Dashboard = {

    init() {
        this.update();
    },

    readStoredArray(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error(`Unable to load ${key}:`, error);
            return [];
        }
    },

    update() {
        const dashboardContent = document.getElementById("dashboardContent");

        if (!dashboardContent) {
            return;
        }

        const sensors = loadSensors();

        const measurements = this.readStoredArray(
            "smartAgricultureMeasurements"
        );

        const alerts = this.readStoredArray(
            "smartAgricultureAlerts"
        );

        const activeAlerts = alerts.filter(
            alert => alert.status === "Active"
        );

        document.getElementById("totalSensors").textContent =
            sensors.length;

        document.getElementById("totalMeasurements").textContent =
            measurements.length;

        document.getElementById("activeAlerts").textContent =
            activeAlerts.length;

        const sensorTypes = {
            "Temperature": {
                elementId: "temperature",
                unit: "°C"
            },
            "Air Humidity": {
                elementId: "humidity",
                unit: "%"
            },
            "Soil Moisture": {
                elementId: "soilMoisture",
                unit: "%"
            },
            "Water Level": {
                elementId: "waterLevel",
                unit: "%"
            }
        };

        Object.values(sensorTypes).forEach(config => {
            document.getElementById(config.elementId).textContent =
                `-- ${config.unit}`;
        });

        const sortedMeasurements = [...measurements].sort(
            (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );

        Object.entries(sensorTypes).forEach(([type, config]) => {
            const latest = sortedMeasurements.find(
                measurement => measurement.sensorType === type
            );

            if (latest) {
                document.getElementById(config.elementId).textContent =
                    `${latest.value} ${config.unit}`;
            }
        });

        const alertsContainer = document.getElementById("alertsContainer");
        alertsContainer.replaceChildren();

        const recentAlerts = [...alerts]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 5);

        if (recentAlerts.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No alerts recorded.";
            alertsContainer.appendChild(message);
        } else {
            recentAlerts.forEach(alert => {
                const alertElement = document.createElement("div");
                alertElement.className = "alert-item";

                const title = document.createElement("strong");
                title.textContent = alert.title;

                const message = document.createElement("p");
                message.textContent =
                    `${alert.message} Status: ${alert.status}`;

                alertElement.append(title, message);
                alertsContainer.appendChild(alertElement);
            });
        }
    }
};

// Initialize when the initial HTML document is ready
document.addEventListener("DOMContentLoaded", () => {
    Dashboard.init();
});

// Refresh when storage changes in another browser tab
window.addEventListener("storage", () => {
    Dashboard.update();
});