import { asyncHandler } from "../utils/asyncHandler.js";
import Activity from '../models/Activity.js';
import { errorHandler } from "../utils/errorHandler.js";

export const getData=asyncHandler(async(req,res,next)=>
{
         const {role,id}=req.user;
        const query = role === 'student' ?
         { userId: id } : 
         { ...(req.query.status ? { status: req.query.status } : {}) };
        const items = await Activity.find(query).sort({ createdAt: -1 }).limit(200).lean();
        return res.status(200).json(items);
});

export const uploadData=asyncHandler(async (req, res, next) => {
    const body = req.body;
    const activity = await Activity.create({ ...body, userId: req.user.id });
   return res.status(201).json(activity);
});

export const updatedActivity=asyncHandler(async (req, res, next) => {
      const { id, role } = req.user;
    
      const userId=id;
      const a = await Activity.findById(req.params.id);
      if (!a)
        {
            return next(new errorHandler('Not found',404));
        }
        console.log(a.userId)
        console.log(userId)
      if (role !== 'student' || String(a.userId) !== userId)
        {
             return next(new errorHandler('Forbidden', 403));
        }
      if (!['draft','rejected','submitted'].includes(a.status)) 
        {
            return next(new errorHandler('Cannot edit approved', 400));
        }
      Object.assign(a, req.body);
      await a.save();
     return res.status(200).json(a);
  });


 export const Validator=asyncHandler(async (req, res, next) => {
      const { role } = req.user;
      if (!['faculty','admin'].includes(role)) 
        {
            return next(new errorHandler('Forbidden', 403));
        }
      const a = await Activity.findById(req.params.id);
      if (!a)
        {
            return next(new errorHandler('Not found',404));
        }
      const { decision } = req.body; // 'approved' | 'rejected'
      if (!['approved','rejected'].includes(decision))
        {
            return next(new errorHandler('Invalid Decision',400));
        }
      a.status = decision;
      await a.save();
      return res.status(200).json(a);
   
  })