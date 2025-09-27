import mongoose from "mongoose";
import { Schema } from "mongoose";
const urlSchema = new mongoose.Schema({
  longUrl: {
    type: String,
    trim: true,
  },
  shortUrl: {
    type: String,
    unique: true,
    trim: true,
  },
  shortCode:{
    type:String,
    required:true,
    unique:true
  },
  clicks: {
    type: Number,
    default: 0,
  },
  createdAt:{
    type:Date,
    default:Date.now
  },
  expiresAt: { type: Date, default: Date.now, index: { expires: "30d" } },
});
const Url = mongoose.model("Url", urlSchema);
export default Url;
