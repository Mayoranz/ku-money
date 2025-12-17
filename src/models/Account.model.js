// src/models/UserAccess.model.js
import mongoose from "mongoose";

const userAccessSchema = new mongoose.Schema(
{ 
  "createdBy": { 
    "_id": { 
      "type": "ObjectId", 
      "ref": "User", 
      "required": true 
    }, 
    "email": { 
      "type": "String", 
      "required": true 
    } 
  }, 
  "title": { 
    "type": "String", 
    "required": true, 
    "trim": true 
  }, 
  "icon": { 
    "type": "String", 
    "required": true, 
    "trim": true 
  }, 
  "description": { 
    "type": "String", 
    "default": "", 
    "trim": true 
  }, 
  "balance": { 
    "type": "Number", 
    "default": 0 
  }, 
  "createdAt": { 
    "type": "Date" 
  }, 
  "updatedAt": { 
    "type": "Date" 
  } 
} 
,
  { timestamps: true }
);

const UserAccess = mongoose.model("UserAccess", userAccessSchema);

export default UserAccess;
