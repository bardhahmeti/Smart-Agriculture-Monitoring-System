# ADR-004: Adopt Factory and Observer Design Patterns

## Status

Accepted - Planned for implementation

## Context

The Smart Agriculture Monitoring System supports
multiple agricultural sensor types.

Supported sensor types include:

- Temperature
- Air Humidity
- Soil Moisture
- Water Level

The system must create and manage sensors
without spreading sensor-specific creation
logic across multiple components.

The system must also react when
new measurements are recorded.

These requirements introduce two concerns:

1. Sensor object creation.
2. Measurement event notification.

The architecture should support
maintainability and extensibility
without unnecessary coupling.

## Decision

Two design patterns will be adopted:

1. Factory Pattern for sensor creation.
2. Observer Pattern for measurement event handling.

---

## 1. Factory Pattern

### Problem

Different sensor types may require
different initialization or validation rules.

Creating sensor objects directly
inside controllers or services
could duplicate construction logic.

### Decision

A SensorFactory component will be responsible
for creating sensor-specific objects.

Planned sensor types:

- TemperatureSensor
- HumiditySensor
- SoilMoistureSensor
- WaterLevelSensor

The factory will select the appropriate
sensor implementation based on sensor type.

### Alternative: Direct Object Creation

Controllers or services could directly
instantiate sensor classes.

Advantages:
- Simple for a small number of sensor types.
- No additional factory abstraction.

Disadvantages:
- Construction logic may be duplicated.
- Business components may depend on
  concrete sensor implementations.
- Adding sensor types may require
  changes in multiple locations.

### Rationale

Factory Pattern centralizes sensor
creation responsibilities.

It reduces duplication and provides
a controlled extension point for
additional sensor types.

### Consequences

Positive:
- Centralized creation logic.
- Reduced duplication.
- Improved testability.
- Clear sensor construction responsibilities.

Negative:
- Additional abstraction.
- The factory may require modification
  when new sensor types are introduced.
- Excessive subclasses may complicate
  a simple sensor data model.

---

## 2. Observer Pattern

### Problem

When a new measurement is recorded,
the system must evaluate alert thresholds.

Directly coupling MeasurementService
to AlertService would introduce
a dependency between business modules.

### Decision

Observer-style notification will be
implemented using Spring Application Events.

Planned components:

- MeasurementCreatedEvent
- MeasurementEventPublisher
- AlertEventListener
- AlertService

The measurement processing module
will publish an event.

The alert listener will react
to the event and evaluate thresholds.

### Alternative: Direct Service Invocation

MeasurementService could invoke
AlertService directly.

Advantages:
- Simple control flow.
- Easier debugging.
- Direct error propagation.

Disadvantages:
- Stronger direct coupling.
- Additional consumers require
  explicit coordination.

### Rationale

Observer Pattern supports event-based
notification and reduces direct coupling
between measurement and alert modules.

It also supports future event consumers
such as audit logging or analytics.

### Consequences

Positive:
- Reduced direct dependencies.
- Clear separation of responsibilities.
- Easier addition of event consumers.
- Supports internal event-driven design.

Negative:
- Event flow is less explicit.
- Error handling requires careful design.
- Internal events are not durable.
- Event processing behavior depends
  on transaction and listener configuration.

---

## 3. Quality Attribute Alignment

### QAS-01: Performance

Factory Pattern centralizes creation
without requiring network communication.

Internal event notification avoids
external message broker overhead.

Performance must still be verified
through the defined API tests.

### QAS-02: Reliability

Observer-based alert processing must
handle failures explicitly.

The system must not report false
measurement persistence success.

Internal events do not guarantee
durable event delivery.

### QAS-03: Maintainability

Factory Pattern provides a central
location for sensor creation.

Observer Pattern allows additional
event consumers without directly
modifying MeasurementService.

New sensor types must not require
changes to unrelated modules.

---

## 4. Verification

### Factory Pattern Tests

1. Verify creation of each supported sensor type.
2. Verify invalid sensor types are rejected.
3. Verify sensor-specific configuration.
4. Add a new sensor type and evaluate
   which components require modification.
5. Verify existing sensor tests still pass.

### Observer Pattern Tests

1. Verify an event is published
   after a valid measurement is recorded.
2. Verify the alert listener receives
   the expected event.
3. Verify threshold violations
   generate alerts.
4. Verify normal measurements
   do not generate alerts.
5. Verify rolled-back transactions
   do not trigger alert processing.

---

## 5. Architectural Risks

### Risk 1: Factory Complexity

A factory may become unnecessarily
complex if sensor types only differ
by metadata.

Mitigation:
Evaluate whether distinct sensor
implementations are justified.

### Risk 2: Event Delivery Failure

An application crash may interrupt
event processing.

Mitigation:
Document delivery limitations,
test listener behavior, and consider
durable event processing if required.

### Risk 3: Hidden Dependencies

Event-driven communication may make
component interactions harder to trace.

Mitigation:
Use structured logging,
clear event names, and integration tests.

---

## 6. Related Documentation

- docs/adr/ADR-002-event-driven-communication.md
- docs/architecture/c4-component.md
- docs/architecture/architectural-style-justification.md
- docs/quality-attributes/quality-attribute-scenarios.md