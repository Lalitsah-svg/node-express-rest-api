## Week 7: Automated Testing

Implemented automated API testing using **Jest** and **Supertest**.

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

- Total test cases: 12
- Passed: 12
- Failed: 0
- Test suites: 1 passed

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

The HTML coverage report is generated at:

```text
coverage/lcov-report/index.html
```

### Testing Tools

- Jest
- Supertest
- Node.js
- Express.js

### Learning Outcome

Learned how to write automated API tests, validate HTTP responses, test JWT authentication and role-based authorization, and generate code coverage reports.