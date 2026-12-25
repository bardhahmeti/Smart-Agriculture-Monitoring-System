// Smart Agriculture Monitoring System
// Alert Management and Event Processing

const Alerts = {

    STORAGE_KEY: "smartAgricultureAlerts",

    thresholds: {
        "Temperature": {
            limit: 35,
            condition: "above",
            title: "High Temperature"
        },
        "Air Humidity": {
            limit: 30,
            condition: "below",
            title: "Low Air Humidity"
        },
        "Soil Moisture": {
            limit: 25,
            condition: "below",
            title: "Low Soil Moisture"
        },
        "Water Level": {
            limit: 20,
            condition: "below",
            title: "Low Water Level"
        }
    },

    loadAlerts() {
        try {
            const stored = JSON.parse(
                localStorage.getItem(this.STORAGE_KEY) || "[]"
            );

            return Array.isArray(stored) ? stored : [];

        } catch (error) {
            console.error("Error loading alerts:", error);
            return [];
        }
    },

    saveAlerts(alerts) {
        try {
            localStorage.setItem(
                this.STORAGE_KEY,
                JSON.stringify(alerts)
            );

            return true;

        } catch (error) {
            console.error("Error saving alerts:", error);
            return false;
        }
    },

    // Process measurement events independently of the UI

    generateAlert(measurement) {
        const rule = this.thresholds[measurement.sensorType];

        if (!rule) return;

        const value = Number(measurement.value);

        if (!Number.isFinite(value)) return;

        const exceeded = rule.condition === "above"
            ? value > rule.limit
            : value < rule.limit;

        if (!exceeded) return;

        const alerts = this.loadAlerts();

        // Prevent duplicate alerts for the same measurement
        const exists = alerts.some(
            alert => alert.measurementId === measurement.id
        );

        if (exists) return;

        const newAlert = {
            id: crypto.randomUUID(),
            measurementId: measurement.id,
            sensorId: measurement.sensorId,
            sensorName: measurement.sensorName,
            title: rule.title,
            message:
                `${rule.title}: ${value} ${measurement.unit}. ` +
                `Threshold: ${rule.limit} ${measurement.unit}.`,
            value,
            unit: measurement.unit,
            status: "Active",
            timestamp: measurement.timestamp
        };

        alerts.push(newAlert);

        if (this.saveAlerts(alerts)) {
            this.refreshUI();
        }
    },

    // Register event listener only once

    startEventListener() {
        if (this.listenerStarted) return;

        document.addEventListener("measurementCreated", event => {
            this.generateAlert(event.detail);
        });

        this.listenerStarted = true;
    },

    // Initialize UI after HTML is available

    init() {
        const alertTableBody = document.getElementById("alertTableBody");
        const alertStatusFilter = document.getElementById("alertStatusFilter");
        const alertFeedback = document.getElementById("alertFeedback");

        if (!alertTableBody || !alertStatusFilter || !alertFeedback) {
            return;
        }

        // Prevent duplicate listeners on the same filter element
        if (!alertStatusFilter.dataset.initialized) {
            alertStatusFilter.addEventListener("change", () => {
                this.renderAlerts();
            });

            alertStatusFilter.dataset.initialized = "true";
        }

        this.renderAlerts();
    },

    // Update UI only when it exists

    refreshUI() {
        if (document.getElementById("alertTableBody")) {
            this.renderAlerts();
        }
    },

    updateStatistics(alerts) {
        const total = document.getElementById("totalAlertsCount");
        const active = document.getElementById("activeAlertsCount");
        const resolved = document.getElementById("resolvedAlertsCount");

        if (!total || !active || !resolved) return;

        total.textContent = alerts.length;

        active.textContent = alerts.filter(
            alert => alert.status === "Active"
        ).length;

        resolved.textContent = alerts.filter(
            alert => alert.status === "Resolved"
        ).length;
    },

    renderAlerts() {
        const tableBody = document.getElementById("alertTableBody");
        const statusFilter = document.getElementById("alertStatusFilter");

        if (!tableBody || !statusFilter) return;

        const alerts = this.loadAlerts();

        tableBody.replaceChildren();

        const filtered = alerts.filter(alert =>
            statusFilter.value === "all" ||
            alert.status === statusFilter.value
        );

        if (filtered.length === 0) {
            const row = tableBody.insertRow();
            const cell = row.insertCell();

            cell.colSpan = 8;
            cell.className = "alert-empty";
            cell.textContent = "No alerts found.";

            this.updateStatistics(alerts);
            return;
        }

        filtered.forEach(alert => {
            const row = tableBody.insertRow();

            const values = [
                alert.id,
                alert.sensorName,
                alert.title,
                alert.message,
                `${alert.value} ${alert.unit}`
            ];

            values.forEach(value => {
                const cell = row.insertCell();
                cell.textContent = value;
            });

            const statusCell = row.insertCell();
            const badge = document.createElement("span");

            badge.className =
                "alert-status " + alert.status.toLowerCase();

            badge.textContent = alert.status;
            statusCell.appendChild(badge);

            const timestampCell = row.insertCell();
            timestampCell.textContent =
                new Date(alert.timestamp).toLocaleString();

            const actionsCell = row.insertCell();

            if (alert.status === "Active") {
                const resolveButton = document.createElement("button");

                resolveButton.type = "button";
                resolveButton.textContent = "Resolve";
                resolveButton.className = "resolve-alert-btn";

                resolveButton.addEventListener("click", () => {
                    this.resolveAlert(alert.id);
                });

                actionsCell.appendChild(resolveButton);
            }

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-alert-btn";

            deleteButton.addEventListener("click", () => {
                this.deleteAlert(alert.id);
            });

            actionsCell.appendChild(deleteButton);
        });

        this.updateStatistics(alerts);
    },

    resolveAlert(id) {
        const alerts = this.loadAlerts();
        const alert = alerts.find(item => item.id === id);

        if (!alert) return;

        alert.status = "Resolved";

        if (this.saveAlerts(alerts)) {
            this.renderAlerts();

            const feedback = document.getElementById("alertFeedback");

            if (feedback) {
                feedback.textContent =
                    "Alert resolved successfully.";
            }
        }
    },

    deleteAlert(id) {
        if (!confirm("Are you sure you want to delete this alert?")) {
            return;
        }

        const alerts = this.loadAlerts();
        const filtered = alerts.filter(alert => alert.id !== id);

        if (this.saveAlerts(filtered)) {
            this.renderAlerts();

            const feedback = document.getElementById("alertFeedback");

            if (feedback) {
                feedback.textContent =
                    "Alert deleted successfully.";
            }
        }
    }
};

// Start event processing independently of page navigation
Alerts.startEventListener();

// Initialize existing Alerts UI when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    Alerts.init();
});