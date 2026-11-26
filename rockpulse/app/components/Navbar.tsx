"use client";
import React, { useContext } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/contexts/AuthContext";

export default function Navbar() {
  const { setRole } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout: React.MouseEventHandler<HTMLButtonElement> = () => {
    localStorage.removeItem("role");
    setRole(null);
    router.push("/login");
  };

  return (
    <nav className="flex items-center gap-6 bg-slate-800 border-b border-slate-700 px-6 py-4">
      <Link href="/" className="text-slate-300 font-semibold hover:text-amber-500 transition">
        <h3>Cards</h3>
      </Link>
      <Link href="/map" className="text-slate-300 font-semibold hover:text-amber-500 transition">
        <h3>Map</h3>
      </Link>
      <button
        onClick={handleLogout}
        className="ml-auto text-slate-300 font-semibold hover:text-amber-500 transition"
      >
        Выйти
      </button>
    </nav>
  );
}
