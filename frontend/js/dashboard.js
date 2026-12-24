// Smart Agriculture Monitoring System
// Dashboard Management

document.addEventListener("DOMContentLoaded", () => {

    // Demonstration data
    // Backend integration will be implemented later.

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

    // Dashboard statistics

    document.getElementById("totalSensors").textContent =
        dashboardData.totalSensors;

    document.getElementById("totalMeasurements").textContent =
        dashboardData.totalMeasurements;

    document.getElementById("activeAlerts").textContent =
        dashboardData.activeAlerts;

    // Environmental conditions

    document.getElementById("temperature").textContent =
        dashboardData.temperature + " °C";

    document.getElementById("humidity").textContent =
        dashboardData.humidity + " %";

    document.getElementById("soilMoisture").textContent =
        dashboardData.soilMoisture + " %";

    document.getElementById("waterLevel").textContent =
        dashboardData.waterLevel + " %";

    // Recent alerts

    const alertsContainer = document.getElementById("alertsContainer");

    alertsContainer.replaceChildren();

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

});