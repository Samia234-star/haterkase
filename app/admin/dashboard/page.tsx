"use client";

import React, { useEffect, useState } from "react";

export default function AdminDashboardPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingUser, setEditingUser] = useState<any | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const [newUser, setNewUser] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "VERIFIER",
    });

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/users");
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to load users");
            }

            setUsers(data.users);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await fetch("/api/admin/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || data.error);

            setIsAddModalOpen(false);
            setNewUser({
                name: "",
                email: "",
                phone: "",
                password: "",
                role: "VERIFIER",
            });
            fetchUsers();
        } catch (err: any) {
            alert("Failed to create user: " + err.message);
        }
    };

    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;

        try {
            const res = await fetch("/api/admin/users", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: editingUser._id,
                    name: editingUser.name,
                    email: editingUser.email,
                    phone: editingUser.phone,
                    role: editingUser.role,
                    isActive: editingUser.isActive,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            setEditingUser(null);
            fetchUsers();
        } catch (err: any) {
            alert("Failed to update user: " + err.message);
        }
    };

    const handleDeleteUser = async (userId: string) => {
        if (!confirm("Are you sure you want to delete this user completely?")) return;

        try {
            const res = await fetch(`/api/admin/users?userId=${userId}`, {
                method: "DELETE",
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            fetchUsers();
        } catch (err: any) {
            alert("Failed to delete user: " + err.message);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFFDF5] text-black font-sans selection:bg-[#FF70A6]">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
                    <div>
                        <h1 className="text-2xl sm:text-4xl font-black uppercase">Admin Control Center</h1>
                        <p className="font-bold text-gray-700 text-xs sm:text-sm mt-1">
                            Managing non-admin platform accounts
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="bg-[#FFD166] border-2 sm:border-3 border-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-xs sm:text-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                        >
                            + Add Admin / Verifier ➕
                        </button>
                        <div className="bg-[#FFD166] border-2 sm:border-3 border-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-xs sm:text-sm">
                            Platform Users: {users.length}
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 bg-[#FF70A6] border-3 border-black p-4 rounded-2xl font-black text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        ⚠️ {error}
                    </div>
                )}

                {loading ? (
                    <div className="bg-white border-3 sm:border-4 border-black p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center font-black text-base sm:text-lg">
                        Loading platform registry... ⚡
                    </div>
                ) : (
                    <>
                        <div className="hidden md:block bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b-4 border-black bg-[#70D6FF] text-black font-black uppercase text-xs">
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Email</th>
                                            <th className="p-4">Phone</th>
                                            <th className="p-4">Role</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y-3 divide-black font-extrabold text-sm">
                                        {users.map((u) => (
                                            <tr key={u._id} className="hover:bg-yellow-50/50 transition-colors">
                                                <td className="p-4 font-black">{u.name}</td>
                                                <td className="p-4">{u.email}</td>
                                                <td className="p-4">{u.phone}</td>
                                                <td className="p-4">
                                                    <span className="bg-[#FFD166] border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black">
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <span
                                                        className={`border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black ${u.isActive ? "bg-[#06D6A0]" : "bg-[#FF70A6]"
                                                            }`}
                                                    >
                                                        {u.isActive ? "Active" : "Disabled"}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right space-x-2">
                                                    <button
                                                        onClick={() => setEditingUser(u)}
                                                        className="bg-[#FFD166] border-2 border-black px-3 py-1.5 rounded-lg text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                                                    >
                                                        Edit All ✏️
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteUser(u._id)}
                                                        className="bg-[#FF70A6] border-2 border-black px-3 py-1.5 rounded-lg text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                                                    >
                                                        Delete 🗑️
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:hidden">
                            {users.map((u) => (
                                <div
                                    key={u._id}
                                    className="bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between space-y-3"
                                >
                                    <div className="flex justify-between items-start border-b-2 border-black pb-2">
                                        <div>
                                            <h3 className="font-black text-base">{u.name}</h3>
                                            <p className="text-xs font-bold text-gray-600 break-all">{u.email}</p>
                                            <p className="text-xs font-bold text-gray-600">{u.phone}</p>
                                        </div>
                                        <span
                                            className={`border-2 border-black px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${u.isActive ? "bg-[#06D6A0]" : "bg-[#FF70A6]"
                                                }`}
                                        >
                                            {u.isActive ? "Active" : "Disabled"}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between pt-1">
                                        <span className="bg-[#FFD166] border-2 border-black px-2 py-1 rounded-md text-[10px] font-black uppercase">
                                            Role: {u.role}
                                        </span>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setEditingUser(u)}
                                                className="bg-[#FFD166] border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
                                            >
                                                Edit ✏️
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(u._id)}
                                                className="bg-[#FF70A6] border-2 border-black px-2.5 py-1 rounded-lg text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
                                            >
                                                Delete 🗑️
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {isAddModalOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-50">
                        <div className="bg-white border-3 sm:border-4 border-black p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto">
                            <h2 className="text-xl sm:text-2xl font-black uppercase border-b-2 sm:border-b-3 border-black pb-2">
                                Add New Staff User
                            </h2>

                            <form onSubmit={handleCreateUser} className="space-y-3 sm:space-y-4">
                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={newUser.name}
                                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Phone Number</label>
                                    <input
                                        type="text"
                                        required
                                        value={newUser.phone}
                                        onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={newUser.password}
                                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Role</label>
                                    <select
                                        value={newUser.role}
                                        onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        <option value="VERIFIER">VERIFIER</option>
                                        <option value="ADMIN">ADMIN</option>
                                    </select>
                                </div>

                                <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t-2 sm:border-t-3 border-black">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddModalOpen(false)}
                                        className="w-full sm:w-auto bg-gray-200 border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto bg-[#06D6A0] border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        Create User 🚀
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {editingUser && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-50">
                        <div className="bg-white border-3 sm:border-4 border-black p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto">
                            <h2 className="text-xl sm:text-2xl font-black uppercase border-b-2 sm:border-b-3 border-black pb-2">
                                Edit User Data
                            </h2>

                            <form onSubmit={handleUpdateUser} className="space-y-3 sm:space-y-4">
                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={editingUser.name}
                                        onChange={(e) =>
                                            setEditingUser({ ...editingUser, name: e.target.value })
                                        }
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={editingUser.email}
                                        onChange={(e) =>
                                            setEditingUser({ ...editingUser, email: e.target.value })
                                        }
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-1">Phone Number</label>
                                    <input
                                        type="text"
                                        required
                                        value={editingUser.phone}
                                        onChange={(e) =>
                                            setEditingUser({ ...editingUser, phone: e.target.value })
                                        }
                                        className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div>
                                        <label className="block text-xs font-black uppercase mb-1">Role</label>
                                        <select
                                            value={editingUser.role}
                                            onChange={(e) =>
                                                setEditingUser({ ...editingUser, role: e.target.value })
                                            }
                                            className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                        >
                                            <option value="CUSTOMER">CUSTOMER</option>
                                            <option value="SERVICE_PROVIDER">SERVICE_PROVIDER</option>
                                            <option value="VERIFIER">VERIFIER</option>
                                            <option value="ADMIN">ADMIN</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-black uppercase mb-1">Status</label>
                                        <select
                                            value={editingUser.isActive ? "true" : "false"}
                                            onChange={(e) =>
                                                setEditingUser({
                                                    ...editingUser,
                                                    isActive: e.target.value === "true",
                                                })
                                            }
                                            className="w-full bg-[#FFFDF5] border-2 sm:border-3 border-black px-3 py-2 rounded-xl font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                        >
                                            <option value="true">Active</option>
                                            <option value="false">Disabled</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t-2 sm:border-t-3 border-black">
                                    <button
                                        type="button"
                                        onClick={() => setEditingUser(null)}
                                        className="w-full sm:w-auto bg-gray-200 border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto bg-[#06D6A0] border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        Save All Changes 💾
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
