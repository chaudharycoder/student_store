import { asyncHandler } from "../utils/asyncHandler.js";

import {Faculty,User} from "../models/User.js"

import { errorHandler } from "../utils/errorHandler.js";

export const getAllfaculty=asyncHandler(async(req,res,next)=>{
    const {role}=req.user;
    if (role!="admin") 
      {
          return next(new errorHandler('Forbidden', 403));
      }
    const faculty=await Faculty.find();
    return res.status(200).json({faculty:faculty})
  });

  export const getAllStudent=asyncHandler(async(req,res,next)=>{
    const {role}=req.user;
    if (role!="admin") 
      {
          return next(new errorHandler('Forbidden', 403));
      }
    const user=await User.find();
    return res.status(200).json({user:user})
  });

  export const facultyApprove = asyncHandler(async (req, res, next) => {
    const { role } = req.user;
  
    // Only admin can approve faculty
    if (role !== "admin") {
      return next(new errorHandler("Forbidden", 403));
    }
  
    const facultyId = req.params.id;
    const faculty = await Faculty.findById(facultyId);
    if (!faculty) {
      return next(new errorHandler("Faculty not found", 404));
    }
  
    const { verify, doctype } = req.body;
    faculty.verification = verify;
  
    // Find if this docType already exists in rights
    const existing = faculty.verificationRights.find(
      (r) => r.docType === doctype
    );
  
    if(!existing) {
        faculty.verificationRights = faculty.verificationRights.filter(
            (r) => r.docType !== "None"
          );
      faculty.verificationRights.push({ docType: doctype, allowed: true }); // add new right
    }
  
    await faculty.save();
  
    return res.status(200).json({ success: true, faculty });
  });
  