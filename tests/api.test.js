
const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../src/app");

const JWT_SECRET =
  process.env.JWT_SECRET || "development_secret_change_me";

const createToken = (role) => {
  return jwt.sign(
    {
      id: 1,
      email: "test@example.com",
      role
    },
    JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );
};

describe("Blog REST API Tests", () => {

  // TEST 1: API homepage
  test("GET / should return API running message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Task REST API is running");
  });

  // TEST 2: Unknown route
  test("GET unknown route should return 404", async () => {
    const response = await request(app).get("/unknown-route");

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Route not found");
  });

  // TEST 3: Signup validation
  test("POST signup without required fields should return 400", async () => {
    const response = await request(app)
      .post("/api/auth/signup")
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  // TEST 4: Short password validation
  test("POST signup with short password should return 400", async () => {
    const response = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "123"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Password must be at least 6 characters"
    );
  });

  // TEST 5: Login validation
  test("POST login without credentials should return 400", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  // TEST 6: Profile without token
  test("GET profile without token should return 401", async () => {
    const response = await request(app)
      .get("/api/auth/profile");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Access token is required");
  });

  // TEST 7: Admin route without token
  test("GET admin route without token should return 401", async () => {
    const response = await request(app)
      .get("/api/auth/admin");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Access token is required");
  });


  // TEST 8: Create post without token
  test("POST posts without token should return 401", async () => {
    const response = await request(app)
      .post("/api/posts")
      .send({});

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Access token is required");
  });

  // TEST 9: Create post with token but missing fields
  test("POST posts with missing fields should return 400", async () => {
    const token = createToken("user");

    const response = await request(app)
      .post("/api/posts")
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  // TEST 9: Invalid profile token
  test("GET profile with invalid token should return 401", async () => {
    const response = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", "Bearer invalid-token");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Invalid or expired token");
  });

  // TEST 10: Normal user cannot access admin route
  test("GET admin route with user token should return 403", async () => {
    const token = createToken("user");

    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(403);
    expect(response.body.message).toBe(
      "Access denied. Admin role required"
    );
  });

  // TEST 11: Admin can access admin route
  test("GET admin route with admin token should return 200", async () => {
    const token = createToken("admin");

    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Welcome Admin");
  });

  // TEST 12: Invalid admin token
  test("GET admin route with invalid token should return 401", async () => {
    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", "Bearer invalid-token");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Invalid or expired token");
  });

});
