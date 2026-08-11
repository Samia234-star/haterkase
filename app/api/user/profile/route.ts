import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import ProviderProfile from "@/models/ProviderProfile";
import { verifyToken } from "@/lib/auth";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const decoded = verifyToken(token);
        if (!decoded) {
            return NextResponse.json({ message: "Invalid or expired token" }, { status: 401 });
        }

        await connectToDatabase();

        const user = await User.findById(decoded.userId).select("-passwordHash");
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        let providerData = null;
        if (user.role === "SERVICE_PROVIDER") {
            providerData = await ProviderProfile.findOne({ userId: user._id });
        }

        return NextResponse.json(
            {
                user,
                providerProfile: providerData,
            },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}