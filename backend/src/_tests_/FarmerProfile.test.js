import mongoose from "mongoose";
import { beforeAll, describe, expect, test } from "@jest/globals";
import {
  createFarmer,
  getFarmerById,
  updateFarmerById,
  deleteFarmerById,
} from "../services/FarmerProfile.service";
import { FarmerProfile } from "../db/models/FarmerProfile.js";
import { makeFarmer } from "./helpers/testData";

const requiredFields = ["username", "name", "email", "phone", "address"];

//creating
describe("create farmer profile", () => {
  test("with all parameters should pass", async () => {
    const farmer = makeFarmer();
    const created_farmer = await createFarmer(farmer);
    expect(created_farmer._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(found_farmer).toEqual(expect.objectContaining(farmer));
    expect(found_farmer.createdAt).toBeInstanceOf(Date);
    expect(found_farmer.updatedAt).toBeInstanceOf(Date);
  });

  test.each(requiredFields)("without %s field should fail", async (field) => {
    const farmer = makeFarmer();
    delete farmer[field];

    try {
      await createFarmer(farmer);
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.message).toContain("is required");
    }
  });

  test("with duplicate username should fail ", async () => {
    await FarmerProfile.deleteMany({});
    const farmer = makeFarmer();
    await createFarmer(farmer);

    const duplicate_farmer = makeFarmer({
      username: farmer.username,
    });

    try {
      await createFarmer(duplicate_farmer);
    } catch (err) {
      expect(err.code).toBe(11000);
      expect(err.errmsg).toContain("duplicate key error");
    }
  });

  test("with duplicate email should fail ", async () => {
    const farmer = makeFarmer();
    const created_farmer = await createFarmer(farmer);

    const duplicate_farmer = makeFarmer({
      username: "duplicate test",
      email: created_farmer.email,
    });

    try {
      await createFarmer(duplicate_farmer);
    } catch (err) {
      expect(err.code).toBe(11000);
      expect(err.errmsg).toContain("duplicate key error");
    }
  });

  test("with minimal parameters should pass", async () => {
    const farmer = {
      username: "test",
      name: "test_farmer",
      email: "test@example.com",
      phone: "1234567890",
      address: "test_text",
    };

    const created_farmer = await createFarmer(farmer);
    expect(created_farmer._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(found_farmer).toEqual(expect.objectContaining(farmer));
    expect(found_farmer.createdAt).toBeInstanceOf(Date);
    expect(found_farmer.updatedAt).toBeInstanceOf(Date);
  });
});

//reading
describe("reading farmer profile", () => {
  test("with a valid ID should return the Farmer Profile", async () => {
    let created_farmer = await new FarmerProfile(makeFarmer()).save();
    const found_farmer = await getFarmerById(created_farmer._id);
    expect(found_farmer.toObject()).toEqual(created_farmer.toObject());
  });

  test("should fail if the id does not exist", async () => {
    const found_farmer = await getFarmerById("000000000000000000000000");
    expect(found_farmer).toEqual(null);
  });
});

//updating
describe("updating farmer profile", () => {
  let created_farmer;
  beforeAll(async () => {
    created_farmer = await new FarmerProfile(makeFarmer()).save();
  });

  test("should update only the specified property", async () => {
    await updateFarmerById(created_farmer._id, {
      username: "updated test - update specified property",
    });

    const updated_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(updated_farmer.username).toEqual(
      "updated test - update specified property",
    );
  });

  test("should not update other properties ", async () => {
    await updateFarmerById(created_farmer._id, {
      username: "updated test - not update other properties",
    });
    const updated_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(updated_farmer.name).toEqual("test farmer");
    expect(updated_farmer.phone).toEqual("1234567890");
    expect(updated_farmer.address).toEqual("test_text");
  });

  test("should update the updatedAt timestamp", async () => {
    await updateFarmerById(created_farmer._id, {
      username: "updated test - update updatedAt",
    });
    const updated_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(updated_farmer.updatedAt.getTime()).toBeGreaterThan(
      created_farmer.updatedAt.getTime(),
    );
  });

  test("should fail if the id does not exist", async () => {
    const updated_farmer = await updateFarmerById("000000000000000000000000", {
      username: "updated test- fail if id does not exist",
    });
    expect(updated_farmer).toEqual(null);
  });
});

//deleting
describe("deleting farmer profile", () => {
  test("should delete the user from database", async () => {
    const created_farmer = await new FarmerProfile(makeFarmer()).save();
    await deleteFarmerById(created_farmer._id);

    const deleted_farmer = await FarmerProfile.findById(created_farmer._id);
    expect(deleted_farmer).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const deleted_count = await deleteFarmerById("000000000000000000000000");
    expect(deleted_count.deletedCount).toEqual(0);
  });
});
