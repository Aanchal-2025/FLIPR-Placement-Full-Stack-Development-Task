# Backend API Documentation

## Overview
This real estate website uses Next.js API Routes with Supabase PostgreSQL database.

## Base URL
- Development: `http://localhost:3000/api`
- Production: `https://yourdomain.com/api`

---

## Projects API

### GET /api/projects
Fetch all projects from database.

**Request:**
```javascript
fetch('/api/projects')
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "name": "Consultation",
    "description": "Project Name, Location",
    "category": "consultation",
    "location": "New York",
    "image_url": "https://...",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST /api/projects
Create a new project.

**Request:**
```javascript
fetch('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "New Project",
    description: "Project description",
    category: "design",
    location: "Los Angeles",
    image_url: "https://example.com/image.jpg"
  })
})
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "name": "New Project",
  ...
}
```

---

## Clients API

### GET /api/clients
Fetch all client testimonials.

**Request:**
```javascript
fetch('/api/clients')
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "name": "Rowhan Smith",
    "designation": "CEO, Foreclousure",
    "description": "Lorem ipsum dolor sit amet...",
    "image_url": "https://...",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST /api/clients
Add a new client testimonial.

**Request:**
```javascript
fetch('/api/clients', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "John Doe",
    designation: "CEO, Company",
    description: "Great service!",
    image_url: "https://example.com/photo.jpg"
  })
})
```

**Response:** `201 Created`

---

## Contact Form API

### POST /api/contact
Submit contact form.

**Request:**
```javascript
fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    full_name: "Jane Smith",
    email: "jane@example.com",
    mobile: "+1234567890",
    area_city: "San Francisco, CA"
  })
})
```

**Response:** `201 Created`
```json
{
  "message": "Contact form submitted successfully",
  "id": "uuid"
}
```

---

## Newsletter API

### POST /api/newsletter
Subscribe to newsletter.

**Request:**
```javascript
fetch('/api/newsletter', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: "user@example.com"
  })
})
```

**Response:** `201 Created`
```json
{
  "message": "Successfully subscribed to newsletter",
  "id": "uuid"
}
```

**Error:** `400 Bad Request`
```json
{
  "error": "Email already subscribed"
}
```

---

## Error Responses

All endpoints may return these errors:

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 500 Internal Server Error
```json
{
  "error": "Server error message"
}
```

---

## Database Schema

### projects
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  location TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### clients
```sql
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  designation TEXT,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### contact_forms
```sql
CREATE TABLE contact_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  area_city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### newsletter_subscriptions
```sql
CREATE TABLE newsletter_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Testing APIs

### Using VS Code REST Client

Create a file `test-api.http`:

```http
### Get all projects
GET http://localhost:3000/api/projects

### Create new project
POST http://localhost:3000/api/projects
Content-Type: application/json

{
  "name": "Test Project",
  "description": "Testing API",
  "category": "design",
  "location": "Test City",
  "image_url": "https://example.com/test.jpg"
}

### Subscribe to newsletter
POST http://localhost:3000/api/newsletter
Content-Type: application/json

{
  "email": "test@example.com"
}
```

### Using curl

```bash
# Get projects
curl http://localhost:3000/api/projects

# Create project
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Test project"}'

# Submit contact form
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Test User","email":"test@example.com"}'
