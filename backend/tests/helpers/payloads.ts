import { testUser } from "./testUser";

// user payloads: username, password
export const validLoginPayload = {
  username: testUser.username,
  password: testUser.password,
  rememberUser: false,
};

export const invalidLoginPayload = {
  username: "invalidusername",
  password: "invalidpassword",
  rememberUser: false,
};

export const incompleteLoginPayload = {
  password: testUser.password,
  rememberUser: false,
};

// user payloads: username, passord and email
export const validSigninPayload = {
  username: testUser.username,
  password: testUser.password,
  email: testUser.email,
};

export const invalidSigninPayload = {
  username: "wrongusername",
  password: "wrongpassword",
  email: testUser.email,
};

export const incompleteSigninPayload = {
  username: testUser.username,
  password: testUser.password,
};

// traffic payloads:
export const validTrafficPayload = [
  {
    macAddress: "AA:BB:CC:DD:EE:FF",
    hostname: "DESKTOP-TEST",
    service: "https",
    protocol: "TCP",
    port: "443",
  },
];

export const invalidTrafficPayload = [
  {
    macAddress: "AABBCCDDEEFF",
    hostname: "DESKTOP-TEST",
    service: "https",
    protocol: "TCP",
    port: "443",
  },
];

export const incompleteTrafficPayload = [
  {
    macAddress: "AA:BB:CC:DD:EE:FF",
    hostname: "DESKTOP-TEST",
    service: "https",
    protocol: "TCP",
  },
];
