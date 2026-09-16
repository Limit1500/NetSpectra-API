import "dotenv/config";
import { describe, it, beforeAll, afterAll } from "vitest";
import { createTestUser, deleteTestUser } from "../helpers/testUser";
import PayloadService from "../helpers/services/payload";

describe("POST /auth/signin", () => {
  beforeAll(async () => {
    await deleteTestUser();
  });

  afterAll(async () => {
    await deleteTestUser();
  });

  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/auth/signin", "signin"));

  it("should reject request: invalid credentials", async () =>
    PayloadService.invalidCredentialsRequest("POST", "/auth/signin", "signin"));

  it("should reject request: incomplete payload", async () =>
    PayloadService.missingCredentialsRequest("POST", "/auth/signin", "signin"));
});

describe("POST /auth/login", () => {
  beforeAll(async () => {
    await createTestUser();
  });

  afterAll(async () => {
    await deleteTestUser();
  });

  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/auth/login"));

  it("should reject request: invalid credentials", async () =>
    PayloadService.invalidCredentialsRequest("POST", "/auth/login", "login"));

  it("should reject request: invalid payload", async () =>
    PayloadService.missingCredentialsRequest("POST", "/auth/login", "login"));
});

describe("POST /auth/logout", () => {
  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/auth/logout"));
});
