package com.smartagriculture.backend.measurement;

import java.time.LocalDateTime;

public record MeasurementResponseDTO(

        Long id,

        Long sensorId,

        String sensorName,

        String sensorType,

        Double value,

        String unit,

        LocalDateTime measuredAt,

        LocalDateTime createdAt

) {

    public static MeasurementResponseDTO fromEntity(Measurement measurement) {

        String sensorType = measurement.getSensor().getSensorType();

        String unit = switch (sensorType) {
            case "Temperature" -> "°C";
            case "Air Humidity", "Soil Moisture", "Water Level" -> "%";
            default -> "";
        };

        return new MeasurementResponseDTO(
                measurement.getId(),
                measurement.getSensor().getId(),
                measurement.getSensor().getName(),
                sensorType,
                measurement.getValue(),
                unit,
                measurement.getMeasuredAt(),
                measurement.getCreatedAt());
    }
}