import { it } from "node:test";
import { describe } from "vitest";
import PayloadService from "../helpers/services/payload";
import TokenService from "../helpers/services/token";

describe("GET /users/me", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/users/me"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/users/me"));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/users/me"));
});

describe("DELETE /user/me", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/devices"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/devices"));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/devices"));
});

describe("PATCH /user/me", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/devices"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/devices"));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/devices"));
});

describe("DELETE /user/verify", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/devices"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/devices"));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/devices"));

  it("should accept request", async () =>
    PayloadService.validCredentialsRequest("DELETE", "/user/verify", "signin"));

  it("should reject request: invalid credentials", async () =>
    PayloadService.invalidCredentialsRequest(
      "DELETE",
      "/user/verify",
      "signin"
    ));

  it("should reject request: incomplete payload", async () =>
    PayloadService.missingCredentialsRequest(
      "DELETE",
      "/user/verify",
      "signin"
    ));
});

describe("PATCH /user/verify", async () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/devices"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/devices"));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/devices"));
});
