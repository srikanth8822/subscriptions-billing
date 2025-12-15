# Subscription Usage & Billing System

## Database Schema

### Users
- id (PK)
- name

### Plans
- id (PK)
- name
- monthlyQuota (int) — max units allowed per month
- extraChargePerUnit (decimal) — cost for each unit over the quota

### Subscriptions
- id (PK)
- userId (FK → Users.id)
- planId (FK → Plans.id)
- startDate (date)
- isActive (boolean)

### UsageRecords
- id (PK)
- userId (FK → Users.id)
- action (string)
- usedUnits (int)
- createdAt (timestamp)

## API Endpoints

### 1. POST /api/usage
Record a usage entry for a user.

**Request Body:**
```json
{
  "userId": "user_id",
  "action": "api_call",
  "usedUnits": 5
}
```

### 2. GET /api/users/:id/current-usage
Returns the user's total usage for the current month.

**Response:**
```json
{
  "totalUnitsUsed": 150,
  "remainingUnits": 50,
  "activePlan": {
    "id": "plan_id",
    "name": "Basic Plan",
    "monthlyQuota": 200
  }
}
```

### 3. GET /api/users/:id/billing-summary
Returns the billing summary for the current month.

**Response:**
```json
{
  "totalUsage": 250,
  "planQuota": 200,
  "extraUnits": 50,
  "extraCharges": 25.00,
  "activePlan": {
    "id": "plan_id",
    "name": "Basic Plan",
    "monthlyQuota": 200,
    "extraChargePerUnit": 0.50
  }
}
```

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/subscription-billing
NODE_ENV=development
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## Tech Stack
- TypeScript
- Express.js
- MongoDB with Mongoose
- CORS enabled