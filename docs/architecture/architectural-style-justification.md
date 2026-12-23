# Smart Agriculture Monitoring System
## Architectural Style Justification

### 1. Introduction

The Smart Agriculture Monitoring System is designed
using a combination of architectural approaches:

1. Modular Monolith
2. Layered Architecture
3. Internal Event-Driven Communication

These approaches were selected based on the
functional requirements, quality attributes,
project scope, and expected system evolution.

The architecture is planned and will be
validated during implementation and testing.

---

## 2. Modular Monolith Architecture

### 2.1 Description

A Modular Monolith is an application deployed
as a single unit while maintaining clear
boundaries between internal business modules.

The planned modules are:

- User Management
- Sensor Management
- Measurement Management
- Alert Management
- Reporting

### 2.2 Reasons for Selection

The project does not initially require
independent deployment or scaling of modules.

A Modular Monolith provides:

- Simpler deployment.
- Lower infrastructure complexity.
- Easier local development.
- Simplified debugging.
- Clear internal module boundaries.

### 2.3 Quality Attribute Alignment

Maintainability:
Business capabilities can be organized
into separate modules.

Reliability:
Local calls reduce network-related
failure points between modules.

Performance:
In-process communication avoids
additional inter-service network latency.

### 2.4 Trade-offs

- All modules share the deployment lifecycle.
- Independent module scaling is limited.
- A process-level failure can affect the
  entire backend application.
- Poorly enforced boundaries may create
  tight coupling between modules.

### 2.5 Alternative: Microservices

Microservices would allow independent
deployment and scaling of services.

However, they introduce additional concerns:

- Network communication.
- Distributed data consistency.
- Service discovery.
- More complex deployment.
- Distributed observability.
- Higher operational overhead.

For the current prototype, these costs
are not justified by the requirements.

---

## 3. Layered Architecture

### 3.1 Description

Layered Architecture separates the application
into components with distinct responsibilities.

The backend contains:

1. Controller Layer
2. Service Layer
3. Repository Layer
4. Database Layer

### 3.2 Reasons for Selection

Layered Architecture provides:

- Separation of concerns.
- Clear dependency relationships.
- Easier unit testing.
- Improved code organization.
- Better maintainability.

### 3.3 Quality Attribute Alignment

Maintainability:
Changes in HTTP request handling should
not require changes to persistence logic.

Testability:
Business logic can be tested independently
by mocking repository dependencies.

Reliability:
Centralized business logic and transaction
management support consistent data handling.

### 3.4 Trade-offs

- Additional abstraction may increase code size.
- Excessive layering may create unnecessary complexity.
- Poor design may produce tightly coupled services.
- Some operations may require multiple layer transitions.

### 3.5 Alternative: Hexagonal Architecture

Hexagonal Architecture separates domain logic
from infrastructure using ports and adapters.

It can provide stronger dependency boundaries
and easier replacement of external integrations.

However, it introduces additional interfaces
and abstractions.

Layered Architecture was selected because
it provides sufficient separation for the
initial project scope with less complexity.

---

## 4. Internal Event-Driven Communication

### 4.1 Description

Event-driven communication allows components
to react to events without direct coordination
from the event producer.

The system will use events for alert processing.

Example:

1. A measurement is received.
2. The measurement is validated.
3. The measurement is stored.
4. A MeasurementCreatedEvent is published.
5. An alert listener receives the event.
6. Alert thresholds are evaluated.
7. An alert is created when necessary.

### 4.2 Reasons for Selection

Internal event-driven communication provides:

- Reduced direct coupling.
- Separation of measurement and alert logic.
- Easier addition of future event consumers.
- Better extensibility.

### 4.3 Quality Attribute Alignment

Maintainability:
Additional event consumers can be introduced
without directly modifying measurement logic.

Reliability:
Event handling behavior can be tested
independently.

However, internal events alone do not
guarantee reliable event delivery.

### 4.4 Trade-offs

- Event flows may be harder to trace.
- Error handling requires careful design.
- Asynchronous processing may introduce delays.
- Event delivery can fail without durable storage.

### 4.5 Alternative: Direct Service Calls

A direct call from MeasurementService
to AlertService would be simpler.

Advantages:
- Easier execution tracing.
- Simpler error handling.
- Straightforward transactional behavior.

Disadvantages:
- Stronger direct coupling.
- Additional consumers require coordination.

Internal events were selected to demonstrate
event-driven design and extensibility.

The transaction and event-delivery semantics
will be defined during implementation.

---

## 5. Quality Attribute Traceability

| Quality Attribute | Scenario | Architectural Support |
|------------------|----------|-----------------------|
| Reliability | QAS-02 | Transactions, error handling, monitoring |
| Performance | QAS-01 | In-process communication, efficient queries |
| Maintainability | QAS-03 | Modular boundaries, layering, Factory Pattern |

The architectural decisions will be validated
against the measurable scenarios.

---

## 6. Architectural Risks

### Risk 1: Database Availability

A single PostgreSQL database can become
a single point of failure.

Mitigation:
- Health checks.
- Controlled error responses.
- Database recovery testing.

### Risk 2: Event Delivery

Internal event processing may fail
without durable event persistence.

Mitigation:
- Explicit transaction boundaries.
- Event listener testing.
- Logging and error handling.

Future improvement:
- Transactional Outbox Pattern.

### Risk 3: Module Coupling

Modules may become tightly coupled
if boundaries are not enforced.

Mitigation:
- Clear module responsibilities.
- Dependency injection.
- Automated tests.
- Architectural dependency checks.

### Risk 4: Scaling Limitations

The monolithic backend cannot independently
scale individual business modules.

Mitigation:
- Optimize database queries.
- Measure performance.
- Consider service extraction only if
  measurable scaling requirements justify it.

---

## 7. Conclusion

The selected architecture balances
maintainability, reliability, performance,
and implementation complexity.

Modular Monolith provides manageable
deployment and internal modularity.

Layered Architecture provides clear
separation of responsibilities.

Internal Event-Driven Communication
supports extensible alert processing.

The architecture will be evaluated using
the defined Quality Attribute Scenarios
and documented through ADRs.