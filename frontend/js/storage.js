// Smart Agriculture Monitoring System
// Local Storage Management

const STORAGE_KEY = "smartAgricultureSensors";

function loadSensors() {
    try {
        const stored = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(stored) ? stored : [];

    } catch (error) {
        console.error("Error loading sensors:", error);
        return [];
    }
}

function saveSensorsToStorage(sensors) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(sensors)
        );

        return true;

    } catch (error) {
        console.error("Error saving sensors:", error);
        return false;
    }
}