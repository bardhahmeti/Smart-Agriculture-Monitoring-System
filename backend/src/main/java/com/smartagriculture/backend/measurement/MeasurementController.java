package com.smartagriculture.backend.measurement;

import jakarta.validation.Valid;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/measurements")
public class MeasurementController {

    private final MeasurementService measurementService;

    public MeasurementController(MeasurementService measurementService) {
        this.measurementService = measurementService;
    }

    // POST /api/measurements
    @PostMapping
    public ResponseEntity<MeasurementResponseDTO> createMeasurement(
            @Valid @RequestBody MeasurementRequestDTO request) {
        MeasurementResponseDTO created = measurementService.createMeasurement(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(created);
    }

    // GET /api/measurements
    @GetMapping
    public List<MeasurementResponseDTO> getAllMeasurements() {
        return measurementService.getAllMeasurements();
    }

    // GET /api/measurements/sensor/{sensorId}
    @GetMapping("/sensor/{sensorId}")
    public List<MeasurementResponseDTO> getMeasurementsBySensor(
            @PathVariable Long sensorId) {
        return measurementService.getMeasurementsBySensor(sensorId);
    }

    // GET /api/measurements/period
    @GetMapping("/period")
    public List<MeasurementResponseDTO> getMeasurementsByPeriod(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,

            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return measurementService.getMeasurementsByPeriod(start, end);
    }

    // GET /api/measurements/sensor/{sensorId}/period
    @GetMapping("/sensor/{sensorId}/period")
    public List<MeasurementResponseDTO> getMeasurementsBySensorAndPeriod(
            @PathVariable Long sensorId,

            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,

            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return measurementService.getMeasurementsBySensorAndPeriod(
                sensorId,
                start,
                end);
    }
}