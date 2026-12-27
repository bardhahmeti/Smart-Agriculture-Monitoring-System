package com.smartagriculture.backend.sensor;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensors")
public class SensorController {

    private final SensorService sensorService;

    public SensorController(SensorService sensorService) {
        this.sensorService = sensorService;
    }

    // GET /api/sensors
    @GetMapping
    public List<SensorResponseDTO> getAllSensors() {

        return sensorService.getAllSensors()
                .stream()
                .map(SensorResponseDTO::fromEntity)
                .toList();
    }

    // GET /api/sensors/{id}
    @GetMapping("/{id}")
    public SensorResponseDTO getSensorById(@PathVariable Long id) {

        Sensor sensor = sensorService.getSensorById(id);

        return SensorResponseDTO.fromEntity(sensor);
    }

    // POST /api/sensors
    @PostMapping
    public ResponseEntity<SensorResponseDTO> createSensor(
            @Valid @RequestBody SensorRequestDTO request
    ) {

        Sensor createdSensor = sensorService.createSensor(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(SensorResponseDTO.fromEntity(createdSensor));
    }

    // PUT /api/sensors/{id}
    @PutMapping("/{id}")
    public SensorResponseDTO updateSensor(
            @PathVariable Long id,
            @Valid @RequestBody SensorRequestDTO request
    ) {

        Sensor updatedSensor = sensorService.updateSensor(id, request);

        return SensorResponseDTO.fromEntity(updatedSensor);
    }

    // DELETE /api/sensors/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSensor(@PathVariable Long id) {

        sensorService.deleteSensor(id);

        return ResponseEntity.noContent().build();
    }

    // GET /api/sensors/type/{type}
    @GetMapping("/type/{type}")
    public List<SensorResponseDTO> getSensorsByType(
            @PathVariable String type
    ) {

        return sensorService.getSensorsByType(type)
                .stream()
                .map(SensorResponseDTO::fromEntity)
                .toList();
    }

    // GET /api/sensors/status/{status}
    @GetMapping("/status/{status}")
    public List<SensorResponseDTO> getSensorsByStatus(
            @PathVariable String status
    ) {

        return sensorService.getSensorsByStatus(status)
                .stream()
                .map(SensorResponseDTO::fromEntity)
                .toList();
    }
}