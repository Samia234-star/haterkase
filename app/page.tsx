"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/user/profile", {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data?.user || null);
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  const isLoggedIn = !loading && user !== null;
  const isAdmin = !loading && user?.role === "ADMIN";
  const isCustomer = !loading && user?.role === "CUSTOMER";
  const isProvider = !loading && user?.role === "PROVIDER";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 my-auto w-full">
        {!isLoggedIn && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="relative w-full aspect-[21/9] sm:aspect-[2.2/1] rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-blue-50/50">
              <Image
                src="/help.jpg"
                alt="Home Cleaning and Repair Services Illustration"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        )}

        <div className="text-center max-w-3xl mx-auto space-y-5">
          {isAdmin ? (
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Admin Access{" "}
              <span className="text-blue-600">Granted</span>
            </h1>
          ) : user ? (
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {user.name}!
              </span>
            </h1>
          ) : (
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Expert Home Repairs, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Right at Your Doorstep.
              </span>
            </h1>
          )}

          <p className={`text-slate-600 leading-relaxed mx-auto ${isAdmin ? "text-base max-w-lg" : "text-base sm:text-lg max-w-2xl"}`}>
            {isAdmin
              ? "Welcome back, commander. Access your system parameters and platform controls."
              : isCustomer
              ? "Ready to request a service or check on your current bookings? Manage everything from your profile."
              : isProvider
              ? "Ready to view jobs near you or update your service availability? Go to your profile."
              : "Book trusted, background-checked professionals for plumbing, electrical, and home cleaning with total peace of mind."}
          </p>

          <div className="pt-2 flex justify-center gap-4">
            {isAdmin && (
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base py-3.5 px-8 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Go to Admin Dashboard →
              </Link>
            )}

            {user && !isAdmin && (
              <Link
                href="/profile"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base py-3.5 px-8 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Go to My Profile 👤 →
              </Link>
            )}
          </div>
        </div>

        {!isLoggedIn && (
          <div className="mt-12 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="bg-slate-50 border border-slate-200/80 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col justify-between space-y-6 group">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Need a Service Pro?</h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Book top-rated, NID-verified specialists for plumbing, electrical work, or cleaning with instant scheduling and real-time status updates.
                  </p>
                </div>
                <Link
                  href="/auth/register"
                  className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-md shadow-blue-600/15 transition-all duration-200"
                >
                  Hire a Pro Now
                </Link>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-300 flex flex-col justify-between space-y-6 group">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/20 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Earn as a Provider</h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Have hands-on skills? Register as a provider, submit your NID for fast verification, and start receiving job requests nearby.
                  </p>
                </div>
                <Link
                  href="/auth/register"
                  className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-md transition-all duration-200"
                >
                  Become a Provider
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center shadow-sm">
            <p className="text-2xl font-extrabold text-slate-900">100%</p>
            <p className="text-xs font-semibold uppercase tracking-wider mt-1 text-slate-500">NID Verified</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center shadow-sm">
            <p className="text-2xl font-extrabold text-blue-600">FAST</p>
            <p className="text-xs font-semibold uppercase tracking-wider mt-1 text-slate-500">Local Pros</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center shadow-sm">
            <p className="text-2xl font-extrabold text-indigo-600">SAFE</p>
            <p className="text-xs font-semibold uppercase tracking-wider mt-1 text-slate-500">Fair Rates</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center shadow-sm">
            <p className="text-2xl font-extrabold text-amber-500">5.0 ★</p>
            <p className="text-xs font-semibold uppercase tracking-wider mt-1 text-slate-500">Real Reviews</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center font-medium text-xs text-slate-500">
          Hater Kache (হাতের কাছে) © {new Date().getFullYear()} — Professional Home Services.
        </div>
      </footer>
    </div>
  );
}