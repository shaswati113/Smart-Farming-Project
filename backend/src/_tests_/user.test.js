import mongoose from "mongoose";
import { describe, expect, test } from "@jest/globals";
import {
  createUser,
  loginUser,
  deleteUser,
  getUser,
  updateUser,
} from "../services/users.service";
import bcrypt from "bcrypt";
import { User } from "../db/models/user";

const requiredFields = ["username", "password"];

const makeUser = (overrides = {}) => ({
  username: `testuser_${Date.now()}_${Math.random().toString(36).slice(2)}`,
  password: "Password123!",
  ...overrides,
});

//creating
describe("create user profile", () => {
  test("should hash the password", async () => {
    const userData = makeUser();
    const user = await createUser(userData.username, userData.password);
    expect(user.password).not.toBe(userData.password);

    const matches = await bcrypt.compare(userData.password, user.password);
    expect(matches).toBe(true);
  });

  test.each(requiredFields)("without %s field should fail", async (field) => {
    const user = makeUser();
    delete user[field];
    await expect(createUser(user)).rejects.toThrow("Invalid Password!");
  });

  test("with duplicate username should fail ", async () => {
    const userData = makeUser();
    await createUser(userData.username, userData.password);

    const duplicate_user = makeUser({
      username: userData.username,
    });
    0;

    try {
      await createUser(duplicate_user.username, duplicate_user.password);
    } catch (err) {
      expect(err.code).toBe(11000);
      expect(err.errmsg).toContain("duplicate key error");
    }
  });
});

//reading
describe("reading user profile", () => {
  test("with a valid ID should return the user Profile", async () => {
    const userData = makeUser();
    const user = await createUser(userData.username, userData.password);

    const found_user = await getUser(user._id);
    expect(found_user.toObject()).toEqual(user.toObject());
  });

  test("should fail if the id does not exist", async () => {
    const found_user = await getUser("000000000000000000000000");
    expect(found_user).toEqual(null);
  });
});

//updating
describe("updating user profile", () => {
  let created_user;
  beforeAll(async () => {
    await User.deleteMany({});
    const userData = makeUser();
    created_user = await createUser(userData.username, userData.password);
  });

  test("should update only the specified property", async () => {
    await updateUser(created_user._id, {
      username: "updated test - update specified property",
    });

    const updated_user = await User.findById(created_user._id);
    expect(updated_user.username).toEqual(
      "updated test - update specified property",
    );
  });

  test("should not update other properties ", async () => {
    await updateUser(created_user._id, {
      username: "updated test - not update other properties",
    });
    const updated_user = await User.findById(created_user._id);
    expect(updated_user.password).toBe(created_user.password);
  });

  test("should fail if the id does not exist", async () => {
    const updated_user = await updateUser("000000000000000000000000", {
      username: "updated test- fail if id does not exist",
    });
    expect(updated_user).toEqual(null);
  });
});

//login
describe("logging in user", () => {
  beforeAll(async () => {
    process.env.JWT_SECRET = "test-secret";
  });
  test("should fail if username does not exist", async () => {
    await expect(
      loginUser({
        username: "000000000000000000000000",
        password: makeUser().password,
      }),
    ).rejects.toThrow("Invalid username!");
  });


  test("should fail if username and password combination does not exist", async () => {
    const user1Data = makeUser({
      username: "user1",
      password: "User1-Password123!",
    });

    await createUser(user1Data.username, user1Data.password);

    await expect(
      loginUser({
        username: user1Data.username,
        password: "Wrong Password",
      }),
    ).rejects.toThrow("Invalid Password!");
  });
  test("should pass with correct username and password combination", async () => {
    const userData = makeUser({
      username: "usertest",
      password: "UserTest-Password123!",
    });

    await createUser(userData.username, userData.password);
    const found_user = await loginUser({
      username: userData.username,
      password: userData.password,
    });
    expect(found_user).toBeDefined();
    expect(typeof found_user).toBe("string");
  });
});

//deleting
describe("deleting user profile", () => {
  test("should delete the user from database", async () => {
    await User.deleteMany({});
    const created_user = await new User(makeUser()).save();
    await deleteUser(created_user._id);

    const deleted_user = await User.findById(created_user._id);
    expect(deleted_user).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const deleted_count = await deleteUser("000000000000000000000000");
    expect(deleted_count.deletedCount).toEqual(0);
  });
});
