# Smart Agriculture Monitoring System
## Actors and Use Cases

### 1. System Actors

The system includes three main actors:

#### 1.1 Administrator

The Administrator manages system configuration,
users, and agricultural sensors.

Responsibilities:
- Manage users.
- Assign user roles.
- Register new sensors.
- Update sensor information.
- Remove sensors.
- Configure alert thresholds.
- Monitor system status.

#### 1.2 Farmer

The Farmer is the primary user of the system.

Responsibilities:
- View sensor measurements.
- Monitor environmental conditions.
- View active alerts.
- Access historical measurements.
- Generate daily, weekly, and monthly reports.
- View agricultural statistics.

#### 1.3 Sensor Device

The Sensor Device represents an external
data source that provides environmental measurements.

Responsibilities:
- Send temperature measurements.
- Send air humidity measurements.
- Send soil moisture measurements.
- Send water level measurements.

For the initial prototype, sensor data
will be simulated through REST API requests.

---

### 2. Functional Use Cases

#### UC-01: User Authentication

Actor: Administrator, Farmer

Description:
The user logs into the system using
valid credentials.

Expected Result:
The system authenticates the user
and grants access according to their role.

#### UC-02: Manage Sensors

Actor: Administrator

Description:
The administrator can create,
update, delete, and view sensors.

Expected Result:
Sensor information is stored
and maintained in the database.

#### UC-03: Record Sensor Measurement

Actor: Sensor Device

Description:
A sensor sends environmental measurements
to the system.

Expected Result:
The system validates and stores
the measurement.

#### UC-04: Monitor Environmental Conditions

Actor: Farmer

Description:
The farmer views the latest measurements
from registered sensors.

Expected Result:
The system displays current
environmental conditions.

#### UC-05: Generate Automatic Alert

Trigger: New sensor measurement

Description:
The system checks whether a measurement
exceeds a configured threshold.

Expected Result:
An alert is generated when
the measurement violates the threshold.

Note:
This is an internal system behavior
triggered by UC-03.

#### UC-06: View Alerts

Actor: Farmer, Administrator

Description:
Users can view active and historical alerts.

Expected Result:
The system displays alert information
and timestamps.

#### UC-07: Generate Reports

Actor: Farmer, Administrator

Description:
Users generate reports based on
sensor measurements.

Supported reports:
- Daily reports.
- Weekly reports.
- Monthly reports.

Expected Result:
The system generates a report
for the selected period.

#### UC-08: View Measurement History

Actor: Farmer, Administrator

Description:
Users search and filter historical
measurements by sensor and date.

Expected Result:
The system displays matching measurements.

#### UC-09: Manage Users

Actor: Administrator

Description:
The administrator manages
registered system users and roles.

Expected Result:
User information and permissions
are updated successfully.

---

### 3. Use Case Relationships

- UC-03 triggers the alert evaluation process.
- UC-05 is executed when a measurement is recorded.
- UC-04 retrieves the latest sensor measurements.
- UC-07 uses stored historical measurements.
- UC-08 retrieves historical sensor data.
- UC-02 is restricted to administrators.
- UC-09 is restricted to administrators.

---

### 4. System Boundary

The Smart Agriculture Monitoring System includes:

- User management.
- Sensor management.
- Measurement processing.
- Alert generation.
- Historical data management.
- Reporting.

External components:

- Farmer.
- Administrator.
- Sensor devices or simulated sensor clients.

Real IoT hardware integration
is outside the initial project scope.