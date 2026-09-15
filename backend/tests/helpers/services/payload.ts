import { expect } from "vitest";
import { app } from "../../../src/app";
import { validApiKeyHeader, validTokenHeader } from "../headers";
import {
  validLoginPayload,
  validSigninPayload,
  validTrafficPayload,
  invalidLoginPayload,
  invalidSigninPayload,
  invalidTrafficPayload,
  incompleteLoginPayload,
  incompleteSigninPayload,
  incompleteTrafficPayload,
} from "../payloads";

class PayloadService {
  static async validCredentialsRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    bodyType: "signin" | "login" | "traffic" = "signin"
  ) {
    let payload;
    let headers;
    if (bodyType === "signin") {
      headers = validTokenHeader;
      payload = validSigninPayload;
    } else if (bodyType === "login") {
      headers = validTokenHeader;
      payload = validLoginPayload;
    } else {
      headers = validApiKeyHeader;
      payload = validTrafficPayload;
    }

    const result = await app.inject({
      method,
      url,
      payload,
      headers,
    });

    expect(result.statusCode).toBe(200);
  }

  static async invalidCredentialsRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    bodyType: "signin" | "login" | "traffic"
  ) {
    let payload;
    let headers;
    if (bodyType === "signin") {
      headers = validTokenHeader;
      payload = invalidSigninPayload;
    } else if (bodyType === "login") {
      headers = validTokenHeader;
      payload = invalidLoginPayload;
    } else {
      headers = validApiKeyHeader;
      payload = invalidTrafficPayload;
    }

    const result = await app.inject({
      method,
      url,
      payload,
      headers,
    });

    expect(result.statusCode).toBe(401);
  }

  static async missingCredentialsRequest(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    bodyType: "signin" | "login" | "traffic"
  ) {
    let headers;
    let payload;
    if (bodyType === "signin") {
      headers = validTokenHeader;
      payload = incompleteSigninPayload;
    } else if (bodyType === "login") {
      headers = validTokenHeader;
      payload = incompleteLoginPayload;
    } else {
      headers = validApiKeyHeader;
      payload = incompleteTrafficPayload;
    }

    const result = await app.inject({
      method,
      url,
      payload,
      headers,
    });

    expect(result.statusCode).toBe(401);
  }
}

export default PayloadService;
