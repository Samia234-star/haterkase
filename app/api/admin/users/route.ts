import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";
import { verifyToken } from "@/lib/auth";

async function verifyAdmin() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== "ADMIN") return null;

    return decoded;
}

export async function GET() {
    try {
        const admin = await verifyAdmin();
        if (!admin) {
            return NextResponse.json({ message: "Forbidden: Admin access required" }, { status: 403 });
        }

        await connectToDatabase();

        const users = await User.find({ role: { $ne: "ADMIN" } })
            .select("-passwordHash")
            .sort({ createdAt: -1 });

        return NextResponse.json({ users }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const admin = await verifyAdmin();
        if (!admin) {
            return NextResponse.json({ message: "Forbidden: Admin access required" }, { status: 403 });
        }

        const { name, email, phone, password, role } = await req.json();

        if (!name || !email || !phone || !password || !role) {
            return NextResponse.json(
                { message: "All fields (name, email, phone, password, role) are required" },
                { status: 400 }
            );
        }

        const allowedRoles = ["ADMIN", "VERIFIER"];
        if (!allowedRoles.includes(role)) {
            return NextResponse.json(
                { message: "Invalid role. Only ADMIN or VERIFIER accounts can be created via this endpoint" },
                { status: 400 }
            );
        }

        await connectToDatabase();

        const existingUser = await User.findOne({
            $or: [{ email: email.toLowerCase() }, { phone }],
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "A user with this email or phone number already exists" },
                { status: 409 }
            );
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            email: email.toLowerCase(),
            phone,
            passwordHash,
            role,
        });

        return NextResponse.json(
            {
                message: "User created successfully",
                user: {
                    _id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    phone: newUser.phone,
                    role: newUser.role,
                    isActive: newUser.isActive,
                    createdAt: newUser.createdAt,
                },
            },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const admin = await verifyAdmin();
        if (!admin) {
            return NextResponse.json({ message: "Forbidden: Admin access required" }, { status: 403 });
        }

        const { userId, name, email, phone, role, isActive } = await req.json();

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        await connectToDatabase();

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { name, email, phone, role, isActive },
            { new: true, runValidators: true }
        ).select("-passwordHash");

        if (!updatedUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "User updated successfully", user: updatedUser }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const admin = await verifyAdmin();
        if (!admin) {
            return NextResponse.json({ message: "Forbidden: Admin access required" }, { status: 403 });
        }

        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        await connectToDatabase();

        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        if (deletedUser.role === "SERVICE_PROVIDER") {
            await ProviderProfile.findOneAndDelete({ userId });
        }

        return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}