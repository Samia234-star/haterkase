import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, phone, password, role, nidNumber, servicesOffered, experienceYears, areaOfService, bio } = body;

        if (!name || !email || !phone || !password || !role) {
            return NextResponse.json({ message: "Missing required basic fields" }, { status: 400 });
        }

        if (role !== "CUSTOMER" && role !== "SERVICE_PROVIDER") {
            return NextResponse.json({ message: "Invalid role specified for public registration" }, { status: 400 });
        }

        await connectToDatabase();

        const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return NextResponse.json({ message: "User with this email or phone already exists" }, { status: 409 });
        }

        if (role === "SERVICE_PROVIDER") {
            if (!nidNumber || !servicesOffered || experienceYears === undefined || !areaOfService) {
                return NextResponse.json({ message: "Missing required service provider details" }, { status: 400 });
            }

            const existingNid = await ProviderProfile.findOne({ nidNumber });
            if (existingNid) {
                return NextResponse.json({ message: "NID number is already registered" }, { status: 409 });
            }
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            email,
            phone,
            passwordHash,
            role,
        });

        if (role === "SERVICE_PROVIDER") {
            await ProviderProfile.create({
                userId: newUser._id,
                nidNumber,
                servicesOffered,
                experienceYears,
                areaOfService,
                bio: bio || "",
                verificationStatus: "PENDING",
            });
        }

        return NextResponse.json(
            {
                message: "User registered successfully",
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    phone: newUser.phone,
                    role: newUser.role,
                },
            },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}