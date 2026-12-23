# ADR-003: Adopt PostgreSQL as the Primary Database

## Status

Accepted - Planned for implementation

## Context

The Smart Agriculture Monitoring System requires
persistent storage for structured agricultural data.

The main entities include:

- Users
- Roles
- Sensors
- Measurements
- Alerts
- Alert Thresholds

The system must support relationships
between these entities.

For example:

- A sensor can have multiple measurements.
- A measurement belongs to one sensor.
- A sensor can generate multiple alerts.
- Users have assigned roles.
- Alert thresholds are associated with sensors.

The database must support:

- Data integrity.
- Reliable transactions.
- Efficient queries.
- Historical data retrieval.
- Statistical reporting.
- Integration with Spring Boot.

## Decision

PostgreSQL will be used as the primary
relational database.

The backend will access PostgreSQL through:

- Spring Data JPA
- Hibernate

The database will store:

1. User information.
2. User roles.
3. Registered sensors.
4. Sensor measurements.
5. Alert records.
6. Alert threshold configurations.

Database schema changes will be managed
through versioned migrations.

Flyway is the proposed migration tool.

## Alternatives Considered

### Alternative 1: MySQL

MySQL is a relational database
with transactional support.

Advantages:
- Mature ecosystem.
- Wide adoption.
- Spring Boot integration.
- Relational data modeling.

Disadvantages:
- Differences in SQL features and tooling.
- Switching offers no clear benefit
  for the current project requirements.

### Alternative 2: MongoDB

MongoDB is a document-oriented database.

Advantages:
- Flexible document structure.
- Convenient storage of heterogeneous data.
- Supports horizontal scaling approaches.

Disadvantages:
- Relationships require different modeling.
- Cross-document consistency needs attention.
- Relational reporting can require
  additional application logic.

### Alternative 3: H2 Database

H2 is a lightweight relational database
often used for development and testing.

Advantages:
- Easy setup.
- Fast local execution.
- Convenient automated testing.

Disadvantages:
- Not a complete substitute for PostgreSQL.
- Database-specific behavior may differ.
- Less suitable as the production-equivalent
  persistence system for this project.

## Rationale

PostgreSQL was selected because the
system manages structured relational data.

The project requires reliable storage
of measurements and alerts.

PostgreSQL supports:

- ACID transactions.
- Foreign key constraints.
- Indexes.
- SQL aggregation.
- Transactional consistency.

Spring Data JPA provides a convenient
persistence abstraction.

PostgreSQL is also suitable for
historical measurement queries
and statistical reporting.

## Consequences

### Positive Consequences

- Reliable relational persistence.
- Strong data integrity mechanisms.
- Transaction support.
- Mature Java ecosystem integration.
- SQL-based reporting.
- Support for indexing and optimization.

### Negative Consequences

- Database server configuration is required.
- Schema migrations must be maintained.
- Large measurement datasets may require
  partitioning or additional optimization.
- Database availability remains a
  critical system dependency.

## Quality Attribute Alignment

### QAS-01: Performance

PostgreSQL supports indexing
and query optimization.

Measurement queries will be evaluated
against the defined response-time target.

Potential indexes include:

- Sensor identifier.
- Measurement timestamp.
- Sensor identifier and timestamp.

Indexes will be selected based on
actual query patterns and measurements.

### QAS-02: Reliability

Transactions support consistent
measurement persistence.

Foreign keys help preserve
relationships between entities.

The application must handle
database unavailability without
reporting false success.

### QAS-03: Maintainability

A structured schema supports
clear entity relationships.

Versioned migrations make
database changes traceable.

## Data Integrity Strategy

The system will use:

- Primary keys.
- Foreign key constraints.
- Appropriate NOT NULL constraints.
- Data validation.
- Transaction management.
- Versioned schema migrations.

Invalid measurements must not
be persisted successfully.

## Verification

The decision will be evaluated through:

1. Repository integration tests.
2. Transaction rollback tests.
3. Foreign key constraint tests.
4. Measurement persistence tests.
5. Historical query performance tests.
6. Database failure handling tests.
7. Migration execution tests.

## Future Improvements

If measurement volume increases,
the following options may be evaluated:

- Additional database indexes.
- Table partitioning.
- Query optimization.
- Data retention policies.
- Specialized time-series solutions.

These optimizations will be introduced
only when justified by measurable requirements.

## Related Documentation

- docs/architecture/c4-container.md
- docs/architecture/architectural-tradeoffs.md
- docs/quality-attributes/quality-attribute-scenarios.md
- docs/requirements/system-requirements.md