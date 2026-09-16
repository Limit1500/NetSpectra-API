import { describe, it } from "vitest";
import TokenService from "../helpers/services/token";

describe("GET /devices", () => {
  it("should accept request", async () =>
    TokenService.validTokenRequest("GET", "/devices"));

  it("should reject request: invalid token", async () =>
    TokenService.invalidTokenRequest("GET", "/devices", 401));

  it("should reject request: token missing", async () =>
    TokenService.missingTokenRequest("GET", "/devices", 401));
});
