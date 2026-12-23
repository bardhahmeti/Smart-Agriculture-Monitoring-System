# C4 System Context Diagram
## Smart Agriculture Monitoring System

### 1. Purpose

This diagram represents the highest-level view
of the Smart Agriculture Monitoring System.

It identifies the system boundary, primary users,
external systems, and their interactions.

### 2. System Context

```mermaid
flowchart LR

    Farmer["Farmer"]
    Admin["Administrator"]
    Simulator["Sensor Simulator"]

    System["Smart Agriculture Monitoring System"]

    Farmer -->|"View measurements, alerts and reports"| System

    Admin -->|"Manage users, sensors and thresholds"| System

    Simulator -->|"Submit simulated sensor measurements"| System
```

### 3. Actors and External Systems

#### Farmer

The Farmer is the primary user of the application.

Responsibilities:
- Monitor environmental conditions.
- View sensor measurements.
- Review active alerts.
- Access historical data.
- Generate statistical reports.

#### Administrator

The Administrator manages the system.

Responsibilities:
- Manage users and roles.
- Register and configure sensors.
- Configure alert thresholds.
- Monitor application status.

#### Sensor Simulator

The Sensor Simulator represents an external
client that submits simulated measurements.

It supports:
- Temperature measurements.
- Air humidity measurements.
- Soil moisture measurements.
- Water level measurements.

The initial prototype does not require
physical IoT hardware.

### 4. System Boundary

The Smart Agriculture Monitoring System is
responsible for:

- User authentication and authorization.
- Sensor management.
- Measurement processing.
- Alert generation.
- Historical data management.
- Report generation.

The following are outside the initial scope:

- Physical sensor hardware integration.
- Automated irrigation control.
- External weather service integration.
- Cloud-based IoT device management.

### 5. Architectural Relevance

The system context supports the following
quality attribute scenarios:

- QAS-01: Performance
- QAS-02: Reliability
- QAS-03: Maintainability

Detailed architectural decisions will be
represented in the C4 Container Diagram
and Architectural Decision Records.