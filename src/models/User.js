import mongoose from "mongoose";
const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    name: { 
      type: String, 
      required: true
     },
    email: { 
      type: String,
       unique: true,
        required: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
       },
    passwordHash: { 
      type: String,
       required: true
       },

    role: {
      type: String,
      enum: ["student", "faculty"],
      default: "student",
      required: true,
    },
    regNo: String,
    dept: String,
    avatarUrl: String,
  },
  { timestamps: true }
);
const User=mongoose.model("User", UserSchema)



const FacultySchema = new Schema({
  verification: {
    type: String,
    enum: ["pending","completed", "rejected"],
    default: "pending",
  },  verificationRights: [
    {
      docType: {
        type: String,
        enum: [
          "conference","workshop","mooc","internship","club",
          "competition","volunteer","project","leadership","certification","None"
        ],
        default: "None",
        required: true
      },
      allowed: { type: Boolean, default: false },
    }
  ],
  designation: String,
}, { timestamps: true });


 const Faculty = User.discriminator("faculty", FacultySchema);
export { User, Faculty }; 
