import mongoose from "mongoose";
import { describe, expect, test } from "@jest/globals";
import { FarmerProfile } from "../db/models/FarmerProfile";
import { Farm } from "../db/models/farm";
import { Soil } from "../db/models/soil";
import { makeFarmer, makeFarm, makeSoil } from "./helpers/testData";
import {
  farmSoil,
  getSoil,
  updateSoil,
  deleteSoil,
  listSoil,
} from "../services/soil.service";

let created_farmer;
let created_farm;

beforeAll(async () => {
  // await FarmerProfile.deleteMany({});
  // await Farm.deleteMany({});
  created_farmer = await new FarmerProfile(makeFarmer()).save();
  created_farm = await new Farm(makeFarm(created_farmer._id)).save();
});

const requiredFields = [
  "farm",
  "soil_type",
  "soil_moisture",
  "soil_ph",
  "nitrogen",
  "phosphorus",
  "potassium",
  "organic_carbon",
];

//creating
describe("creating soil", () => {
  test("with all parameters should pass", async () => {
    const soil = {
      farm: created_farm._id,
      soil_type: "Loamy",
      soil_moisture: 0,
      soil_ph: 0,
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0,
      organic_carbon: 0,
    };
    const created_soil = await farmSoil(soil);
    expect(created_soil._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_soil = await Soil.findById(created_soil._id);
    expect(found_soil).toEqual(expect.objectContaining(soil));
    expect(found_soil.createdAt).toBeInstanceOf(Date);
    expect(found_soil.updatedAt).toBeInstanceOf(Date);
  });
 
  test("with minimal parameters should pass", async () => {
    const soil = {
      farm: created_farm._id,
      soil_type: "Loamy",
      soil_moisture: 0,
      soil_ph: 0,
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0,
      organic_carbon: 0,
    };
    const created_soil = await farmSoil(soil);
    expect(created_soil._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_soil = await Soil.findById(created_soil._id);
    expect(found_soil).toEqual(expect.objectContaining(soil));
    expect(found_soil.createdAt).toBeInstanceOf(Date);
    expect(found_soil.updatedAt).toBeInstanceOf(Date);
  });

  test("should fail if farm ID doesn't exist", async () => {
    try {
      await farmSoil({
        farm: "000000000000000000000000",
        soil_type: "Loamy",
        soil_moisture: 0,
        soil_ph: 0,
        nitrogen: 0,
        phosphorus: 0,
        potassium: 0,
        organic_carbon: 0,
      });
    } catch (err) {
      expect(err).toEqual("This Farm does not exist!");
    }
  });

  test.each(requiredFields)("without %s field should fail", async (field) => {
    await Soil.deleteMany({});
    const sample_Soil = makeSoil();
    delete sample_Soil[field];

    try {
      await farmSoil(sample_Soil);
    } catch (err) {
      expect(err.message).toContain("is required");
    }
  });
});

//reading
describe("reading Soil data", () => {
  test("with a valid ID should return the Soil", async () => {
    await Soil.deleteMany({});
    const created_soil = await new Soil(makeSoil(created_farm._id)).save();
    const found_soil = await getSoil(created_soil._id);
    expect(found_soil.toObject()).toEqual(created_soil.toObject());
  });

  test("should fail if the id does not exist", async () => {
    const found_soil = await getSoil("000000000000000000000000");
    expect(found_soil).toEqual(null);
  });
});

//updating
describe("updating Soil data", () => {
  let created_soil;
  beforeAll(async () => {
    await Soil.deleteMany({});
    created_soil = await new Soil(makeSoil(created_farm._id)).save();
  });

  test("should update only the specified property", async () => {
    await updateSoil(created_soil._id, {
      soil_ph: 1,
    });

    const updated_Soil = await Soil.findById(created_soil._id);
    expect(updated_Soil.soil_ph).toBe(1);
  });

  test("should not update other properties ", async () => {
    await updateSoil(created_soil._id, {
      soil_ph: 7,
    });

    const updated_Soil = await Soil.findById(created_soil._id);
    expect(updated_Soil.farm).toBeInstanceOf(mongoose.Types.ObjectId);
    expect(updated_Soil.soil_ph).toBe(7);
    expect(updated_Soil.nitrogen).toBe(0);
    expect(updated_Soil.organic_carbon).toBe(0);
  });

  test("should update the updatedAt timestamp", async () => {
    await updateSoil(created_soil._id, {
      Soil_type: "updated test - update updatedAt",
    });
    const updated_Soil = await Soil.findById(created_soil._id);
    expect(updated_Soil.updatedAt.getTime()).toBeGreaterThan(
      created_soil.updatedAt.getTime(),
    );
  });

  test("should fail if the id does not exist", async () => {
    const updated_Soil = await updateSoil("000000000000000000000000", {
      Soil_type: "updated test- fail if id does not exist",
    });
    expect(updated_Soil).toEqual(null);
  });

  test("should fail if farm does not exist", async () => {
    try {
      await updateSoil(created_soil._id, {
        farm: "000000000000000000000000",
      });
    } catch (err) {
      expect(err).toEqual("This Farm does not exist!");
    }
  });
});

//deleting
describe("deleting Soil data", () => {
  let created_soil;
  beforeAll(async () => {
    await Soil.deleteMany({});
    created_soil = await new Soil(makeSoil(created_farm._id)).save();
  });
  test("should delete the Soil from database", async () => {
    const deleted_count = await deleteSoil(created_soil._id);
    expect(deleted_count.deletedCount).toEqual(1);

    const deleted_Soil = await Soil.findById(created_soil._id);
    expect(deleted_Soil).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const deleted_count = await deleteSoil("000000000000000000000000");
    expect(deleted_count.deletedCount).toEqual(0);
  });
});

//listing
describe("listing soil", () => {
  let farm1;
  let farm2;

  beforeAll(async () => {
    await Soil.deleteMany({});
    //await Farm.deleteMany({});

    farm1 = await new Farm(
      makeFarm(created_farmer._id, {
        name: "First Farm",
      }),
    ).save();

    farm2 = await new Farm(
      makeFarm(created_farmer._id, {
        name: "Second Farm",
      }),
    ).save();

    await new Soil(
      makeSoil(farm1._id, {
        soil_type: "Sandy",
        soil_moisture: 0.7,
        soil_ph: 8,
      }),
    ).save();

    await new Soil(
      makeSoil(farm1._id, {
        soil_type: "Silt",
        soil_moisture: 0.9,
        soil_ph: 5,
      }),
    ).save();

    await new Soil(
      makeSoil(farm2._id, {
        soil_moisture: 0.11,
        soil_ph: 7.9,
      }),
    ).save();
  });

  test("should return soil belonging to the farm", async () => {
    const soils = await listSoil(farm1._id);
    expect(soils).toHaveLength(2);
    expect(
      soils.every((soil) => soil.farm.toString() == farm1._id.toString()),
    ).toBe(true);
  });

  test("should not return soil belonging to another farm", async () => {
    const soils = await listSoil(farm1._id);
    expect(soils.map((soil) => soil.name)).not.toContain("Loamy");
  });

  test("should filter soil", async () => {
    const soils = await listSoil(farm1._id, {
      soil_type: "Sandy",
    });

    expect(soils).toHaveLength(1);
    expect(soils[0].soil_type).toBe("Sandy");
  });

  test("should apply multiple filters", async () => {
    const soils = await listSoil(farm1._id, {
      soil_type: "Sandy",
      soil_ph: {
        $gte: 5,
      },
    });

    expect(soils).toHaveLength(1);
    expect(soils[0].soil_type).toBe("Sandy");
  });

  test("should sort soil ascending", async () => {
    const soil = await listSoil(
      farm1._id,
      {},
      {
        sortBy: "soil_ph",
        sortOrder: "ascending",
      },
    );

    expect(soil[0].soil_ph).toBe(5);
    expect(soil[1].soil_ph).toBe(8);
  });

  test("should sort soil descending", async () => {
    const soil = await listSoil(
      farm1._id,
      {},
      {
        sortBy: "soil_moisture",
        sortOrder: "descending",
      },
    );

    expect(soil[0].soil_moisture).toBe(0.9);
    expect(soil[1].soil_moisture).toBe(0.7);
  });

  test("should return an empty array if farm has no soil", async () => {
    const empty_farm = await Farm.create(
      makeFarm(created_farmer._id, {
        name: "Empty Farm",
      }),
    );

    const soil = await listSoil(empty_farm._id);

    expect(soil).toEqual([]);
  });
});
