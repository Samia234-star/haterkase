"use client";

import React, { useState } from "react";

const SERVICE_AREAS = [
    "Dhanmondi",
    "Mirpur",
    "Gulshan",
    "Banani",
    "Uttara",
    "Mohammadpur",
    "Badda",
    "Bashundhara",
    "Khilgaon",
    "Old Dhaka",
];

const SERVICE_CATEGORIES = [
    "Plumbing",
    "Electrical",
    "Appliance Repair",
    "Home Cleaning",
    "AC Repair & Service",
    "Painting & Carpentry",
];

export default function RegisterPage() {
    const [role, setRole] = useState<"CUSTOMER" | "SERVICE_PROVIDER">("CUSTOMER");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        nidNumber: "",
        servicesOffered: "",
        experienceYears: "",
        areaOfService: "",
        bio: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        const payload: Record<string, any> = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role: role,
        };

        if (role === "SERVICE_PROVIDER") {
            payload.nidNumber = formData.nidNumber;
            payload.servicesOffered = [formData.servicesOffered].filter(Boolean);
            payload.experienceYears = Number(formData.experienceYears);
            payload.areaOfService = formData.areaOfService;
            payload.bio = formData.bio;
        }

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setSuccess(
                role === "SERVICE_PROVIDER"
                    ? "Registration successful! Your profile is pending verifier approval."
                    : "Registration successful! You can now log in."
            );
            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                nidNumber: "",
                servicesOffered: "",
                experienceYears: "",
                areaOfService: "",
                bio: "",
            });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Join Hater Kache
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Create an account as a Customer or Service Provider
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <div className="flex border-b border-gray-200 mb-6">
                        <button
                            type="button"
                            className={`w-1/2 py-3 text-center text-sm font-medium border-b-2 transition-colors ${role === "CUSTOMER"
                                    ? "border-blue-600 text-blue-600 font-semibold"
                                    : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                            onClick={() => {
                                setRole("CUSTOMER");
                                setError(null);
                                setSuccess(null);
                            }}
                        >
                            Customer
                        </button>
                        <button
                            type="button"
                            className={`w-1/2 py-3 text-center text-sm font-medium border-b-2 transition-colors ${role === "SERVICE_PROVIDER"
                                    ? "border-blue-600 text-blue-600 font-semibold"
                                    : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                            onClick={() => {
                                setRole("SERVICE_PROVIDER");
                                setError(null);
                                setSuccess(null);
                            }}
                        >
                            Service Provider
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded">
                            {success}
                        </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="01700000000"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {role === "SERVICE_PROVIDER" && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">NID Number</label>
                                    <input
                                        type="text"
                                        name="nidNumber"
                                        required
                                        value={formData.nidNumber}
                                        onChange={handleChange}
                                        placeholder="1234567890"
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Primary Service Offered</label>
                                    <select
                                        name="servicesOffered"
                                        required
                                        value={formData.servicesOffered}
                                        onChange={handleChange}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                                    >
                                        <option value="">Select a Service</option>
                                        {SERVICE_CATEGORIES.map((service) => (
                                            <option key={service} value={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Experience</label>
                                        <select
                                            name="experienceYears"
                                            required
                                            value={formData.experienceYears}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                                        >
                                            <option value="">Select Years</option>
                                            <option value="0">Less than 1 year</option>
                                            <option value="1">1 Year</option>
                                            <option value="2">2 Years</option>
                                            <option value="3">3 Years</option>
                                            <option value="4">4 Years</option>
                                            <option value="5">5+ Years</option>
                                            <option value="10">10+ Years</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Service Area</label>
                                        <select
                                            name="areaOfService"
                                            required
                                            value={formData.areaOfService}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                                        >
                                            <option value="">Select Area</option>
                                            {SERVICE_AREAS.map((area) => (
                                                <option key={area} value={area}>
                                                    {area}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Short Bio / Description
                                    </label>
                                    <textarea
                                        name="bio"
                                        rows={3}
                                        value={formData.bio}
                                        onChange={handleChange}
                                        placeholder="Tell customers about your skills and experience..."
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>
                            </>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 bg-blue-600 text-white font-medium py-2.5 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300 transition-colors"
                        >
                            {loading
                                ? "Registering..."
                                : `Register as ${role === "CUSTOMER" ? "Customer" : "Service Provider"}`}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}