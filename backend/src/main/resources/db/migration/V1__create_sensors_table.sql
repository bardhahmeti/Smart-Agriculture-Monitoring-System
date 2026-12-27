-- V1: Create Sensors Table
-- Smart Agriculture Monitoring System

CREATE TABLE sensors (
    id BIGSERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    sensor_type VARCHAR(50) NOT NULL,

    location VARCHAR(150) NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'Active',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_sensor_status
        CHECK (status IN ('Active', 'Inactive')),

    CONSTRAINT chk_sensor_type
        CHECK (
            sensor_type IN (
                'Temperature',
                'Air Humidity',
                'Soil Moisture',
                'Water Level'
            )
        )
);