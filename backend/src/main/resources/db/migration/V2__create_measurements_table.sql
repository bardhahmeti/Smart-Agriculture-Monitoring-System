-- V2: Create Measurements Table
-- Smart Agriculture Monitoring System

CREATE TABLE measurements (

    id BIGSERIAL PRIMARY KEY,

    sensor_id BIGINT NOT NULL,

    measurement_value DOUBLE PRECISION NOT NULL,

    measured_at TIMESTAMP NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_measurement_sensor
        FOREIGN KEY (sensor_id)
        REFERENCES sensors(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_measurement_value
        CHECK (
            measurement_value >= -1000
            AND measurement_value <= 1000
        )
);

-- Index for retrieving measurements by sensor and time

CREATE INDEX idx_measurements_sensor_time
    ON measurements(sensor_id, measured_at DESC);