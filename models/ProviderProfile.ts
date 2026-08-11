import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProviderProfile extends Document {
    userId: mongoose.Types.ObjectId;
    nidNumber: string;
    servicesOffered: string[];
    experienceYears: number;
    areaOfService: string;
    verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
    verifiedBy?: mongoose.Types.ObjectId;
    rejectionReason?: string;
    bio?: string;
    ratingAverage: number;
    ratingCount: number;
}

const ProviderProfileSchema = new Schema<IProviderProfile>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
        nidNumber: { type: String, required: true, unique: true, trim: true },
        servicesOffered: [{ type: String, required: true }],
        experienceYears: { type: Number, required: true, min: 0 },
        areaOfService: { type: String, required: true, trim: true },
        verificationStatus: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "PENDING",
        },
        verifiedBy: { type: Schema.Types.ObjectId, ref: "User" },
        rejectionReason: { type: String, default: "" },
        bio: { type: String, default: "" },
        ratingAverage: { type: Number, default: 0, min: 0, max: 5 },
        ratingCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const ProviderProfile: Model<IProviderProfile> =
    mongoose.models.ProviderProfile || mongoose.model<IProviderProfile>("ProviderProfile", ProviderProfileSchema);

export default ProviderProfile;