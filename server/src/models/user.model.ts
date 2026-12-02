import { Schema, model, InferSchemaType, Model } from "mongoose";

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 50,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 6,
    maxlength: 25,
  },
});

export type UserDoc = InferSchemaType<typeof UserSchema>;

const User: Model<UserDoc> = model<UserDoc>("User", UserSchema);
export default User;
