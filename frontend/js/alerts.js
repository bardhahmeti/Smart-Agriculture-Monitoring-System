// Smart Agriculture Monitoring System
// Alert Management - Frontend Prototype

document.addEventListener("DOMContentLoaded", () => {

    const ALERTS_KEY = "smartAgricultureAlerts";

    const alertTableBody = document.getElementById("alertTableBody");
    const alertStatusFilter = document.getElementById("alertStatusFilter");
    const alertFeedback = document.getElementById("alertFeedback");

    const totalAlertsCount = document.getElementById("totalAlertsCount");
    const activeAlertsCount = document.getElementById("activeAlertsCount");
    const resolvedAlertsCount = document.getElementById("resolvedAlertsCount");

    // Demonstration thresholds
    const thresholds = {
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
    };

    let alerts = [];

    // Load alerts

    try {
        const stored = JSON.parse(
            localStorage.getItem(ALERTS_KEY) || "[]"
        );

        alerts = Array.isArray(stored) ? stored : [];

    } catch (error) {
        console.error("Error loading alerts:", error);
        alerts = [];
    }

    // Save alerts

    function saveAlerts() {
        try {
            localStorage.setItem(
                ALERTS_KEY,
                JSON.stringify(alerts)
            );

            return true;

        } catch (error) {
            console.error("Error saving alerts:", error);

            alertFeedback.textContent =
                "Unable to save alerts.";

            return false;
        }
    }

    // Update statistics

    function updateAlertStatistics() {
        const active = alerts.filter(
            alert => alert.status === "Active"
        ).length;

        const resolved = alerts.filter(
            alert => alert.status === "Resolved"
        ).length;

        totalAlertsCount.textContent = alerts.length;
        activeAlertsCount.textContent = active;
        resolvedAlertsCount.textContent = resolved;
    }

    // Render alerts table

    function renderAlerts() {
        alertTableBody.replaceChildren();

        const filter = alertStatusFilter.value;

        const filteredAlerts = alerts.filter(alert =>
            filter === "all" || alert.status === filter
        );

        if (filteredAlerts.length === 0) {
            const row = alertTableBody.insertRow();
            const cell = row.insertCell();

            cell.colSpan = 8;
            cell.className = "alert-empty";
            cell.textContent = "No alerts found.";

            updateAlertStatistics();
            return;
        }

        filteredAlerts.forEach(alert => {
            const row = alertTableBody.insertRow();

            const values = [
                alert.id,
                alert.sensorName,
                alert.title,
                alert.message,
                `${alert.value} ${alert.unit}`
            ];

            values.forEach((value, index) => {
                const cell = row.insertCell();
                cell.textContent = value;

                if (index === 2) {
                    cell.className = "alert-type";
                }
            });

            const statusCell = row.insertCell();
            const statusBadge = document.createElement("span");

            statusBadge.className =
                "alert-status " + alert.status.toLowerCase();

            statusBadge.textContent = alert.status;
            statusCell.appendChild(statusBadge);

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
                    resolveAlert(alert.id);
                });

                actionsCell.appendChild(resolveButton);
            }

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-alert-btn";

            deleteButton.addEventListener("click", () => {
                deleteAlert(alert.id);
            });

            actionsCell.appendChild(deleteButton);
        });

        updateAlertStatistics();
    }

    // Resolve alert

    function resolveAlert(id) {
        const alert = alerts.find(item => item.id === id);

        if (!alert) return;

        const previousStatus = alert.status;
        alert.status = "Resolved";

        if (!saveAlerts()) {
            alert.status = previousStatus;
            return;
        }

        renderAlerts();

        alertFeedback.textContent =
            "Alert resolved successfully.";
    }

    // Delete alert

    function deleteAlert(id) {
        if (!confirm("Are you sure you want to delete this alert?")) {
            return;
        }

        const previousAlerts = alerts;

        alerts = alerts.filter(alert => alert.id !== id);

        if (!saveAlerts()) {
            alerts = previousAlerts;
            return;
        }

        renderAlerts();

        alertFeedback.textContent =
            "Alert deleted successfully.";
    }

    // Generate alert from measurement

    function generateAlert(measurement) {
        const rule = thresholds[measurement.sensorType];

        if (!rule) return;

        const value = Number(measurement.value);

        const thresholdExceeded =
            rule.condition === "above"
                ? value > rule.limit
                : value < rule.limit;

        if (!thresholdExceeded) return;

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

        if (!saveAlerts()) {
            alerts.pop();
            return;
        }

        renderAlerts();
    }

    // Listen for new measurements

    document.addEventListener("measurementCreated", event => {
        generateAlert(event.detail);
    });

    // Filter alerts

    alertStatusFilter.addEventListener("change", renderAlerts);

    // Initial rendering

    renderAlerts();

});