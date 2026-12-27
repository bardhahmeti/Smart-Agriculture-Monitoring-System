package com.smartagriculture.backend.sensor;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SensorRepository extends JpaRepository<Sensor, Long> {

    List<Sensor> findBySensorType(String sensorType);

    List<Sensor> findByStatus(String status);

    List<Sensor> findByLocation(String location);
}
