import User from "../model/userSchema.js";
import bcrypt from "bcrypt";

export const reguser = async (userdata) => {
  const { name, email, password } = userdata;

  if (!email || !password) {
    throw new Error("All fields are required");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  return user;   
};
