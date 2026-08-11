"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const router = useRouter();
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/auth/admin-login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ identifier, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Admin login failed");
            }

            router.push("/admin/dashboard");
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#FFFDF5] text-black font-sans flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="text-center mb-6">
                    <div className="w-14 h-14 bg-[#FF70A6] border-3 border-black rounded-2xl flex items-center justify-center font-black text-2xl mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        👑
                    </div>
                    <h1 className="text-3xl font-black uppercase mt-4">Admin Command</h1>
                    <p className="text-sm font-extrabold text-gray-700">Staff access only bro</p>
                </div>

                {error && (
                    <div className="mb-4 bg-[#FF70A6] border-3 border-black font-bold text-sm p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-black uppercase mb-1">Email / Phone</label>
                        <input
                            type="text"
                            required
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            placeholder="admin@haterkache.com"
                            className="w-full bg-[#FFFDF5] border-3 border-black px-4 py-2.5 rounded-xl font-bold text-sm focus:outline-none focus:bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-black uppercase mb-1">Secret Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-[#FFFDF5] border-3 border-black px-4 py-2.5 rounded-xl font-bold text-sm focus:outline-none focus:bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-6 bg-[#06D6A0] text-black font-black uppercase text-base py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50"
                    >
                        {loading ? "Authenticating..." : "Enter Admin Portal 🚀"}
                    </button>
                </form>
            </div>
        </main>
    );
}