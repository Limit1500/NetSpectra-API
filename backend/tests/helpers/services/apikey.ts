import { expect } from "vitest";
import { app } from "../../../src/app";
import { invalidApiKeyHeader, validApiKeyHeader } from "../headers";
import { validTrafficPayload } from "../payloads";

class ApiKeyService {
  static async validApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: validApiKeyHeader,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(200);
  }

  static async invalidApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: invalidApiKeyHeader,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(401);
  }

  static async missingApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(401);
  }
}

export default ApiKeyService;
