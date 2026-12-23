# C4 Container Diagram
## Smart Agriculture Monitoring System

### 1. Purpose

This document describes the main containers
of the Smart Agriculture Monitoring System.

The architecture follows a Modular Monolith
approach with Layered Architecture inside
the backend application.

The system consists of:

- Web Application
- Backend API
- PostgreSQL Database

An external Sensor Simulator submits
simulated environmental measurements.

---

## 2. C4 Container Diagram

```mermaid
flowchart TB

    Farmer["Farmer"]
    Admin["Administrator"]
    Simulator["Sensor Simulator"]

    subgraph System["Smart Agriculture Monitoring System"]

        Frontend["Web Application<br/>HTML, CSS, JavaScript"]

        Backend["Backend API<br/>Java, Spring Boot<br/>Modular Monolith"]

        Database[("PostgreSQL Database")]

        Frontend -->|"HTTPS / REST API"| Backend

        Backend -->|"SQL / Spring Data JPA"| Database

    end

    Farmer -->|"Uses"| Frontend

    Admin -->|"Uses"| Frontend

    Simulator -->|"HTTP / REST<br/>Sensor Measurements"| Backend
```

---

## 3. Container Responsibilities

### 3.1 Web Application

Technology:
- HTML
- CSS
- JavaScript

Responsibilities:
- Display environmental measurements.
- Display active alerts.
- Display historical measurements.
- Generate and display reports.
- Provide user interaction.

The Web Application communicates with
the Backend API through HTTP requests.

### 3.2 Backend API

Technology:
- Java
- Spring Boot
- Spring Data JPA
- Hibernate

Responsibilities:
- User authentication and authorization.
- Sensor management.
- Measurement processing.
- Alert generation.
- Report generation.
- Business rule validation.

The Backend API follows a Modular Monolith
architecture with internal modules.

Planned modules:
- User Management
- Sensor Management
- Measurement Management
- Alert Management
- Reporting

Each module will follow appropriate
layered design principles.

### 3.3 PostgreSQL Database

Technology:
- PostgreSQL

Responsibilities:
- Store users and roles.
- Store registered sensors.
- Store measurements.
- Store alerts.
- Store alert thresholds.

The database is accessed through
the Backend API.

The Web Application does not
communicate directly with PostgreSQL.

---

## 4. External System

### Sensor Simulator

The Sensor Simulator represents an external
client that sends simulated measurements.

It communicates with the Backend API
through REST endpoints.

Supported measurement types:
- Temperature
- Air Humidity
- Soil Moisture
- Water Level

Real IoT device integration is outside
the initial prototype scope.

---

## 5. Architectural Style

### Modular Monolith

The Backend API will be deployed as
a single application.

Business capabilities will be separated
into internal modules.

Benefits:
- Simpler deployment.
- Lower operational complexity.
- Clear separation of responsibilities.
- Easier testing and debugging.

Trade-offs:
- Modules share the same deployment lifecycle.
- Independent module scaling is limited.
- Poor module boundaries can increase coupling.

### Layered Architecture

The backend will contain:

1. Controller Layer
2. Service Layer
3. Repository Layer
4