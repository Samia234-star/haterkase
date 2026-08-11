"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [user, setUser] = useState<any>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await fetch("/api/user/profile");
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                setUser(null);
            }
        }

        checkAuth();
    }, [pathname]);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 font-sans transition-all duration-200">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg sm:text-xl shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
                        হ
                    </div>
                    <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900">
                        Hater<span className="text-blue-600 ml-0.5">Kache</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <span className="font-semibold text-xs text-slate-700 uppercase bg-slate-100/80 border border-slate-200 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                                {user.name} ({user.role})
                            </span>

                            {user.role === "ADMIN" && (
                                <Link
                                    href="/admin/dashboard"
                                    className="text-xs font-semibold uppercase bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl shadow-sm transition-all"
                                >
                                    Dashboard 
                                </Link>
                            )}

                            <Link
                                href="/profile"
                                className="text-xs font-semibold uppercase bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-sm shadow-blue-600/20 transition-all"
                            >
                                My Profile 
                            </Link>
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/auth/login"
                                className="text-xs sm:text-sm font-semibold uppercase bg-white/80 hover:bg-slate-100 text-slate-800 border border-slate-200 px-4 py-2 rounded-xl transition-all shadow-xs"
                            >
                                Log In 
                            </Link>
                            <Link
                                href="/auth/register"
                                className="text-xs sm:text-sm font-semibold uppercase bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-md shadow-blue-600/20 transition-all"
                            >
                                Get Started 
                            </Link>
                        </>
                    )}
                </div>

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden bg-slate-100/80 border border-slate-200 p-2 rounded-xl text-slate-700 font-bold active:scale-95 transition-all backdrop-blur-xs"
                    aria-label="Toggle navigation menu"
                >
                    {mobileMenuOpen ? "✕" : "☰"}
                </button>
            </div>

            {mobileMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 top-[57px] bg-slate-900/20 backdrop-blur-xs md:hidden z-40"
                        onClick={() => setMobileMenuOpen(false)}
                    />

                    <div className="absolute top-full left-0 w-full px-4 pt-2 pb-4 md:hidden z-50">
                        <div className="flex flex-col gap-3 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-200/80 shadow-xl transition-all">
                            {user ? (
                                <>
                                    <div className="font-semibold text-xs uppercase bg-slate-100/80 border border-slate-200 px-3 py-2 rounded-lg text-center text-slate-700">
                                        Logged in as: <span className="font-bold text-slate-900">{user.name}</span> ({user.role})
                                    </div>

                                    {user.role === "ADMIN" && (
                                        <Link
                                            href="/admin/dashboard"
                                            className="w-full text-center text-xs font-semibold uppercase bg-amber-500 hover:bg-amber-600 text-white py-2.5 rounded-xl shadow-xs"
                                        >
                                            Dashboard 
                                        </Link>
                                    )}

                                    <Link
                                        href="/profile"
                                        className="w-full text-center text-xs font-semibold uppercase bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl shadow-xs"
                                    >
                                        My Profile 
                                    </Link>
                                </>
                            ) : (
                                <div className="grid grid-cols-2 gap-2">
                                    <Link
                                        href="/auth/login"
                                        className="w-full text-center text-xs font-semibold uppercase bg-white border border-slate-200 py-2.5 rounded-xl text-slate-800 shadow-xs"
                                    >
                                        Log In 
                                    </Link>
                                    <Link
                                        href="/auth/register"
                                        className="w-full text-center text-xs font-semibold uppercase bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl shadow-xs"
                                    >
                                        Get Started 
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
}