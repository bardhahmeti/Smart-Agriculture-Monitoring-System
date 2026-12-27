package com.smartagriculture.backend.sensor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SensorRequestDTO(

        @NotBlank(message = "Sensor name is required")
        @Size(max = 100, message = "Sensor name must not exceed 100 characters")
        String name,

        @NotBlank(message = "Sensor type is required")
        @Pattern(
                regexp = "Temperature|Air Humidity|Soil Moisture|Water Level",
                message = "Invalid sensor type"
        )
        String sensorType,

        @NotBlank(message = "Location is required")
        @Size(max = 150, message = "Location must not exceed 150 characters")
        String location,

        @Pattern(
                regexp = "Active|Inactive",
                message = "Status must be Active or Inactive"
        )
        String status
) {
}