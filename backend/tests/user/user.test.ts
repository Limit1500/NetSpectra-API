import { describe, it } from "vitest";
import TokenService from "../helpers/services/token";
import { createTestUser, deleteTestUser } from "../helpers/testUser";

describe("GET /user/me", async () => {
  it("should accept request", async () => {
    await createTestUser();
    TokenService.validTokenRequest("GET", "/user/me");
    await deleteTestUser();
  });
  it(
    "should reject request: invalid token",
    async () => TokenService.invalidTokenRequest("GET", "/user/me", 401),
    401
  );

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/user/me", 401));
});

describe("DELETE /user/me", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("DELETE", "/user/me"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("DELETE", "/user/me", 401));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("DELETE", "/user/me", 401));
});

describe("PATCH /user/me", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("PATCH", "/user/me"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("PATCH", "/user/me", 401));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("PATCH", "/user/me", 401));
});
