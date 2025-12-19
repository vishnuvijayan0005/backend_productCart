import { reguser } from '../helpers/authHelper.js';
import User from "../model/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const userregistration = async (req, res) => {
  try {
    const user = await reguser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      }
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Registration failed"
    });
  }
};

export const userlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    

    const userData = await User.findOne({ email });

    if (!userData) {
      return res.status(401).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, userData.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: userData._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message:'Successfully Logged in',
      token,
      user: {
        id: userData._id,
        name: userData.name,
        email: userData.email,
        role:userData.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};
