# ADR-002: Internal Event-Driven Communication

## Status

Accepted - Planned for implementation

## Context

The Smart Agriculture Monitoring System receives
environmental measurements from simulated sensors.

Each measurement must be validated and stored.

After a measurement is recorded, the system
must evaluate configured alert thresholds.

The measurement processing module and
alert management module have separate responsibilities.

A direct dependency between these modules
could increase coupling as the system evolves.

The architectural decision must consider:

- Maintainability
- Reliability
- Performance
- Implementation complexity
- Event processing behavior

## Decision

The system will use internal event-driven
communication for measurement alert processing.

When a valid measurement is stored,
the Measurement Service will publish
a MeasurementCreatedEvent.

An Alert Event Listener will receive
the event and invoke the alert processing logic.

The initial implementation will use
Spring application events.

No external message broker is required
for the initial prototype.

### Planned Event Flow

1. Sensor Simulator submits a measurement.
2. MeasurementController receives the request.
3. MeasurementService validates the measurement.
4. MeasurementRepository stores the measurement.
5. MeasurementCreatedEvent is published.
6. AlertEventListener processes the event.
7. AlertService evaluates configured thresholds.
8. AlertRepository stores an alert if required.

## Alternatives Considered

### Alternative 1: Direct Service Calls

MeasurementService directly invokes AlertService.

Advantages:
- Simple implementation.
- Clear execution flow.
- Easier debugging.
- Straightforward error propagation.

Disadvantages:
- Direct coupling between modules.
- Additional consumers require coordination.
- MeasurementService depends on alert processing.

### Alternative 2: External Message Broker

Use a distributed message broker
such as RabbitMQ or Apache Kafka.

Advantages:
- Independent event consumers.
- Potential durable event delivery.
- Support for distributed processing.
- Better scalability for high event volumes.

Disadvantages:
- Additional infrastructure.
- More complex deployment.
- Operational monitoring requirements.
- Retry and duplicate handling complexity.

## Rationale

Internal application events provide
a practical balance between modularity
and implementation complexity.

They allow measurement processing
and alert handling to remain separated.

The approach also demonstrates
event-driven design without introducing
distributed infrastructure.

## Event Processing Semantics

The initial implementation will use
Spring application events with explicit
transaction boundaries.

Alert processing will occur after the
measurement transaction commits successfully.

Spring's TransactionalEventListener
with AFTER_COMMIT phase is a possible
implementation mechanism.

The initial design does not guarantee
durable event delivery.

If the application crashes after the
measurement commit but before alert processing,
the event may be lost.

This limitation will be documented
and considered during reliability testing.

## Consequences

### Positive Consequences

- Reduced direct coupling.
- Separation of responsibilities.
- Easier addition of future event consumers.
- Clear event-based extension points.
- No external broker infrastructure.

### Negative Consequences

- Event flow is less explicit.
- Debugging may require event tracing.
- Internal events are not durable.
- Failure handling requires careful design.
- Alert processing may not complete
  if the application terminates unexpectedly.

## Quality Attribute Alignment

### QAS-01: Performance

Internal events avoid external
network communication overhead.

The implementation must still satisfy
the defined API response-time requirements.

### QAS-02: Reliability

Measurement persistence must not
report false success.

Event processing failures must be
logged and handled explicitly.

The initial design does not guarantee
that every committed measurement
will produce an alert after a crash.

### QAS-03: Maintainability

Additional event consumers can be
introduced without directly modifying
MeasurementService.

The alert module remains responsible
for threshold evaluation.

## Verification

The decision will be evaluated through:

1. Unit tests for event publication.
2. Tests for threshold evaluation.
3. Integration tests for event handling.
4. Tests verifying that invalid
   measurements do not publish events.
5. Tests verifying that rolled-back
   transactions do not trigger alert processing.
6. Logging verification for event failures.

## Future Improvements

If guaranteed event delivery becomes
a requirement, the system may adopt:

- Transactional Outbox Pattern.
- Durable message broker.
- Retry mechanisms.
- Idempotent event consumers.

These mechanisms are not included
in the initial prototype.

## Related Documentation

- docs/architecture/c4-component.md
- docs/architecture/architectural-style-justification.md
- docs/architecture/architectural-tradeoffs.md
- docs/quality-attributes/quality-attribute-scenarios.md