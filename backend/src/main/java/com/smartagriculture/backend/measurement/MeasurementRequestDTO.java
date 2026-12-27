package com.smartagriculture.backend.measurement;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;

import java.time.LocalDateTime;

public record MeasurementRequestDTO(

        @NotNull(message = "Sensor ID is required") Long sensorId,

        @NotNull(message = "Measurement value is required") @DecimalMin(value = "-1000.0", message = "Measurement value must be at least -1000") @DecimalMax(value = "1000.0", message = "Measurement value must not exceed 1000") Double value,

        LocalDateTime measuredAt

) {
}