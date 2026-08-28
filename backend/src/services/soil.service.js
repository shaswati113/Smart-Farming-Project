import { Soil } from "../db/models/soil.js";
import { Farm } from "../db/models/farm.js";

export async function farmSoil({
  farm,
  soil_type,
  soil_moisture,
  soil_ph,
  nitrogen,
  phosphorus,
  potassium,
  organic_carbon,
}) { 
  const found_farm = Farm.findById(farm);
  if (!found_farm) {
    throw new Error("This Farm does not exist!");
  } else {
    const soil = new Soil({
      farm,
      soil_type,
      soil_moisture,
      soil_ph,
      nitrogen,
      phosphorus,
      potassium,
      organic_carbon,
    });
    return await soil.save();
  }
}

export async function listSoil(
  farm,
  filters = {},
  { sortBy = "createdAt", sortOrder = "descending" } = {},
) {
  const query = {
    farm: farm,
    ...filters,
  };
  return await Soil.find(query).sort({ [sortBy]: sortOrder });
}

export async function getSoil(id) {
  return await Soil.findById({ _id: id });
}

export async function updateSoil(
  id,
  { soil_moisture, soil_ph, nitrogen, phosphorus, potassium, organic_carbon },
) {
  return await Soil.findByIdAndUpdate(
    { _id: id },
    {
      $set: {
        soil_moisture,
        soil_ph,
        nitrogen,
        phosphorus,
        potassium,
        organic_carbon,
      },
    },
    {
      new:true,
      runValidators:true
    }
  );
}

export async function deleteSoil(id) {
  return await Soil.deleteOne({ _id: id });
}
