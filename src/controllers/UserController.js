import { asyncHandler } from "../utils/asyncHandler.js";

import {Faculty,User} from "../models/User.js"
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { errorHandler } from "../utils/errorHandler.js";

export const registration = asyncHandler(async (req, res, next) => {
  const { name, email, password, role } = req.body;
 
  if (!name || !email || !password ) {
    return next(new errorHandler("All fields are required", 400));
  }
  const existing = await User.findOne({ email });
  if (existing) {
    return next(new errorHandler("User already exists", 400));
  }
  const passwordHash = await bcrypt.hash(password, 10);
  let newUser;
  if (role === "faculty") {
    newUser = await Faculty.create({
      name,
      email,
      passwordHash,
      role: "faculty",
      verification: "pending", // default, can be omitted if schema sets it
      verificationRights: [
        { docType: "None", allowed: false } 
      ],
    });
  } else {
    newUser = await User.create({
      name,
      email,
      passwordHash,
      role: role || "student",
    });
  }
  res.status(201).json({
    success: true,
    responseData: {
      newUser,
    },
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new errorHandler("All fields are required", 400));
  }
  const user = await User.findOne({ email });
  if (!user) {
    return next(new errorHandler("User Not exists", 400));
  }
  const isValidpassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidpassword) {
    return next(new errorHandler("Invalid Credential", 400));
  }
  const tokentData = {
    id: user._id.toString(),
    role: user.role,
    email: user.email,
  };
  const token = jwt.sign(tokentData, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res
    .status(200)
    .cookie("token", token, {
      expires: new Date(
        Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      secure: true,
      sameSite: "None",
    })
    .json({
        success:true,
        responseData:{
          user,
          token
        }
    });
});

export const logout = asyncHandler(async (req, res, next) => {
    res.status(200)
      .cookie("token", "", {
        expires: new Date(Date.now()),
        httpOnly: true,
      })
      .json({
        success: true,
        message: "Logout successfull!",
      });
  })

export const getProfile=asyncHandler(async(req,res,next)=>{
    const userId=req.user.id;
    const profile=await User.findById(userId);
    res.status(200).json({
      success:true,
      responseData:profile
    })
    })

