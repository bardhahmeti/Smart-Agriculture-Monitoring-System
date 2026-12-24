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

});