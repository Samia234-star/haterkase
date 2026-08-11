import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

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

const ADMIN_DETAILS = {
    name: "System Admin",
    email: "hellosamia@gmail.com",
    phone: "01700000000",
    password: "samia",
};

async function seedAdmin() {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        console.error("MONGODB_URI is not defined in .env.local");
        process.exit(1);
    }

    try {
        await mongoose.connect(mongoUri);
        console.log("Connected to MongoDB successfully.");

        const existingAdmin = await User.findOne({ email: ADMIN_DETAILS.email });

        if (existingAdmin) {
            console.log(`Admin user '${ADMIN_DETAILS.email}' already exists.`);
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(ADMIN_DETAILS.password, salt);

        const newAdmin = await User.create({
            name: ADMIN_DETAILS.name,
            email: ADMIN_DETAILS.email,
            phone: ADMIN_DETAILS.phone,
            passwordHash: passwordHash,
            role: "ADMIN",
            isActive: true,
        });

        console.log("Admin created successfully:");
        console.log(`ID: ${newAdmin._id}`);
        console.log(`Email: ${newAdmin.email}`);
        console.log(`Password: ${ADMIN_DETAILS.password}`);

        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error("Error creating admin user:", error);
        process.exit(1);
    }
}

seedAdmin();