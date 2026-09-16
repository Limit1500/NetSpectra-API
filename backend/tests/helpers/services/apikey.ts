import { expect } from "vitest";
import { app } from "../../../src/app";
import { invalidApiKeyHeader, validApiKeyHeader } from "../headers";
import { validTrafficPayload } from "../payloads";

class ApiKeyService {
  static async validApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 200
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: validApiKeyHeader,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }

  static async invalidApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 400
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: invalidApiKeyHeader,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }

  static async missingApiKeyRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 400
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      payload: validTrafficPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }
}

export default ApiKeyService;
