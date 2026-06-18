# Notification System Design

## Stage 1: REST API Design

- `GET /notifications`
  - Query params: `page`, `limit`, `notification_type`
  - Headers: `Authorization: Bearer token`
  - Response body: `notifications`, `page`, `limit`, `total`

- `POST /auth`
  - Body: `clientId`, `clientSecret`, `accessCode`
  - Response: access token

- `POST /register`
  - Body: `clientId`, `clientSecret`, `accessCode`
  - Response: registration confirmation

```mermaid
flowchart LR
  A[Client] -->|GET /notifications| B[Notification Service]
  B --> C[Database]
  B --> D[Logger Service]
```

## Stage 2: PostgreSQL Schema

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  notification_type TEXT NOT NULL CHECK (notification_type IN ('Placement','Result','Event')),
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

Indexes:
- `CREATE INDEX idx_notifications_type_created ON notifications(notification_type, created_at DESC);`
- `CREATE INDEX idx_notifications_read ON notifications(read);`
- `CREATE INDEX idx_notifications_created ON notifications(created_at DESC);`

## Stage 3: Query Optimization

- Use pagination with `LIMIT` and `OFFSET` for feed queries.
- Filter by `notification_type` using indexed columns.
- Sort by `created_at DESC` for recent notifications.
- Use a materialized top-N priority query for frequent ranking.

```sql
SELECT * FROM notifications
WHERE notification_type = 'Placement'
ORDER BY created_at DESC
LIMIT 20;
```

## Stage 4: Scaling Strategy

- Scale reads with read replicas.
- Use caching layer for notification pages and hot queries.
- Partition large notification table by `created_at` or `notification_type`.
- Use async processing for delivery and user inbox updates.

## Stage 5: Bulk Notification Architecture

- Ingest bulk notifications through a queue or event stream.
- Normalize payloads and insert via batch writes.
- Notify clients via push or polling.

```mermaid
flowchart TD
  A[Bulk Event Producer] --> B[Message Queue]
  B --> C[Notification Processor]
  C --> D[PostgreSQL]
  C --> E[Notification Cache]
```
