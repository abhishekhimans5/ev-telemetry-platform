# EV Telemetry Ingestion Service

A scalable backend system for ingesting and querying EV vehicle and meter telemetry data.

Built using:

- **NestJS**
- **TypeORM**
- **PostgreSQL**
- **Docker**

---

# Overview

This service is designed to:

- Ingest telemetry data from Vehicles and Meters
- Store historical data (cold storage)
- Maintain real-time latest snapshot data (hot storage)
- Provide fast APIs for dashboards
- Support clean modular architecture

---

#  System Architecture

##  Core Entities

### Vehicle
- `id` (UUID)
- `model`
- `meter_id` (1:1 relationship)

### Meter
- `id` (UUID)
- `location`

---

## Cold Tables (Historical Storage)

Used for time-series & analytics queries.

- `vehicle_readings`
- `meter_readings`

Each ingestion inserts into these tables.

---

## Hot Tables (Live Snapshot Storage)

Used for fast dashboard queries.

- `vehicle_live`
- `meter_live`

Each ingestion updates (UPSERT) the latest state here.

---

# API Endpoints

---

## Ingestion Endpoint
--- POST /v1/ingetion

Payload (for meter) = 
{
  meterId/vehicleId,
  kwhConsumedAc,
  voltage,
  timestamp
}

Payload (for vehicle) = 
{
  vehicleId,
  soc,
  kwhDeliveredDc,
  batteryTemp,
  timestamp
}

## Analytics Endpoint

--- GET. /v1/analytics/performance/:vehicleId

This is for analytics of vehicle in last 24 hrs.



--- GET. /v1/analytics/current-status/:vehicleId

This is for the current status of vehicle



# Query Performance & Indexing Strategy

This system is designed to efficiently handle high-frequency telemetry data using optimized indexing and hot/cold storage separation.

---

## Composite Indexing

To optimize time-series queries, the following composite indexes are used:

- `(vehicleId, timestamp)` on `vehicle_readings`
- `(meterId, timestamp)` on `meter_readings`