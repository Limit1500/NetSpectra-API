import { beforeAll } from "vitest";
import { app } from "../../src/app";
import { env } from "../../src/config/env";

// user auth
export const invalidTokenHeader = {
  authorization: `wrong token`,
};
export let validTokenHeader: { authorization: string };

// gateway auth
export const validApiKeyHeader = {
  "api-key": env.TRAFFIC_API_KEY!,
};
export const invalidApiKeyHeader = {
  "api-key": "wrong api key",
};

// creating valid token
beforeAll(async () => {
  await app.ready();

  const token = app.jwt.sign({
    id: 1,
    username: "testuser",
  });

  validTokenHeader = {
    authorization: `Bearer ${token}`,
  };
});
