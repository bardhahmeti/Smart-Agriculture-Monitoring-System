// Smart Agriculture Monitoring System
// Dynamic HTML Page Loader

const PageLoader = {

    currentController: null,
    requestId: 0,

    cancel() {
        // Invalidate any previous request
        this.requestId++;

        // Abort active fetch request
        if (this.currentController) {
            this.currentController.abort();
            this.currentController = null;
        }
    },

    async loadPage(pageName, containerId) {

        const container = document.getElementById(containerId);

        if (!container) {
            console.error(`Container not found: ${containerId}`);
            return false;
        }

        const allowedPages = [
            "dashboard",
            "sensors",
            "measurements",
            "alerts",
            "reports",
            "settings"
        ];

        if (!allowedPages.includes(pageName)) {
            console.error(`Invalid page: ${pageName}`);
            return false;
        }

        // Cancel previous request
        if (this.currentController) {
            this.currentController.abort();
        }

        const controller = new AbortController();
        this.currentController = controller;

        const currentRequest = ++this.requestId;

        try {
            const response = await fetch(
                `pages/${pageName}.html`,
                { signal: controller.signal }
            );

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const html = await response.text();

            // Ignore outdated responses
            if (currentRequest !== this.requestId) {
                return false;
            }

            container.innerHTML = html;

            return true;

        } catch (error) {

            if (error.name === "AbortError") {
                return false;
            }

            console.error(`Error loading ${pageName}:`, error);
            return false;

        } finally {
            if (currentRequest === this.requestId) {
                this.currentController = null;
            }
        }
    }
};