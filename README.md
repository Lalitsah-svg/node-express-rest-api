# Node.js Blog REST API

A full-stack blog REST API built using Node.js, Express.js, PostgreSQL, JWT authentication and Supabase Storage.

## Week 7: Security, Performance & Automated Testing

### 1. Input Validation

- Validates required signup and login fields.
- Checks email format and normalizes email addresses.
- Enforces password length requirements.
- Validates post title and content.
- Validates author ID and pagination parameters.
- Rejects invalid data types and oversized search input.

### 2. CORS Protection

- Restricts cross-origin requests to approved frontend origins.
- Supports local development and the deployed Vercel frontend.
- Allows requests without an Origin header for tools such as curl.

### 3. API Rate Limiting

Implemented request rate limiting using `express-rate-limit`.

| Configuration | Limit |
|---|---|
| General API | 100 requests per 15 minutes |
| Authentication routes | 10 requests per 15 minutes |

### 4. Environment Variable Security

- JWT secret is loaded from environment variables.
- Application refuses to start if JWT_SECRET is missing.
- Sensitive environment files are excluded using `.gitignore`.
- Database and Supabase credentials are configured through environment variables.

### 5. Image Optimization

Implemented image optimization using Sharp.

- Accepts JPEG, PNG and WebP source images.
- Validates actual image format.
- Automatically corrects image orientation.
- Resizes images within 1600 x 1600 pixels.
- Converts uploaded images into WebP format.
- Uses WebP quality 80.
- Stores optimized images in Supabase Storage.

### 6. Request Size Protection

- JSON request body limit: 100 KB.
- Image upload limit: 2 MB.
- Unsupported image formats are rejected.

## Automated Testing

Implemented automated API testing using Jest and Supertest.

### Testing Features

- API homepage response testing
- Invalid route and 404 response testing
- Signup validation testing
- Password validation testing
- Login validation testing
- Profile authentication testing
- Admin route authorization testing
- Invalid JWT token testing
- User role permission testing
- Admin role permission testing
- Post creation validation testing

### Test Results

| Metric | Result |
|---|---:|
| Total test cases | 12 |
| Passed | 12 |
| Failed | 0 |
| Test suites | 1 passed |

### Code Coverage Report

| Metric | Coverage |
|---|---:|
| Statements | 55.60% |
| Branches | 29.16% |
| Functions | 36.00% |
| Lines | 55.60% |

### How to Run Tests

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Generate coverage report:

```bash
npm run test:coverage
```

HTML coverage report:

```text
coverage/lcov-report/index.html
```

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Supabase
- JWT Authentication
- bcryptjs
- Multer
- Sharp
- express-rate-limit
- Jest
- Supertest

## Deployment

- Frontend: https://react-blog-ui-wine.vercel.app/
- Backend: https://node-express-rest-api-mjjz.onrender.com/

## Security Audit

Production dependency audit:

```bash
npm audit --omit=dev
```

Latest verified result: 0 production vulnerabilities.

Development dependencies still report moderate audit advisories and are being reviewed separately.

## Learning Outcomes

- Implemented API security and input validation.
- Configured CORS and rate limiting.
- Improved environment variable security.
- Optimized image uploads using Sharp and WebP.
- Implemented automated API testing.
- Tested JWT authentication and role-based authorization.
- Generated code coverage reports.
- Audited production dependencies.
