import { DB_URI } from "./config/env.js";
import mongoose from "mongoose";
const connectToDatabase = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("DB running");
  } catch (error) {
    console.log(error);
  }
};
export default connectToDatabase;
