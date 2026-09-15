import JwtService from "../../src/services/jwt";

// user auth
export const validTokenHeader = {
  authorization: `Bearer ${JwtService.generateToken(1, "test-user")}`,
};

export const invalidTokenHeader = {
  authorization: `wrong token`,
};

// gateway auth
export const validApiKeyHeader = {
  "api-key": process.env.TRAFFIC_API_KEY!,
};
export const invalidApiKeyHeader = {
  "api-key": "wrong api key",
};
