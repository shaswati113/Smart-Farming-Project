import { Farm } from "../db/models/farm.js";
import { FarmerProfile } from "../db/models/FarmerProfile.js";
 
export async function createFarm({
  farmer,
  name,
  region,
  farm_location,
  farm_size,
  soil_type,
  water_source,
  altitude,
}) {
  const found_farmer = FarmerProfile.findById(farmer);
  if (!found_farmer) {
    throw new Error("This Farmer Profile does not exist!");
  } else {
    const farm = new Farm({
      farmer,
      name,
      region,
      farm_location,
      farm_size,
      soil_type,
      water_source,
      altitude,
    });

    return await farm.save();
  }
}

export async function updateFarmById(
  id,
  {
    farmer,
    name,
    region,
    farm_location,
    farm_size,
    soil_type,
    water_source,
    altitude,
  },
) {
  const found_farmer = FarmerProfile.findById(farmer);
  if (!found_farmer) {
    throw new Error("This Farmer Profile does not exist!");
  } else {
    return await Farm.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          farmer,
          name,
          region,
          farm_location,
          farm_size,
          soil_type,
          water_source,
          altitude,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );
  }
}

export async function deleteFarmById(id) {
  return await Farm.deleteOne({ _id: id });
}

export async function getFarmById(id) {
  return await Farm.findById({ _id: id });
}
export async function listFarm(
  farmerId,
  filters = {},
  { sortBy = "createdAt", sortOrder = "descending" } = {},
) {
  const query = {
    farmer: farmerId,
    ...filters,
  };
  return await Farm.find(query).sort({ [sortBy]: sortOrder });
}
