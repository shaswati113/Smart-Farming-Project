import mongoose from "mongoose";
import { beforeAll, describe, expect, test } from "@jest/globals";
import { FarmerProfile } from "../db/models/FarmerProfile";
import { Farm } from "../db/models/farm";
import { makeFarmer, makeFarm } from "./helpers/testData";

import {
  createFarm,
  updateFarmById,
  getFarmById,
  deleteFarmById,
  listFarm,
} from "../services/farm.service";

//sample farmer data and farm
let created_farmer;
beforeAll(async () => {
  created_farmer = await new FarmerProfile(makeFarmer()).save();
});

const requiredFields = ["farmer", "name", "region", "altitude"];

//creating
describe("creating farms", () => {
  test("with all parameters should pass", async () => {
    const farm = {
      farmer: created_farmer._id,
      name: "Test Farm",
      region: "South",
      farm_location: {
        type: "Point",
        coordinates: [-73.856077, 40.848447],
      },
      farm_size: 0,
      water_source: "Test",
      altitude: 0,
    };
    const created_farm = await createFarm(farm);
    expect(created_farm._id).toBeInstanceOf(mongoose.Types.ObjectId);
    expect(created_farm).toEqual(expect.objectContaining(farm));
    expect(created_farm.createdAt).toBeInstanceOf(Date);
    expect(created_farm.updatedAt).toBeInstanceOf(Date);
  });

  test("with minimal parameters should pass", async () => {
    const farm = {
      farmer: created_farmer._id,
      region: "South",
      name: created_farmer._id + "farmer",
      altitude: 0,
    };
    const created_farm = await createFarm(farm);
    expect(created_farm._id).toBeInstanceOf(mongoose.Types.ObjectId);
    expect(created_farm).not.toBeNull();
    expect(created_farm).toEqual(expect.objectContaining(farm));
    expect(created_farm.createdAt).toBeInstanceOf(Date);
    expect(created_farm.updatedAt).toBeInstanceOf(Date);
  });

  test("should fail if farmer ID is doesn't exist", async () => {
    try {
      await createFarm({
        farmer: "000000000000000000000000",
        name: "Nonexistent Farmer Farm",
        region: "South",
        altitude: 0,
      });
    } catch (err) {
      expect(err).toEqual("This Farmer Profile does not exist!");
    }
  });

  test.each(requiredFields)("without %s field should fail", async (field) => {
    const sample_farm = makeFarm(created_farmer._id);
    delete sample_farm[field];

    try {
      await createFarm(sample_farm);
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.message).toContain("is required");
    }
  });

  test("with duplicate name should fail ", async () => {
    const created_farm = await createFarm(makeFarm(created_farmer._id));
    const duplicate_farm = makeFarm(created_farmer._id, {
      name: created_farm.name,
    });
    try {
      await createFarm(duplicate_farm);
    } catch (err) {
      expect(err.code).toBe(11000);
      expect(err.errmsg).toContain("duplicate key error");
    }
  });
});

//reading
describe("reading farm data", () => {
  test("with a valid ID should return the Farm", async () => {
    const created_farm = await new Farm(makeFarm(created_farmer._id)).save();
    const found_farm = await getFarmById(created_farm._id);
    expect(found_farm.toObject()).toEqual(created_farm.toObject());
  });

  test("should fail if the id does not exist", async () => {
    const found_farm = await getFarmById("000000000000000000000000");
    expect(found_farm).toEqual(null);
  });
});

//updating
describe("updating farm data", () => {
  let created_farm;
  beforeEach(async () => {
    created_farm = await new Farm(makeFarm(created_farmer._id)).save();
  });
  test("should update only the specified property", async () => {
    await updateFarmById(created_farm._id, {
      name: "updated test - update specified property",
    });

    const updated_farm = await Farm.findById(created_farm._id);
    expect(updated_farm.name).toEqual(
      "updated test - update specified property",
    );
  });

  test("should not update other properties ", async () => {
    await updateFarmById(created_farm._id, {
      name: "updated test - not update other properties",
    });

    const updated_farm = await Farm.findById(created_farm._id);
    expect(updated_farm.farmer).toBeInstanceOf(mongoose.Types.ObjectId);
    expect(updated_farm.name).toEqual(
      "updated test - not update other properties",
    );
    expect(updated_farm.region).toEqual("South");
    expect(updated_farm.farm_location).toEqual({
      type: "Point",
      coordinates: [-73.856077, 40.848447],
    });
    expect(updated_farm.farm_size).toBe(0);
    expect(updated_farm.water_source).toEqual("Test");
    expect(updated_farm.altitude).toBe(0);
  });

  test("should update the updatedAt timestamp", async () => {
    await updateFarmById(created_farm._id, {
      name: "updated test - update updatedAt",
    });
    const updated_farm = await Farm.findById(created_farm._id);
    expect(updated_farm.updatedAt.getTime()).toBeGreaterThan(
      created_farm.updatedAt.getTime(),
    );
  });

  test("should fail if the id does not exist", async () => {
    const updated_farm = await updateFarmById("000000000000000000000000", {
      name: "updated test- fail if id does not exist",
    });
    expect(updated_farm).toEqual(null);
  });

  test("should fail if farmer does not exist", async () => {
    try {
      await updateFarmById(created_farm._id, {
        farmer: "000000000000000000000000",
      });
    } catch (err) {
      expect(err).toEqual("This Farmer Profile does not exist!");
    }
  });
});

//deleting
describe("deleting farm data", () => {
  let created_farm;
  beforeAll(async () => {
    created_farm = await new Farm(makeFarm(created_farmer._id)).save();
  });
  test("should delete the user from database", async () => {
    const deleted_count = await deleteFarmById(created_farm._id);
    expect(deleted_count.deletedCount).toEqual(1);

    const deleted_farm = await Farm.findById(created_farm._id);
    expect(deleted_farm).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const deleted_count = await deleteFarmById("000000000000000000000000");
    expect(deleted_count.deletedCount).toEqual(0);
  });
});

//listing
describe("listing farms", () => {
  let farmer1;
  let farmer2;

  beforeAll(async () => {
    // await FarmerProfile.deleteMany({});
    // await Farm.deleteMany({});

    farmer1 = await FarmerProfile.create(makeFarmer());
    farmer2 = await FarmerProfile.create(makeFarmer());

    await Farm.create(
      makeFarm(farmer1._id, {
        name: "Farm A",
        region: "North",
        altitude: 10,
      }),
    );

    await Farm.create(
      makeFarm(farmer1._id, {
        name: "Farm B",
        region: "South",
        altitude: 20,
      }),
    );
  });

  test("should return only farms belonging to farmer", async () => {
    const farms = await listFarm(farmer1._id);
    expect(farms).toHaveLength(2);
    expect(
      farms.every((farm) => farm.farmer.toString() === farmer1._id.toString()),
    ).toBe(true);
  });

  test("should filter farms", async () => {
    const farms = await listFarm(farmer1._id, {
      region: "North",
    });

    expect(farms).toHaveLength(1);
    expect(farms[0].name).toBe("Farm A");
  });

  test("should apply multiple filters", async () => {
    const farms = await listFarm(farmer1._id, {
      region: "South",
    });

    expect(farms).toHaveLength(1);
    expect(farms[0].name).toBe("Farm B");
  });

  test("should sort farms by altitude ascending", async () => {
    const farms = await listFarm(
      farmer1._id,
      {},
      {
        sortBy: "altitude",
        sortOrder: "ascending",
      },
    );

    expect(farms[0].altitude).toBe(10);
    expect(farms[1].altitude).toBe(20);
  });

  test("should sort farms by altitude descending", async () => {
    const farms = await listFarm(
      farmer1._id,
      {},
      {
        sortBy: "altitude",
        sortOrder: "descending",
      },
    );

    expect(farms[0].altitude).toBe(20);
    expect(farms[1].altitude).toBe(10);
  });

  test("should return an empty array if farmer has no farms", async () => {
    const farms = await listFarm(farmer2._id);
    expect(farms).toEqual([]);
  });

  test("should not return farms belonging to another farmer", async () => {
    const farms = await listFarm(farmer1._id);
    expect(farms.map((farm) => farm.name)).not.toContain("Farm C");
  });
});
