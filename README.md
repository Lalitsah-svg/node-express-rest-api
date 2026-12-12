# Node.js Blog REST API

A full-stack blog application backend built using **Node.js, Express.js and PostgreSQL**. It provides REST APIs for user authentication, blog post management, task management and image uploads.

The project includes JWT authentication, password hashing, input validation, API rate limiting, image optimization and automated testing.

## Live Project

- **Backend API:** https://node-express-rest-api-mjjz.onrender.com/
- **Frontend:** https://react-blog-ui-wine.vercel.app/
- **GitHub Repository:** https://github.com/Lalitsah-svg/node-express-rest-api

## Features

- RESTful API architecture
- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- User profile endpoint
- Admin-only test endpoint
- Blog post listing with search and pagination
- Blog post creation with optional image upload
- Image validation and optimization using Sharp
- Supabase Storage integration
- PostgreSQL database integration
- API rate limiting
- CORS configuration
- Request validation and error handling
- Automated testing using Jest and Supertest

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Supabase | Database and image storage services |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Multer | Image upload handling |
| Sharp | Image processing and optimization |
| Jest | Automated testing |
| Supertest | API endpoint testing |
| express-rate-limit | API rate limiting |

## Project Structure

```text
node-express-rest-api/
│
├── src/
│   ├── config/
│   │   └── supabaseClient.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── taskController.js
│   ├── data/
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── postModel.js
│   │   ├── taskModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── supabaseStorage.js
│   ├── app.js
│   └── db.js
│
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Architecture Diagram

```mermaid
flowchart TD
    A[Client / React Frontend]
    B[Express REST API]
    C[CORS and Rate Limiting]
    D[API Routes]
    E[Authentication Middleware]
    F[Controllers]
    G[Models]
    H[(PostgreSQL Database)]
    I[Image Upload Middleware]
    J[Sharp Image Optimization]
    K[Supabase Storage]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    D --> F
    F --> G
    G --> H
    F --> I
    I --> J
    J --> K
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Lalitsah-svg/node-express-rest-api.git
cd node-express-rest-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
JWT_SECRET=your_secure_jwt_secret
DATABASE_URL=your_postgresql_connection_string
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Use your own database and Supabase credentials. Never upload `.env` or private keys to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

The API runs locally at:

`http://localhost:3000`

## API Documentation

Base URL:

`https://node-express-rest-api-mjjz.onrender.com`

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/profile` | Get user profile | JWT required |
| GET | `/api/auth/admin` | Admin-only test endpoint | Admin JWT required |

#### Signup

**POST** `/api/auth/signup`

Request body:

```json
{
  "name": "Lalit Kumar",
  "email": "lalit@example.com",
  "password": "your_password"
}
```

#### Login

**POST** `/api/auth/login`

Request body:

```json
{
  "email": "lalit@example.com",
  "password": "your_password"
}
```

A successful login returns a JWT token.

For protected authentication endpoints, send:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Blog Post APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Retrieve blog posts |
| POST | `/api/posts` | Create a blog post |

#### Get all posts

**GET** `/api/posts`

Optional query parameters:

| Parameter | Default | Description |
|---|---|---|
| page | 1 | Page number |
| limit | 5 | Posts per page (maximum 50) |
| search | Empty | Search term (maximum 200 characters) |

Example:

```text
GET /api/posts?page=1&limit=5&search=technology
```

#### Create a post

**POST** `/api/posts`

Content-Type: `multipart/form-data`

Fields:

| Field | Type | Required |
|---|---|---|
| title | Text | Yes |
| content | Text | Yes |
| authorId | Number | Yes |
| image | File | No |

Example fields:

```text
title: My First Blog
content: This is my blog content.
authorId: 1
image: optional image file
```

Successful creation returns HTTP 201.

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |

#### Create a task

**POST** `/api/tasks`

Request body:

```json
{
  "title": "Complete documentation",
  "description": "Write the project README",
  "userId": 1
}
```

### General API Responses

Successful requests return a JSON response containing a `success` field and relevant data.

Example:

```json
{
  "success": true,
  "message": "Task REST API is running"
}
```

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required or invalid credentials |
| 403 | Access denied |
| 404 | Route or resource not found |
| 409 | Conflict |
| 413 | Request body too large |
| 429 | Too many requests |
| 500 | Internal server error |

## Security and Performance

- Passwords are hashed using bcryptjs.
- JWT secret is loaded from environment variables.
- Authentication routes use JWT verification where required.
- CORS allows configured frontend origins.
- General API rate limit: 100 requests per 15 minutes.
- Authentication rate limit: 10 requests per 15 minutes.
- JSON request body limit: 100 KB.
- Image upload limit: 2 MB.
- Supported input image formats: JPEG, PNG and WebP.
- Sharp optimizes images and converts them into WebP format.
- Optimized images are stored in Supabase Storage.

## Automated Testing

The project uses Jest and Supertest for API testing.

Run tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:coverage
```

**Latest recorded test result:** 12 out of 12 tests passed.

## Deployment

The backend is deployed on Render.

- Live API: https://node-express-rest-api-mjjz.onrender.com/
- Frontend: https://react-blog-ui-wine.vercel.app/

## Screenshots

Project screenshots will be added in the following section:

```text
docs/
└── screenshots/
    ├── homepage.png
    ├── blog-list.png
    ├── blog-detail.png
    ├── login.png
    └── api-response.png
```

### Homepage

![Homepage](docs/screenshots/homepage.png)

### Blog Listing

![Blog Listing](docs/screenshots/blog-list.png)

### Blog Details

![Blog Details](docs/screenshots/blog-detail.png)

### Login Page

![Login Page](docs/screenshots/login.png)

### API Response

![API Response](docs/screenshots/api-response.png)

## Learning Outcomes

During this project, I gained practical experience in:

- Building REST APIs using Node.js and Express.
- Integrating PostgreSQL databases.
- Implementing authentication using JWT.
- Handling image uploads and optimization.
- Improving API security and performance.
- Writing automated API tests.
- Deploying a full-stack application.
- Writing technical documentation.

## Author

**Lalit Kumar**

Full Stack Development Intern – SDM Technology

GitHub: https://github.com/Lalitsah-svg