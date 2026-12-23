# Smart Agriculture Monitoring System
## Architectural Trade-offs Analysis

### 1. Purpose

This document evaluates the main architectural
alternatives considered for the Smart Agriculture
Monitoring System.

The analysis focuses on:

- Reliability
- Performance
- Maintainability
- Implementation complexity
- Operational cost

The comparisons represent design expectations.
They will be validated during implementation.

---

## 2. Modular Monolith vs Microservices

### Option A: Modular Monolith

A single deployable backend with separate
internal business modules.

Advantages:
- Simple deployment.
- Lower operational complexity.
- In-process communication.
- Easier debugging and local testing.
- No distributed transactions between modules.

Disadvantages:
- Shared deployment lifecycle.
- Limited independent scaling.
- A backend process failure affects all modules.
- Module boundaries require discipline.

### Option B: Microservices

Independent services for:

- User Management
- Sensor Management
- Measurement Management
- Alert Management
- Reporting

Advantages:
- Independent deployment.
- Independent scaling.
- Greater technology flexibility.
- Better isolation of some service failures.

Disadvantages:
- Distributed communication failures.
- More complex data consistency.
- Higher infrastructure overhead.
- More complex monitoring and debugging.
- Additional deployment complexity.

### Decision

Selected: Modular Monolith

Reason:
The initial project does not require
independent service deployment or scaling.

The Modular Monolith provides sufficient
modularity with lower operational complexity.

### Quality Attribute Impact

- Performance: Avoids inter-service network calls.
- Reliability: Avoids some distributed failure modes.
- Maintainability: Supports modular organization.
- Scalability: Less flexible than Microservices.

---

## 3. Layered vs Hexagonal Architecture

### Option A: Layered Architecture

Components are organized into:

- Controller Layer
- Service Layer
- Repository Layer
- Database Layer

Advantages:
- Familiar organization.
- Clear separation of responsibilities.
- Straightforward Spring Boot implementation.
- Simple testing of service logic.

Disadvantages:
- Domain logic may become coupled to frameworks.
- Poor design may produce large service classes.
- Strict layering can introduce unnecessary indirection.

### Option B: Hexagonal Architecture

Domain logic is separated from infrastructure
through ports and adapters.

Advantages:
- Strong dependency boundaries.
- Easier replacement of external systems.
- Improved domain isolation.
- Supports independent domain testing.

Disadvantages:
- More interfaces and abstractions.
- Additional initial design effort.
- May be excessive for a small prototype.

### Decision

Selected: Layered Architecture

Reason:
The initial project has a manageable domain
and a known Spring Boot technology stack.

Layered Architecture provides sufficient
separation without unnecessary complexity.

### Quality Attribute Impact

- Maintainability: Clear responsibility separation.
- Testability: Services can be tested using mocks.
- Performance: Additional layers introduce
  small in-process overhead.

---

## 4. Internal Events vs Direct Service Calls

### Option A: Internal Event-Driven Communication

Measurement processing publishes an event
that is consumed by an alert listener.

Advantages:
- Reduced direct coupling.
- Easier addition of event consumers.
- Separation of measurement and alert concerns.

Disadvantages:
- More complex execution flow.
- Event handling failures require explicit policies.
- Internal events are not automatically durable.
- Asynchronous listeners may introduce delays.

### Option B: Direct Service Calls

MeasurementService directly invokes AlertService.

Advantages:
- Simpler implementation.
- Easier debugging.
- Explicit execution flow.
- Straightforward error propagation.

Disadvantages:
- Direct coupling between services.
- Additional consumers increase coordination.
- Measurement processing knows its consumers.

### Decision

Selected: Internal Event-Driven Communication

Reason:
The project aims to demonstrate event-driven
design and extensible alert processing.

### Quality Attribute Impact

- Maintainability: Supports additional consumers.
- Reliability: Requires explicit failure handling.
- Performance: Depends on synchronous or
  asynchronous event execution.

### Important Constraint

Internal events alone do not guarantee
reliable delivery or exactly-once processing.

The implementation must explicitly define
transaction boundaries and failure behavior.

---

## 5. PostgreSQL vs NoSQL Database

### Option A: PostgreSQL

A relational database with transactional
support and structured relationships.

Advantages:
- ACID transactions.
- Referential integrity.
- SQL reporting capabilities.
- Mature Spring Data JPA integration.

Disadvantages:
- Schema changes require management.
- Large time-series workloads may require
  partitioning or specialized optimization.

### Option B: NoSQL Document Database

A document-oriented database such as MongoDB.

Advantages:
- Flexible document structure.
- Convenient storage of heterogeneous data.
- Some workloads can scale horizontally.

Disadvantages:
- Data modeling differs from relational design.
- Cross-document consistency requires attention.
- Reporting and relationships may be more complex.

### Decision

Selected: PostgreSQL

Reason:
The project contains structured relationships
between users, sensors, measurements, and alerts.

Relational integrity and transactional behavior
are important for the initial prototype.

### Quality Attribute Impact

- Reliability: Transactional persistence.
- Maintainability: Structured schema and migrations.
- Performance: Indexing and query optimization required.

---

## 6. Trade-off Summary

| Decision | Main Benefit | Main Cost |
|----------|--------------|-----------|
| Modular Monolith | Simple deployment and modularity | Limited independent scaling |
| Layered Architecture | Separation of responsibilities | Additional abstraction |
| Internal Events | Reduced direct coupling | Event failure complexity |
| PostgreSQL | Transactions and data integrity | Schema and query management |

---

## 7. Decision Evaluation

The architecture will be evaluated against:

### QAS-01: Performance

Verify that at least 95% of standard API
requests complete within 2 seconds
under the defined test workload.

### QAS-02: Reliability

Verify that database failures do not
produce false successful responses.

### QAS-03: Maintainability

Verify that a new sensor type can be
introduced without modifying unrelated
modules or existing sensor implementations.

---

## 8. Conditions for Reconsideration

### Microservices

Reconsider if independent scaling or
deployment becomes a measured requirement.

### Hexagonal Architecture

Reconsider if infrastructure dependencies
make domain testing or replacement difficult.

### Durable Event Processing

Reconsider if alerts must survive process
crashes or database outages without loss.

A Transactional Outbox Pattern and durable
message broker could then be evaluated.

### Specialized Time-Series Storage

Reconsider if measurement volume causes
PostgreSQL performance to violate QAS-01.

---

## 9. Conclusion

The selected architecture prioritizes
simplicity, maintainability, and reliable
transactional data handling.

The alternatives offer advantages under
different conditions, but introduce
additional complexity for the initial scope.

Architectural decisions will be recorded
in ADRs and evaluated through measurable
quality attribute scenarios.