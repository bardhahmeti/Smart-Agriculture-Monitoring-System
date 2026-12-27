package com.smartagriculture.backend.sensor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SensorService {

    private final SensorRepository sensorRepository;
    private final SensorFactory sensorFactory;

    public SensorService(
            SensorRepository sensorRepository,
            SensorFactory sensorFactory) {
        this.sensorRepository = sensorRepository;
        this.sensorFactory = sensorFactory;
    }

    // Retrieve all sensors
    public List<Sensor> getAllSensors() {
        return sensorRepository.findAll();
    }

    // Retrieve sensor by ID
    public Sensor getSensorById(Long id) {
        return sensorRepository.findById(id)
                .orElseThrow(() -> new SensorNotFoundException(id));
    }

    // Create sensor
    @Transactional
    public Sensor createSensor(SensorRequestDTO request) {

        Sensor sensor = sensorFactory.createSensor(request);

        sensor.setStatus(
                request.status() == null ? "Active" : request.status());

        return sensorRepository.save(sensor);
    }

    // Update sensor
    @Transactional
    public Sensor updateSensor(Long id, SensorRequestDTO request) {

        Sensor existingSensor = getSensorById(id);

        existingSensor.setName(request.name());
        existingSensor.setSensorType(request.sensorType());
        existingSensor.setLocation(request.location());

        existingSensor.setStatus(
                request.status() == null
                        ? existingSensor.getStatus()
                        : request.status());

        return sensorRepository.save(existingSensor);
    }

    // Delete sensor
    @Transactional
    public void deleteSensor(Long id) {

        Sensor sensor = getSensorById(id);

        sensorRepository.delete(sensor);
    }

    // Filter by sensor type
    public List<Sensor> getSensorsByType(String sensorType) {
        return sensorRepository.findBySensorType(sensorType);
    }

    // Filter by status
    public List<Sensor> getSensorsByStatus(String status) {
        return sensorRepository.findByStatus(status);
    }

    // Filter by location
    public List<Sensor> getSensorsByLocation(String location) {
        return sensorRepository.findByLocation(location);
    }
}