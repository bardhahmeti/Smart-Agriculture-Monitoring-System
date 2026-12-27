package com.smartagriculture.backend.measurement;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MeasurementRepository
        extends JpaRepository<Measurement, Long> {

    // Find measurements for a specific sensor
    List<Measurement> findBySensorId(Long sensorId);

    // Find measurements ordered by newest first
    List<Measurement> findAllByOrderByMeasuredAtDesc();

    // Find measurements for a sensor ordered by newest first
    List<Measurement> findBySensorIdOrderByMeasuredAtDesc(Long sensorId);

    // Find measurements within a time period
    List<Measurement> findByMeasuredAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    // Find measurements for a sensor within a time period
    List<Measurement> findBySensorIdAndMeasuredAtBetween(
            Long sensorId,
            LocalDateTime start,
            LocalDateTime end
    );
}