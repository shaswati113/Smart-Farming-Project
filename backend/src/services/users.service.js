import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../db/models/user";

export async function createUser(username, password) {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;
  if (!passwordRegex.test(password)) {
    throw new Error("Invalid Password!");
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    password: hashedPassword,
  });

  return await user.save();
}

export async function loginUser({ username, password }) {
  const user = await User.findOne({ username });
  if (!user) throw new Error("Invalid username!");

  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) throw new Error("Invalid Password!");

  const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });

  return token;
}
export async function getUser(id) {
  return await User.findById({ _id: id });
}
export async function updateUser(id, updates) {
  if (updates.password) {
    updates.password = await bcrypt.hash(updates.password, 10);
  }

  return await User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
}

export async function deleteUser(id) {
  return await User.deleteOne({ _id: id });
}
