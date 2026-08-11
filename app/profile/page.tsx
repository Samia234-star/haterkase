"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();
    const [profileData, setProfileData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch("/api/user/profile", {
                    cache: "no-store",
                    headers: {
                        "Cache-Control": "no-cache",
                    },
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || "Failed to load profile");
                }

                setProfileData(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST", cache: "no-store" });
        } catch (err) { }

        document.cookie =
            "token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0";
        document.cookie =
            "token=; Path=/; domain=" +
            window.location.hostname +
            "; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0";

        localStorage.clear();
        sessionStorage.clear();

        window.location.replace("/auth/login");
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FFFDF5] flex items-center justify-center p-4">
                <div className="bg-white border-3 sm:border-4 border-black p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center font-black text-base sm:text-lg">
                    Loading profile... ⚡
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#FFFDF5] flex flex-col items-center justify-center p-4">
                <div className="bg-[#FF70A6] border-3 sm:border-4 border-black p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-center space-y-4">
                    <p className="font-black text-black text-base sm:text-lg">⚠️ {error}</p>
                    <button
                        onClick={() => router.push("/auth/login")}
                        className="w-full bg-[#FFD166] border-2 sm:border-3 border-black px-4 py-2.5 rounded-xl font-black text-sm uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                    >
                        Go to Login 🔑
                    </button>
                </div>
            </div>
        );
    }

    const { user, providerProfile } = profileData;

    return (
        <main className="min-h-screen bg-[#FFFDF5] text-black font-sans selection:bg-[#FF70A6] py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white border-3 sm:border-4 border-black p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
                            {user.name}
                        </h1>
                        <span className="inline-block mt-2 px-3 py-1 bg-[#FFD166] border-2 border-black text-black text-xs font-black uppercase rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {user.role}
                        </span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full sm:w-auto bg-[#FF70A6] border-2 sm:border-3 border-black px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                    >
                        Logout 🚪
                    </button>
                </div>

                <div className="bg-white border-3 sm:border-4 border-black p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
                    <h2 className="text-lg sm:text-xl font-black uppercase border-b-3 border-black pb-2 flex items-center gap-2">
                        <span>👤</span> Account Information
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                Email Address
                            </p>
                            <p className="font-extrabold text-black break-all">{user.email}</p>
                        </div>
                        <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                Phone Number
                            </p>
                            <p className="font-extrabold text-black">{user.phone}</p>
                        </div>
                    </div>
                </div>

                {user.role === "SERVICE_PROVIDER" && providerProfile && (
                    <div className="bg-white border-3 sm:border-4 border-black p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
                        <h2 className="text-lg sm:text-xl font-black uppercase border-b-3 border-black pb-2 flex items-center gap-2">
                            <span>🛠️</span> Service Provider Details
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                    Verification Status
                                </p>
                                <span
                                    className={`inline-block border-2 border-black px-2.5 py-1 text-xs font-black rounded-lg uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${providerProfile.verificationStatus === "APPROVED"
                                            ? "bg-[#06D6A0] text-black"
                                            : providerProfile.verificationStatus === "REJECTED"
                                                ? "bg-[#FF70A6] text-black"
                                                : "bg-[#FFD166] text-black"
                                        }`}
                                >
                                    {providerProfile.verificationStatus}
                                </span>
                            </div>

                            <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                    NID Number
                                </p>
                                <p className="font-extrabold text-black">
                                    {providerProfile.nidNumber}
                                </p>
                            </div>

                            <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                    Service Area
                                </p>
                                <p className="font-extrabold text-black">
                                    {providerProfile.areaOfService}
                                </p>
                            </div>

                            <div className="bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                    Experience
                                </p>
                                <p className="font-extrabold text-black">
                                    {providerProfile.experienceYears} Years
                                </p>
                            </div>

                            <div className="sm:col-span-2 bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xs font-black uppercase text-gray-600 mb-2">
                                    Services Offered
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {providerProfile.servicesOffered.map(
                                        (service: string, index: number) => (
                                            <span
                                                key={index}
                                                className="bg-[#70D6FF] border-2 border-black text-black text-xs font-black px-2.5 py-1 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase"
                                            >
                                                {service}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>

                            {providerProfile.bio && (
                                <div className="sm:col-span-2 bg-[#FFFDF5] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                    <p className="text-xs font-black uppercase text-gray-600 mb-1">
                                        Bio
                                    </p>
                                    <p className="font-extrabold text-black leading-relaxed">
                                        {providerProfile.bio}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}