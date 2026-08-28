import { FarmerProfile } from "../db/models/FarmerProfile";

export async function createFarmer({ username, name, email, phone, address }) {
  const farmer = new FarmerProfile({ username, name, email, phone, address });
  return await farmer.save();
}

export async function getFarmerById(id) {
  return await FarmerProfile.findById({ _id: id });
}

export async function updateFarmerById(id, { username, name, email, phone, address }) {
  return await FarmerProfile.findOneAndUpdate(
    { _id: id },
    {
      $set: {
        username,
        name,
        email,
        phone,
        address,
      },
    },
    {
      new: true,
      runValidators: true,
    },  
  );
}

export async function deleteFarmerById(id) {
  return await FarmerProfile.deleteOne({ _id: id });
}
