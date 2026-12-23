# ADR-001: Adopt Modular Monolith Architecture

## Status

Accepted - Planned for implementation

## Context

The Smart Agriculture Monitoring System must support
multiple business capabilities:

- User Management
- Sensor Management
- Measurement Management
- Alert Management
- Reporting

The system must provide reliable measurement processing,
acceptable API performance, and maintainable code.

The project is initially developed as an academic prototype.

There is currently no requirement for independent
deployment or scaling of individual business modules.

The architectural decision must balance:

- Reliability
- Performance
- Maintainability
- Implementation complexity
- Operational cost

## Decision

The backend will use a Modular Monolith architecture.

The application will be deployed as a single
Spring Boot application.

Business functionality will be organized into
separate internal modules.

Planned modules:

1. User Management
2. Sensor Management
3. Measurement Management
4. Alert Management
5. Reporting

Each module will have clearly defined responsibilities.

Layered Architecture will be used within the backend
to separate HTTP handling, business logic,
and persistence concerns.

## Alternatives Considered

### Alternative 1: Microservices

Each business capability could be deployed
as an independent service.

Advantages:
- Independent deployment.
- Independent scaling.
- Better isolation of some service failures.

Disadvantages:
- Distributed communication complexity.
- More complex data consistency.
- Higher infrastructure requirements.
- Increased monitoring and deployment overhead.

### Alternative 2: Traditional Monolith

All functionality could be implemented
inside a single application without
explicit business module boundaries.

Advantages:
- Simple initial implementation.
- Minimal architectural overhead.

Disadvantages:
- Higher risk of tight coupling.
- Difficult maintenance as the system grows.
- Unclear business responsibilities.

## Rationale

Modular Monolith was selected because it
provides a balance between simplicity
and maintainability.

The application does not currently require
independent deployment of business modules.

Internal communication avoids additional
network calls between services.

Explicit module boundaries support
future architectural evolution.

## Consequences

### Positive Consequences

- Simpler deployment.
- Easier local development.
- Lower operational complexity.
- Clear separation of business responsibilities.
- Easier debugging and integration testing.

### Negative Consequences

- Shared deployment lifecycle.
- Limited independent scaling.
- A process-level failure affects all modules.
- Module boundaries require enforcement.

## Quality Attribute Alignment

### QAS-01: Performance

In-process communication avoids
inter-service network overhead.

The API must still satisfy the defined
response-time requirement under testing.

### QAS-02: Reliability

The architecture avoids some distributed
communication failure modes.

However, database and application failures
must still be handled explicitly.

### QAS-03: Maintainability

Business capabilities are organized
into separate modules.

Changes should remain localized
to the relevant module.

## Verification

The decision will be evaluated through:

1. Architecture and dependency review.
2. Automated unit and integration tests.
3. Performance testing against QAS-01.
4. Database failure testing against QAS-02.
5. Sensor extension testing against QAS-03.

The architecture must be reviewed if
independent scaling or deployment becomes
a measurable requirement.

## Related Documentation

- docs/architecture/c4-container.md
- docs/architecture/c4-component.md
- docs/architecture/architectural-style-justification.md
- docs/architecture/architectural-tradeoffs.md
- docs/quality-attributes/quality-attribute-scenarios.md