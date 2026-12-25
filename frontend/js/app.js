// Smart Agriculture Monitoring System
// Main Application Navigation

document.addEventListener("DOMContentLoaded", () => {

    const pageContainer = document.getElementById("pageContainer");
    const comingSoonPage = document.getElementById("comingSoonPage");

    const pageTitle = document.getElementById("pageTitle");
    const pageDescription = document.getElementById("pageDescription");

    const comingSoonTitle = document.getElementById("comingSoonTitle");

    const navLinks = document.querySelectorAll(".nav-link");

    const pageConfig = {
        dashboard: {
            title: "Dashboard Overview",
            description: "Monitor your farm environmental conditions",
            module: Dashboard
        },

        sensors: {
            title: "Sensor Management",
            description: "Register and manage agricultural sensors",
            module: Sensors
        },

        measurements: {
            title: "Environmental Measurements",
            description: "Record and monitor environmental measurements",
            module: Measurements
        },

        alerts: {
            title: "Alert Management",
            description: "Monitor and manage agricultural system alerts",
            module: Alerts
        },

        reports: {
            title: "Statistical Reports",
            description: "Generate statistical reports from sensor measurements",
            module: Reports
        }
    };

    let navigationId = 0;

    async function navigateTo(pageName) {

        const currentNavigation = ++navigationId;

        // Update active sidebar link
        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.page === pageName
            );
        });

        // Hide previous content
        pageContainer.hidden = true;
        comingSoonPage.hidden = true;

        // Handle pages that are not implemented yet
        if (!pageConfig[pageName]) {

            PageLoader.cancel();

            pageTitle.textContent =
                pageName.charAt(0).toUpperCase() + pageName.slice(1);

            pageDescription.textContent =
                "This functionality will be implemented soon.";

            comingSoonTitle.textContent =
                "Coming Soon";

            comingSoonPage.hidden = false;

            return;
        }

        const config = pageConfig[pageName];

        pageTitle.textContent = config.title;
        pageDescription.textContent = config.description;

        // Load HTML dynamically
        const success = await PageLoader.loadPage(
            pageName,
            "pageContainer"
        );

        // Ignore outdated navigation
        if (currentNavigation !== navigationId) {
            return;
        }

        if (!success) {
            pageContainer.textContent =
                "Unable to load this page. Please try again.";

            pageContainer.hidden = false;
            return;
        }

        // Show loaded page
        pageContainer.hidden = false;

        // Initialize corresponding module
        config.module.init();
    }

    // Sidebar navigation
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            navigateTo(link.dataset.page);
        });
    });

    // Load Dashboard when application starts
    navigateTo("dashboard");

});