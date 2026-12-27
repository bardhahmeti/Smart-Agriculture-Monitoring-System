package com.smartagriculture.backend.sensor;

public class SensorNotFoundException extends RuntimeException {

    public SensorNotFoundException(Long id) {
        super("Sensor not found with ID: " + id);
    }
}