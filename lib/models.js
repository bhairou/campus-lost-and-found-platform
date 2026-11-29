import mongoose from "mongoose";
const { Schema, models, model } = mongoose;
export const User = models.User || model("User", new Schema({
  name: String, email: { type: String, unique: true }, password: String, role: { type: String, default: "student" } }, { timestamps: true }));
export const Feedback = models.Feedback || model("Feedback", new Schema({
  item: { type: Schema.Types.ObjectId, ref: "Item", required: true },
  name: { type: String, default: "Anonymous" },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, trim: true, maxlength: 500 }
}, { timestamps: true }));

export const Item = models.Item || model("Item", new Schema({
  kind: { type: String, enum: ["lost", "found"] }, title: String, description: String, category: String, location: String,
  photo: String, secretQ: String, secretHash: String, // identifying detail: only hash stored, never shown
  reporter: { type: Schema.Types.ObjectId, ref: "User" }, status: { type: String, default: "open" }, // open | claimed | handed_over
  claims: [{ user: String, ok: Boolean, at: Date }],
  custody: [{ action: String, by: String, note: String, at: Date, prev: String, hash: String }],
}, { timestamps: true }));
