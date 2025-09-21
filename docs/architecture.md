# Architecture

This document outlines the architecture of the trip-planner-mvp application.

## Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Web (Next.js)
    participant API (Express)
    participant Vertex AI
    participant EMT

    User->>Web: Enters trip preferences
    Web->>API: POST /api/v1/itinerary/generate
    API->>Vertex AI: Generate itinerary prompt
    Vertex AI-->>API: Itinerary JSON
    API-->>Web: Itinerary
    Web-->>User: Displays itinerary

    User->>Web: Clicks "Book with EMT"
    Web->>API: POST /api/v1/book
    API->>EMT: Book trip
    EMT-->>API: Booking confirmation
    API-->>Web: Confirmation
    Web-->>User: Displays confirmation
```
