import { describe, it, beforeAll, afterAll } from "vitest";
import { createTestUser, deleteTestUser } from "../helpers/testUser";
import PayloadService from "../helpers/services/payload";

describe("POST /auth/signin", async () => {
  beforeAll(async () => {
    await deleteTestUser();
  });

  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/atuh/signin", "signin"));

  it("should reject request: username or email already exist", async () => {
    createTestUser();
    PayloadService.validCredentialsRequest("POST", "/atuh/signin", "signin");
  });

  it("should reject request: invalid credentials", async () =>
    PayloadService.invalidCredentialsRequest("POST", "/atuh/signin", "signin"));

  it("should reject request: incomplete payload", async () =>
    PayloadService.missingCredentialsRequest("POST", "/atuh/signin", "signin"));
});

describe("POST /auth/login", async () => {
  beforeAll(async () => {
    await createTestUser();
  });

  afterAll(async () => {
    await deleteTestUser();
  });

  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/auth/login"));
  it("should reject request: user not found", async () => {
    deleteTestUser();
    PayloadService.validCredentialsRequest("POST", "/auth/login");
  });

  it("should reject request: invalid credentials", async () =>
    PayloadService.invalidCredentialsRequest("POST", "/auth/login", "login"));

  it("should reject request: invalid payload", async () =>
    PayloadService.missingCredentialsRequest("POST", "/auth/login", "login"));
});

describe("POST /auth/logout", async () => {
  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("POST", "/atuh/logout"));
});
