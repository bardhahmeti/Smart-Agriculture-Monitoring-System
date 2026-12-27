package com.smartagriculture.backend.sensor;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class SensorFactoryTest {

        private final SensorFactory sensorFactory = new SensorFactory();

        // TEST 1: Temperature Sensor

        @Test
        void shouldCreateTemperatureSensor() {

                // Arrange
                SensorRequestDTO request = new SensorRequestDTO(
                                "Temperature Sensor 1",
                                "Temperature",
                                "Greenhouse A",
                                "Active");

                // Act
                Sensor sensor = sensorFactory.createSensor(request);

                // Assert
                assertNotNull(sensor);
                assertEquals("Temperature", sensor.getSensorType());
                assertEquals("Temperature Sensor 1", sensor.getName());
                assertEquals("Greenhouse A", sensor.getLocation());
        }

        // TEST 2: Air Humidity Sensor

        @Test
        void shouldCreateAirHumiditySensor() {

                // Arrange
                SensorRequestDTO request = new SensorRequestDTO(
                                "Humidity Sensor 1",
                                "Air Humidity",
                                "Greenhouse B",
                                "Active");

                // Act
                Sensor sensor = sensorFactory.createSensor(request);

                // Assert
                assertNotNull(sensor);
                assertEquals("Air Humidity", sensor.getSensorType());
                assertEquals("Humidity Sensor 1", sensor.getName());
                assertEquals("Greenhouse B", sensor.getLocation());
        }

        // TEST 3: Soil Moisture Sensor

        @Test
        void shouldCreateSoilMoistureSensor() {

                // Arrange
                SensorRequestDTO request = new SensorRequestDTO(
                                "Soil Moisture Sensor 1",
                                "Soil Moisture",
                                "Field A",
                                "Active");

                // Act
                Sensor sensor = sensorFactory.createSensor(request);

                // Assert
                assertNotNull(sensor);
                assertEquals("Soil Moisture", sensor.getSensorType());
                assertEquals("Soil Moisture Sensor 1", sensor.getName());
                assertEquals("Field A", sensor.getLocation());
        }

        // TEST 4: Water Level Sensor

        @Test
        void shouldCreateWaterLevelSensor() {

                // Arrange
                SensorRequestDTO request = new SensorRequestDTO(
                                "Water Level Sensor 1",
                                "Water Level",
                                "Water Tank A",
                                "Active");

                // Act
                Sensor sensor = sensorFactory.createSensor(request);

                // Assert
                assertNotNull(sensor);
                assertEquals("Water Level", sensor.getSensorType());
                assertEquals("Water Level Sensor 1", sensor.getName());
                assertEquals("Water Tank A", sensor.getLocation());
        }

        // TEST 5: Invalid Sensor Type

        @Test
        void shouldRejectInvalidSensorType() {

                // Arrange
                SensorRequestDTO request = new SensorRequestDTO(
                                "Unknown Sensor",
                                "Wind Speed",
                                "Field B",
                                "Active");

                // Act & Assert
                IllegalArgumentException exception = assertThrows(
                                IllegalArgumentException.class,
                                () -> sensorFactory.createSensor(request));

                assertEquals(
                                "Unsupported sensor type: Wind Speed",
                                exception.getMessage());
        }

        // TEST 6: Null Request

        @Test
        void shouldRejectNullRequest() {

                // Arrange
                SensorRequestDTO request = null;

                // Act & Assert
                IllegalArgumentException exception = assertThrows(
                                IllegalArgumentException.class,
                                () -> sensorFactory.createSensor(request));

                assertEquals(
                                "Sensor request cannot be null",
                                exception.getMessage());
        }
}