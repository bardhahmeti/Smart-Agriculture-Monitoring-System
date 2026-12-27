package com.smartagriculture.backend.sensor;

import java.time.LocalDateTime;

public record SensorResponseDTO(

        Long id,

        String name,

        String sensorType,

        String location,

        String status,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {

    public static SensorResponseDTO fromEntity(Sensor sensor) {

        return new SensorResponseDTO(
                sensor.getId(),
                sensor.getName(),
                sensor.getSensorType(),
                sensor.getLocation(),
                sensor.getStatus(),
                sensor.getCreatedAt(),
                sensor.getUpdatedAt()
        );
    }
}