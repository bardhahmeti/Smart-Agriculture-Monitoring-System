package com.smartagriculture.backend.measurement;

import com.smartagriculture.backend.sensor.Sensor;
import com.smartagriculture.backend.sensor.SensorService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import java.util.List;

class MeasurementServiceTest {

        @Mock
        private MeasurementRepository measurementRepository;

        @Mock
        private SensorService sensorService;

        private MeasurementService measurementService;

        @BeforeEach
        void setUp() {
                MockitoAnnotations.openMocks(this);

                measurementService = new MeasurementService(
                                measurementRepository,
                                sensorService);
        }

        @Test
        void shouldCreateValidTemperatureMeasurement() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor 1",
                                "Temperature",
                                "Greenhouse A");

                MeasurementRequestDTO request = new MeasurementRequestDTO(
                                1L,
                                24.5,
                                LocalDateTime.now());

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                when(measurementRepository.save(any(Measurement.class)))
                                .thenAnswer(invocation -> invocation.getArgument(0));

                // Act
                MeasurementResponseDTO response = measurementService.createMeasurement(request);

                // Assert
                assertNotNull(response);
                assertEquals(24.5, response.value());
                assertEquals("Temperature", response.sensorType());
                assertEquals("°C", response.unit());

                verify(measurementRepository, times(1))
                                .save(any(Measurement.class));
        }

        @Test
        void shouldRejectTemperatureAboveMaximum() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                MeasurementRequestDTO request = new MeasurementRequestDTO(1L, 85.0, LocalDateTime.now());

                // Act & Assert
                IllegalArgumentException exception = assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.createMeasurement(request));

                assertEquals(
                                "Temperature must be between -50 and 70 °C",
                                exception.getMessage());

                verify(measurementRepository, never()).save(any());
        }

        @Test
        void shouldRejectTemperatureBelowMinimum() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                MeasurementRequestDTO request = new MeasurementRequestDTO(1L, -60.0, LocalDateTime.now());

                // Act & Assert
                assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.createMeasurement(request));

                verify(measurementRepository, never()).save(any());
        }

        @Test
        void shouldRejectHumidityAboveMaximum() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Humidity Sensor",
                                "Air Humidity",
                                "Greenhouse B");

                when(sensorService.getSensorById(2L))
                                .thenReturn(sensor);

                MeasurementRequestDTO request = new MeasurementRequestDTO(2L, 120.0, LocalDateTime.now());

                // Act & Assert
                assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.createMeasurement(request));

                verify(measurementRepository, never()).save(any());
        }

        @Test
        void shouldRejectNegativeSoilMoisture() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Soil Moisture Sensor",
                                "Soil Moisture",
                                "Field A");

                when(sensorService.getSensorById(3L))
                                .thenReturn(sensor);

                MeasurementRequestDTO request = new MeasurementRequestDTO(3L, -5.0, LocalDateTime.now());

                // Act & Assert
                assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.createMeasurement(request));

                verify(measurementRepository, never()).save(any());
        }

        @Test
        void shouldRejectNullMeasurementValue() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                MeasurementRequestDTO request = new MeasurementRequestDTO(1L, null, LocalDateTime.now());

                // Act & Assert
                assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.createMeasurement(request));

                verify(measurementRepository, never()).save(any());
        }

        @Test
        void shouldAcceptTemperatureAtMaximumBoundary() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");

                sensor.setId(1L);

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                when(measurementRepository.save(any(Measurement.class)))
                                .thenAnswer(invocation -> invocation.getArgument(0));

                MeasurementRequestDTO request = new MeasurementRequestDTO(1L, 70.0, LocalDateTime.now());

                // Act
                MeasurementResponseDTO response = measurementService.createMeasurement(request);

                // Assert
                assertNotNull(response);
                assertEquals(70.0, response.value());

                verify(measurementRepository, times(1))
                                .save(any(Measurement.class));
        }

        @Test
        void shouldGetAllMeasurements() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");
                sensor.setId(1L);

                Measurement measurement = new Measurement(
                                sensor,
                                24.5,
                                LocalDateTime.now());

                when(measurementRepository.findAllByOrderByMeasuredAtDesc())
                                .thenReturn(List.of(measurement));

                // Act
                List<MeasurementResponseDTO> result = measurementService.getAllMeasurements();

                // Assert
                assertEquals(1, result.size());
                assertEquals(24.5, result.get(0).value());

                verify(measurementRepository)
                                .findAllByOrderByMeasuredAtDesc();
        }

        @Test
        void shouldGetMeasurementsBySensor() {

                // Arrange
                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");
                sensor.setId(1L);

                Measurement measurement = new Measurement(
                                sensor,
                                26.0,
                                LocalDateTime.now());

                when(sensorService.getSensorById(1L))
                                .thenReturn(sensor);

                when(measurementRepository
                                .findBySensorIdOrderByMeasuredAtDesc(1L))
                                .thenReturn(List.of(measurement));

                // Act
                List<MeasurementResponseDTO> result = measurementService.getMeasurementsBySensor(1L);

                // Assert
                assertEquals(1, result.size());
                assertEquals(1L, result.get(0).sensorId());
                assertEquals(26.0, result.get(0).value());

                verify(measurementRepository)
                                .findBySensorIdOrderByMeasuredAtDesc(1L);
        }

        @Test
        void shouldGetMeasurementsByPeriod() {

                // Arrange
                LocalDateTime start = LocalDateTime.of(2026, 12, 27, 0, 0);

                LocalDateTime end = LocalDateTime.of(2026, 12, 28, 0, 0);

                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");
                sensor.setId(1L);

                Measurement measurement = new Measurement(
                                sensor,
                                25.0,
                                LocalDateTime.of(2026, 12, 27, 12, 0));

                when(measurementRepository.findByMeasuredAtBetween(start, end))
                                .thenReturn(List.of(measurement));

                // Act
                List<MeasurementResponseDTO> result = measurementService.getMeasurementsByPeriod(start, end);

                // Assert
                assertEquals(1, result.size());
                assertEquals(25.0, result.get(0).value());

                verify(measurementRepository)
                                .findByMeasuredAtBetween(start, end);
        }

        @Test
        void shouldGetMeasurementsBySensorAndPeriod() {

                // Arrange
                Long sensorId = 1L;

                LocalDateTime start = LocalDateTime.of(2026, 12, 27, 0, 0);

                LocalDateTime end = LocalDateTime.of(2026, 12, 28, 0, 0);

                Sensor sensor = new Sensor(
                                "Temperature Sensor",
                                "Temperature",
                                "Greenhouse A");
                sensor.setId(sensorId);

                Measurement measurement = new Measurement(
                                sensor,
                                28.0,
                                LocalDateTime.of(2026, 12, 27, 14, 0));

                when(sensorService.getSensorById(sensorId))
                                .thenReturn(sensor);

                when(measurementRepository
                                .findBySensorIdAndMeasuredAtBetween(sensorId, start, end))
                                .thenReturn(List.of(measurement));

                // Act
                List<MeasurementResponseDTO> result = measurementService.getMeasurementsBySensorAndPeriod(
                                sensorId,
                                start,
                                end);

                // Assert
                assertEquals(1, result.size());
                assertEquals(sensorId, result.get(0).sensorId());
                assertEquals(28.0, result.get(0).value());

                verify(measurementRepository)
                                .findBySensorIdAndMeasuredAtBetween(sensorId, start, end);
        }

        @Test
        void shouldRejectInvalidDatePeriod() {

                // Arrange
                LocalDateTime start = LocalDateTime.of(2026, 12, 28, 0, 0);

                LocalDateTime end = LocalDateTime.of(2026, 12, 27, 0, 0);

                // Act & Assert
                IllegalArgumentException exception = assertThrows(
                                IllegalArgumentException.class,
                                () -> measurementService.getMeasurementsByPeriod(start, end));

                assertEquals(
                                "Start date must be before end date",
                                exception.getMessage());

                verify(measurementRepository, never())
                                .findByMeasuredAtBetween(any(), any());
        }
}