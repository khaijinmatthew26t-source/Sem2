# Event Booking API

An Express and MongoDB API for venues, events and bookings, with JWT login.

## How to run

1. Install the packages:

   ```
   npm install
   ```

2. Create a `.env` file in this folder (see `.env.example`):

   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET_KEY=your_secret_key
   ```

3. Add the sample data (this clears the old data first):

   ```
   npm run seed
   ```

4. Start the server:

   ```
   npm start
   ```

The API runs at `http://localhost:3001`.

## Sample accounts

| Name | Email | Password | Role |
|---|---|---|---|
| Admin | admin@example.com | admin123 | admin |
| Aisha Rahman | aisha@example.com | password123 | user |
| Ben Tan | ben@example.com | password123 | user |

## Routes

Protected routes need the header `Authorization: Bearer <token>`.

| Method | Route | Who can use it |
|---|---|---|
| POST | /user/register | Anyone |
| POST | /user/login | Anyone |
| GET | /user/me | Logged in |
| GET | /venues | Anyone |
| GET | /venues/:id | Anyone |
| POST | /venues | Admin |
| PUT | /venues/:id | Admin |
| DELETE | /venues/:id | Admin |
| GET | /events | Anyone |
| GET | /events/:id | Anyone |
| POST | /events | Admin |
| PUT | /events/:id | Admin |
| DELETE | /events/:id | Admin |
| GET | /bookings | Logged in (own bookings; admin sees all) |
| GET | /bookings/:id | Owner or admin |
| POST | /bookings | Logged in |
| PUT | /bookings/:id | Owner |
| DELETE | /bookings/:id | Owner or admin |

## Event filters

- `/events?category=Music`
- `/events?venue=<venueId>`
- `/events?from=2027-02-01&to=2027-02-28`
