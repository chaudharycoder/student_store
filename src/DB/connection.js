import mongoose from "mongoose";
// import { asyncHandler } from "../utils/asyncHandler.js";


// export const connectDB=asyncHandler(
// async(req, res, next)=>
// {
//     const MONGO_URI = process.env.MONGO_URI ;
//     const instance= await mongoose.connect(MONGO_URI);
//     console.log(`MongoDB connected:${instance.connection.host}`)
// }    
// );
export const connectDB=async()=>{
    try{
    
        const MONGO_URI = process.env.MONGO_URI ;
        if (!MONGO_URI) {
            throw new Error("❌ MONGO_URI is not defined. Did you create server/.env?");
          }
        const instance= await mongoose.connect(MONGO_URI);
        console.log(`MongoDB connected:${instance.connection.host}`)
    }
    catch(error)
    {
        console.log(error)
    }
}