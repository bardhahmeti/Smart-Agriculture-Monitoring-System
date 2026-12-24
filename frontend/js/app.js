document.addEventListener("DOMContentLoaded", () => {


    // Navigation between application pages

    const dashboardContent = document.getElementById("dashboardContent");
    const sensorsPage = document.getElementById("sensorsPage");
    const measurementsPage = document.getElementById("measurementsPage");
    const alertsPage = document.getElementById("alertsPage");
    const reportsPage = document.getElementById("reportsPage");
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
            measurementsPage.hidden = true;
            alertsPage.hidden = true;
            reportsPage.hidden = true;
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

            } else if (page === "measurements") {
                measurementsPage.hidden = false;

                pageDescription.textContent =
                    "Record and monitor environmental measurements";

            } else if (page === "alerts") {
                alertsPage.hidden = false;

                pageDescription.textContent =
                    "Monitor and manage agricultural system alerts";

            } else if (page === "reports") {
                reportsPage.hidden = false;

                pageDescription.textContent =
                    "Generate statistical reports from sensor measurements";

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