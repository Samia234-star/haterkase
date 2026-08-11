import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    phone: string;
    passwordHash: string;
    role: "CUSTOMER" | "SERVICE_PROVIDER" | "VERIFIER" | "ADMIN";
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        phone: { type: String, required: true, unique: true, trim: true },
        passwordHash: { type: String, required: true },
        role: {
            type: String,
            enum: ["CUSTOMER", "SERVICE_PROVIDER", "VERIFIER", "ADMIN"],
            default: "CUSTOMER",
        },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;