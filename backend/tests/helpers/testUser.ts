import argon2 from "argon2";
import prisma from "../../src/database/database";

export const testUser = {
  username: "username",
  password: "password",
  email: "example@gmail.com",
};

export async function createTestUser() {
  const hashedPassword = await argon2.hash("password");

  return await prisma.users.create({
    data: {
      username: "username",
      password: hashedPassword,
      email: "example@gmail.com",
    },
  });
}

export async function deleteTestUser() {
  await prisma.users.deleteMany({
    where: {
      username: "username",
    },
  });
}
