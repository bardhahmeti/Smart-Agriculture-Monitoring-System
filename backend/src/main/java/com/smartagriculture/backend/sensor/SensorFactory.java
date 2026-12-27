package com.smartagriculture.backend.sensor;

import org.springframework.stereotype.Component;

@Component
public class SensorFactory {

    public Sensor createSensor(SensorRequestDTO request) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Sensor request cannot be null"
            );
        }

        return switch (request.sensorType()) {

            case "Temperature" -> createTemperatureSensor(request);

            case "Air Humidity" -> createHumiditySensor(request);

            case "Soil Moisture" -> createSoilMoistureSensor(request);

            case "Water Level" -> createWaterLevelSensor(request);

            default -> throw new IllegalArgumentException(
                    "Unsupported sensor type: " + request.sensorType()
            );
        };
    }

    private Sensor createTemperatureSensor(SensorRequestDTO request) {
        return new Sensor(
                request.name(),
                "Temperature",
                request.location()
        );
    }

    private Sensor createHumiditySensor(SensorRequestDTO request) {
        return new Sensor(
                request.name(),
                "Air Humidity",
                request.location()
        );
    }

    private Sensor createSoilMoistureSensor(SensorRequestDTO request) {
        return new Sensor(
                request.name(),
                "Soil Moisture",
                request.location()
        );
    }

    private Sensor createWaterLevelSensor(SensorRequestDTO request) {
        return new Sensor(
                request.name(),
                "Water Level",
                request.location()
        );
    }
}