import { describe, it } from "vitest";
import ApiKeyService from "../helpers/services/apikey";
import PayloadService from "../helpers/services/payload";

describe("POST /traffic", () => {
  it("should accept request", async () =>
    ApiKeyService.validApiKeyRequest("POST", "/traffic"));

  it("should reject request: wrong api key", async () =>
    ApiKeyService.invalidApiKeyRequest("POST", "/traffic", 401));

  it("should reject request: api key missing", async () =>
    ApiKeyService.missingApiKeyRequest("POST", "/traffic", 401));

  it("should reject request: missing data", async () =>
    PayloadService.missingCredentialsRequest("POST", "/traffic", "traffic"));

  it("should reject request: invalid data", async () =>
    PayloadService.invalidCredentialsRequest("POST", "/traffic", "traffic"));
});
