// Test setup file
import dotenv from "dotenv";

dotenv.config({ path: ".env.test" });

// Global test timeout
jest.setTimeout(30000);

// Clean up after all tests
afterAll(async () => {
  // Add cleanup logic here if needed
});
