import mongoose, { Schema } from "mongoose";

const ContentSchema = new Schema({
  title: { type: String, default: "" },
  headline: { type: String, default: "" },
});

export default mongoose.models.Content ||
  mongoose.model("Content", ContentSchema, "data");