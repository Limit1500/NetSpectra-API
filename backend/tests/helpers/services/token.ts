import { app } from "../../../src/app";
import { expect } from "vitest";
import { invalidTokenHeader, validTokenHeader } from "../headers";
import { validSigninPayload } from "../payloads";

class TokenService {
  static async validTokenRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 200
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: validTokenHeader,
      payload: validSigninPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }

  static async invalidTokenRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 400
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      headers: invalidTokenHeader,
      payload: validSigninPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }

  static async missingTokenRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    expectedCode: number = 400
  ) {
    const response = await app.inject({
      method: method,
      url: url,
      payload: validSigninPayload,
    });

    expect(response.statusCode).toBe(expectedCode);
  }
}

export default TokenService;
