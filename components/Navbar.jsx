import Link from "next/link";
import { FaSchool } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md shadow-md py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
        <FaSchool className="text-indigo-600" /> School Manager
      </h1>
      <nav className="space-x-6 text-lg font-medium">
        <Link href="/addSchool" className="text-gray-700 hover:text-indigo-600 transition">
          Add School
        </Link>
        <Link href="/showSchools" className="text-gray-700 hover:text-green-600 transition">
          Show Schools
        </Link>
      </nav>
    </header>
  );
}
