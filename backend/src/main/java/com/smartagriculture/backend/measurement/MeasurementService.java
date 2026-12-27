package com.smartagriculture.backend.measurement;

import com.smartagriculture.backend.sensor.Sensor;
import com.smartagriculture.backend.sensor.SensorService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MeasurementService {

    private final MeasurementRepository measurementRepository;
    private final SensorService sensorService;

    public MeasurementService(
            MeasurementRepository measurementRepository,
            SensorService sensorService) {
        this.measurementRepository = measurementRepository;
        this.sensorService = sensorService;
    }

    // Create a new measurement
    @Transactional
    public MeasurementResponseDTO createMeasurement(
            MeasurementRequestDTO request) {
        Sensor sensor = sensorService.getSensorById(request.sensorId());

        validateMeasurementValue(
                sensor.getSensorType(),
                request.value());

        LocalDateTime measuredAt = request.measuredAt() != null
                ? request.measuredAt()
                : LocalDateTime.now();

        Measurement measurement = new Measurement(
                sensor,
                request.value(),
                measuredAt);

        Measurement savedMeasurement = measurementRepository.save(measurement);

        return MeasurementResponseDTO.fromEntity(savedMeasurement);
    }

    // Get all measurements
    @Transactional(readOnly = true)
    public List<MeasurementResponseDTO> getAllMeasurements() {

        return measurementRepository
                .findAllByOrderByMeasuredAtDesc()
                .stream()
                .map(MeasurementResponseDTO::fromEntity)
                .toList();
    }

    // Get measurements by sensor
    @Transactional(readOnly = true)
    public List<MeasurementResponseDTO> getMeasurementsBySensor(
            Long sensorId) {
        sensorService.getSensorById(sensorId);

        return measurementRepository
                .findBySensorIdOrderByMeasuredAtDesc(sensorId)
                .stream()
                .map(MeasurementResponseDTO::fromEntity)
                .toList();
    }

    // Get measurements within a time period
    @Transactional(readOnly = true)
    public List<MeasurementResponseDTO> getMeasurementsByPeriod(
            LocalDateTime start,
            LocalDateTime end) {
        if (start == null || end == null || !start.isBefore(end)) {
            throw new IllegalArgumentException(
                    "Start date must be before end date");
        }

        return measurementRepository
                .findByMeasuredAtBetween(start, end)
                .stream()
                .map(MeasurementResponseDTO::fromEntity)
                .toList();
    }

    // Get measurements by sensor and time period
    @Transactional(readOnly = true)
    public List<MeasurementResponseDTO> getMeasurementsBySensorAndPeriod(
            Long sensorId,
            LocalDateTime start,
            LocalDateTime end) {
        sensorService.getSensorById(sensorId);

        if (start == null || end == null || !start.isBefore(end)) {
            throw new IllegalArgumentException(
                    "Start date must be before end date");
        }

        return measurementRepository
                .findBySensorIdAndMeasuredAtBetween(sensorId, start, end)
                .stream()
                .map(MeasurementResponseDTO::fromEntity)
                .toList();
    }

    // Validate values based on sensor type
    private void validateMeasurementValue(
            String sensorType,
            Double value) {
        if (value == null || !Double.isFinite(value)) {
            throw new IllegalArgumentException(
                    "Measurement value must be a finite number");
        }

        switch (sensorType) {

            case "Temperature" -> {
                if (value < -50 || value > 70) {
                    throw new IllegalArgumentException(
                            "Temperature must be between -50 and 70 °C");
                }
            }

            case "Air Humidity", "Soil Moisture", "Water Level" -> {
                if (value < 0 || value > 100) {
                    throw new IllegalArgumentException(
                            "Percentage must be between 0 and 100");
                }
            }

            default -> throw new IllegalArgumentException(
                    "Unsupported sensor type: " + sensorType);
        }
    }
}