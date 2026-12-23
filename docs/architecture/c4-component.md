# C4 Component Diagram
## Smart Agriculture Monitoring System

### 1. Purpose

This document describes the internal components
of the Spring Boot Backend API.

The backend follows a Modular Monolith architecture
with layered organization and internal event-driven
communication.

This is a planned architecture. Components will be
implemented and validated during development.

---

## 2. Component Diagram

```mermaid
flowchart TB

    Client["Web Application / Sensor Simulator"]

    subgraph Backend["Spring Boot Backend API"]

        subgraph Controller["Controller Layer"]
            SensorController["Sensor Controller"]
            MeasurementController["Measurement Controller"]
            AlertController["Alert Controller"]
            ReportController["Report Controller"]
        end

        subgraph Service["Service Layer"]
            SensorService["Sensor Service"]
            MeasurementService["Measurement Service"]
            AlertService["Alert Service"]
            ReportService["Report Service"]
        end

        subgraph Patterns["Design Patterns and Events"]
            SensorFactory["Sensor Factory"]
            EventPublisher["Measurement Event Publisher"]
            AlertObserver["Alert Event Listener"]
            ReportStrategy["Report Strategy"]
        end

        subgraph Repository["Repository Layer"]
            SensorRepository["Sensor Repository"]
            MeasurementRepository["Measurement Repository"]
            AlertRepository["Alert Repository"]
        end

    end

    Database[("PostgreSQL Database")]

    Client --> SensorController
    Client --> MeasurementController
    Client --> AlertController
    Client --> ReportController

    SensorController --> SensorService
    MeasurementController --> MeasurementService
    AlertController --> AlertService
    ReportController --> ReportService

    SensorService --> SensorFactory
    SensorService --> SensorRepository

    