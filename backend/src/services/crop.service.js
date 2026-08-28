import { Crop } from "../db/models/crop.js";
import { Farm } from "../db/models/farm.js";

export async function createCrop({
  farm,
  crop_type,
  variety,
  season,
  stage,
  planted_on,
  expected_harvest,
  area_allocated,
  irrigation_system,
  fertilizer_used,
  pesticide_used,
}) {
  const found_farm = Farm.findById(farm);
  if (!found_farm) {
    throw new Error("This Farm does not exist!");
  } else {
    const crop = new Crop({
      farm,
      crop_type,
      variety,
      season,
      stage,
      planted_on,
      expected_harvest,
      area_allocated,
      irrigation_system,
      fertilizer_used,
      pesticide_used,
    });

    return await crop.save();
  }
}

export async function updateCrop(
  cropId,
  {
    farm,
    crop_type,
    variety,
    season,
    stage,
    planted_on,
    expected_harvest,
    area_allocated,
    irrigation_system,
    fertilizer_used,
    pesticide_used,
  },
) {
  const found_farm = Farm.findById(farm);
  if (!found_farm) {
    throw new Error("This Farm does not exist!");
  } else {
    return await Crop.findByIdAndUpdate(
      { _id: cropId },
      {
        $set: {
          farm,
          crop_type,
          variety,
          season,
          stage,
          planted_on,
          expected_harvest,
          area_allocated,
          irrigation_system,
          fertilizer_used,
          pesticide_used,
        },
      },
      { new: true, runValidators: true },
    );
  }
}

export async function deleteCropById(cropId) {
  return await Crop.deleteOne({ _id: cropId });
}

export async function getCropById(id) {
  return await Crop.findById({ _id: id });
}

export async function listCrops(
  farmId,
  filters = {},
  { sortBy = "createdAt", sortOrder = "descending" } = {},
) {
  const query = {
    farm: farmId,
    ...filters,
  };
  return await Crop.find(query).sort({ [sortBy]: sortOrder });
}
