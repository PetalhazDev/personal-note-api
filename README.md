# Personal Notes Management API

A RESTful API built with Node.js, Express.js, MongoDB and Mongoose for managing personal notes. This project demonstrates backend development concepts, including CRUD operations, data validation, search, filtering, sorting, pagination and centralized error handling.

## Features

- Create new notes.
- Retrieve all notes.
- Retrieve a single note by ID.
- Update existing notes.
- Delete notes.
- Search notes by title and content.
- Filter notes by category.
- Filter pinned and unpinned notes.
- Sort notes by creation date (newest or oldest).
- Paginate note results.
- Validate note information using Mongoose.
- Validate MongoDB ObjectIds before database operations.
- Restrict updates to permitted fields.
- Centralized error-handling middleware.
- Handle malformed JSON requests with appropriate error responses.
- Protect sensitive environment variables using `.gitignore`.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS
- Nodemon
- Postman
- Git and GitHub

## Project Structure

```text
personal-notes-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── noteController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── Note.js
│
├── routes/
│   └── noteRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
https://github.com/PetalhazDev/personal-note-api
```

### 2. Navigate into the project folder

```bash
cd personal-notes-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## API Endpoints

Base URL: `http://localhost:5000/api/notes`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Retrieve all notes |
| GET | `/api/notes/:id` | Retrieve one note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Query Parameters

The API supports the following query parameters:

| Parameter | Example | Description |
|---|---|---|
| search | `?search=biology` | Search title and content |
| category | `?category=Learning` | Filter by category |
| pinned | `?pinned=true` | Retrieve pinned notes |
| sort | `?sort=oldest` | Sort oldest first |
| page | `?page=2` | Select page |
| limit | `?limit=5` | Set results per page |

### Example Requests

Search:

```text
GET /api/notes?search=biology
```

Filter by category:

```text
GET /api/notes?category=Learning
```

Retrieve pinned notes:

```text
GET /api/notes?pinned=true
```

Sort oldest first:

```text
GET /api/notes?sort=oldest
```

Pagination:

```text
GET /api/notes?page=1&limit=5
```

Combine multiple parameters:

```text
GET /api/notes?search=backend&category=Learning&pinned=true&sort=oldest&page=1&limit=5
```

## Note Data Structure

Example JSON request:

```json
{
  "title": "My Backend Development Goals",
  "content": "Learn Node.js, Express, MongoDB and deploy my projects.",
  "category": "Learning",
  "tags": ["backend", "programming"],
  "isPinned": true
}
```

### Schema Fields

| Field | Type | Description |
|---|---|---|
| title | String | Note title (required, 3–100 characters) |
| content | String | Note content (required, minimum 5 characters) |
| category | String | Note category (default: General) |
| tags | Array | Tags associated with the note |
| isPinned | Boolean | Indicates whether the note is pinned |
| timestamps | Date | Automatically records creation and update dates |

## Error Handling and Validation

The API includes:

- Mongoose schema validation.
- Required field validation.
- Title and content length validation.
- Invalid MongoDB ObjectId checks.
- Appropriate HTTP status codes for failed requests.
- Centralized Express error-handling middleware.
- Malformed JSON request handling.
- Restricted update fields to prevent unwanted changes.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 404 | Note not found |
| 500 | Internal server error |

## Testing

All API endpoints were tested using **Postman**, including:

- Creating notes.
- Retrieving notes.
- Updating notes.
- Deleting notes.
- Searching and filtering notes.
- Sorting and pagination.
- Invalid input validation.
- Invalid MongoDB IDs.
- Malformed JSON requests.

## Learning Outcomes

This project demonstrates practical knowledge of:

- REST API development.
- Node.js and Express.js.
- MongoDB and Mongoose.
- CRUD operations.
- MVC project structure.
- Middleware and centralized error handling.
- API validation and security basics.
- Search, filtering, sorting and pagination.
- API testing with Postman.
- Git and GitHub version control.

## Author

**Babatunde Peter**

Backend Developer | Node.js | Express.js | MongoDB

GitHub: https://github.com/PetalhazDe
