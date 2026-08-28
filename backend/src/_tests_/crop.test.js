import mongoose from "mongoose";
import { describe, expect, test } from "@jest/globals";
import { FarmerProfile } from "../db/models/FarmerProfile";
import { Farm } from "../db/models/farm";
import { Crop } from "../db/models/crop";
import { makeFarmer, makeFarm, makeCrop } from "./helpers/testData";
import {
  createCrop,
  updateCrop,
  getCropById,
  deleteCropById,
  listCrops,
} from "../services/crop.service";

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
  "crop_type",
  "season",
  "irrigation_system",
  "fertilizer_used",
  "pesticide_used",
];

//creating
describe("creating crops", () => {
  test("with all parameters should pass", async () => {
    const created_crop = await createCrop(makeCrop(created_farm._id));
    expect(created_crop._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_crop = await Crop.findById(created_crop._id);
    expect(found_crop).toEqual(
      expect.objectContaining(makeCrop(created_farm._id)),
    );
    expect(found_crop.createdAt).toBeInstanceOf(Date);
    expect(found_crop.updatedAt).toBeInstanceOf(Date);
  });

  test("with minimal parameters should pass", async () => {
    const crop = {
      farm: created_farm._id, 
      crop_type: "Test",
      season: "Zaid",
      irrigation_system: "Drip",
      fertilizer_used: 0,
      pesticide_used: 0,
    };
    const created_crop = await createCrop(crop);
    expect(created_crop._id).toBeInstanceOf(mongoose.Types.ObjectId);

    const found_crop = await Crop.findById(created_crop._id);
    expect(found_crop).toEqual(expect.objectContaining(crop));
    expect(found_crop.createdAt).toBeInstanceOf(Date);
    expect(found_crop.updatedAt).toBeInstanceOf(Date);
  });

  test("should fail if farm ID doesn't exist", async () => {
    await expect(
      createCrop(
        makeCrop({
          farm: "000000000000000000000000",
        }),
      ),
    ).rejects.toThrow();
  });

  test.each(requiredFields)("without %s field should fail", async (field) => {
    const sample_crop = makeCrop();
    delete sample_crop[field];

    try {
      await createCrop(sample_crop);
    } catch (err) {
      expect(err.message).toContain("is required");
    }
  });
});

//reading
describe("reading crop data", () => {
  test("with a valid ID should return the crop", async () => {
    const created_crop = await new Crop(makeCrop(created_farm._id)).save();
    const found_crop = await getCropById(created_crop._id);
    expect(found_crop.toObject()).toEqual(created_crop.toObject());
  });

  test("should fail if the id does not exist", async () => {
    const found_crop = await getCropById("000000000000000000000000");
    expect(found_crop).toEqual(null);
  });
});

//updating
describe("updating crop data", () => {
  let created_crop;
  beforeAll(async () => {
    created_crop = await new Crop(makeCrop(created_farm._id)).save();
  });

  test("should update only the specified property", async () => {
    await updateCrop(created_crop._id, {
      crop_type: "updated test - update specified property",
    });

    const updated_crop = await Crop.findById(created_crop._id);
    expect(updated_crop.crop_type).toEqual(
      "updated test - update specified property",
    );
  });

  test("should not update other properties ", async () => {
    await updateCrop(created_crop._id, {
      crop_type: "updated test - not update other properties",
    });

    const updated_crop = await Crop.findById(created_crop._id);
    expect(updated_crop.farm).toBeInstanceOf(mongoose.Types.ObjectId);
    expect(updated_crop.crop_type).toEqual(
      "updated test - not update other properties",
    );
    expect(updated_crop.variety).toEqual("Test");
    expect(updated_crop.season).toEqual("Zaid");
    expect(updated_crop.stage).toEqual("Planned");
    expect(updated_crop.planted_on).toBeInstanceOf(Date);
  });

  test("should update the updatedAt timestamp", async () => {
    await updateCrop(created_crop._id, {
      crop_type: "updated test - update updatedAt",
    });
    const updated_crop = await Crop.findById(created_crop._id);
    expect(updated_crop.updatedAt.getTime()).toBeGreaterThan(
      created_crop.updatedAt.getTime(),
    );
  });

  test("should fail if the id does not exist", async () => {
    const updated_crop = await updateCrop("000000000000000000000000", {
      crop_type: "updated test- fail if id does not exist",
    });
    expect(updated_crop).toEqual(null);
  });

  test("should fail if farm does not exist", async () => {
    try {
      await updateCrop(created_crop._id, {
        farm: "000000000000000000000000",
      });
    } catch (err) {
      expect(err).toEqual("This Farm does not exist!");
    }
  });
});

//deleting
describe("deleting crop data", () => {
  let created_crop;
  beforeAll(async () => {
    created_crop = await new Crop(makeCrop(created_farm._id)).save();
  });
  test("should delete the crop from database", async () => {
    const deleted_count = await deleteCropById(created_crop._id);
    expect(deleted_count.deletedCount).toEqual(1);

    const deleted_crop = await Crop.findById(created_crop._id);
    expect(deleted_crop).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const deleted_count = await deleteCropById("000000000000000000000000");
    expect(deleted_count.deletedCount).toEqual(0);
  });
});

//listing
describe("listing crops", () => {
  let farm1;
  let farm2;

  beforeAll(async () => {
    farm1 = await new Farm(
      makeFarm(created_farmer._id,{
        name: "First Farm For Crop",
      }),
    ).save();

    farm2 = await new Farm(
      makeFarm(created_farmer._id,{
        name: "Second Farm For Crop",
      }),
    ).save();

    await new Crop(
      makeCrop(farm1._id,{
        crop_type: "Rice",
        variety: "Basmati",
      }),
    ).save();

    await new Crop(
      makeCrop(farm1._id,{
        crop_type: "Wheat",
        variety: "Durum",
      }),
    ).save();

    await new Crop(
      makeCrop(farm2._id,{
        crop_type: "Maize",
        variety: "Sweet Corn",
      }),
    ).save();
  });

  test("should return crops belonging to the farm", async () => {
    const crops = await listCrops(farm1._id);

    expect(crops).toHaveLength(2);
    expect(
      crops.every((crop) => crop.farm.toString() === farm1._id.toString()),
    ).toBe(true);
  });

  test("should not return crops belonging to another farm", async () => {
    const crops = await listCrops(farm1._id);
    expect(crops.map((crop) => crop.name)).not.toContain("Maize");
  });

  test("should filter crops", async () => {
    const crops = await listCrops(farm1._id, {
      crop_type: "Rice",
    });

    expect(crops).toHaveLength(1);
    expect(crops[0].crop_type).toBe("Rice");
  });

  test("should apply multiple filters", async () => {
    const crops = await listCrops(farm1._id, {
      crop_type: "Rice",
      variety: "Basmati",
    });

    expect(crops).toHaveLength(1);
    expect(crops[0].crop_type).toBe("Rice");
  });

  test("should sort crops ascending", async () => {
    const crops = await listCrops(
      farm1._id,
      {},
      {
        sortBy: "crop_type",
        sortOrder: "ascending",
      },
    );

    expect(crops[0].crop_type).toBe("Rice");
    expect(crops[1].crop_type).toBe("Wheat");
  });

  test("should sort crops descending", async () => {
    const crops = await listCrops(
      farm1._id,
      {},
      {
        sortBy: "crop_type",
        sortOrder: "descending",
      },
    );

    expect(crops[0].crop_type).toBe("Wheat");
    expect(crops[1].crop_type).toBe("Rice");
  });

  test("should return an empty array if farm has no crops", async () => {
    const empty_farm = await Farm.create(
      makeFarm(created_farmer._id,{
        name: "Empty Farm For Crop",
      }),
    );

    const crops = await listCrops(empty_farm._id);

    expect(crops).toEqual([]);
  });
});
