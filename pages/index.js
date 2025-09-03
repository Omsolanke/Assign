import Link from "next/link";
import { FaSchool, FaPlusCircle, FaListUl } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200">
      
      {/* 🌐 Navbar */}
      <header className="w-full bg-white/90 backdrop-blur-md shadow-md py-4 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          <FaSchool className="text-indigo-600" /> School Manager
        </h1>
        <nav className="space-x-6 text-lg font-medium">
          <Link href="/addSchool" className="text-gray-700 hover:text-indigo-600 transition">Add School</Link>
          <Link href="/showSchool" className="text-gray-700 hover:text-green-600 transition">Show Schools</Link>
        </nav>
      </header>

      {/* 🌟 Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Manage Your Schools <br />
          <span className="text-indigo-700">Easily & Efficiently</span>
        </h2>
        <p className="text-lg text-gray-700 mb-10 max-w-2xl">
          Add new schools with details and explore all registered schools in one place. <br />
          A <span className="font-semibold text-indigo-600">simple</span> yet <span className="font-semibold text-green-600">powerful</span> tool for education management.
        </p>

        {/* 🚀 Buttons */}
        <div className="flex space-x-6">
          <Link
            href="/addSchool"
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition"
          >
            <FaPlusCircle /> Add School
          </Link>
          <Link
            href="/showSchool"
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 transform hover:scale-105 transition"
          >
            <FaListUl /> Show Schools
          </Link>
        </div>
      </main>

      {/* 📌 Footer */}
      <footer className="bg-white/90 backdrop-blur-md shadow-inner py-4 text-center text-gray-700 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold text-indigo-600">School Manager</span>. 
        Built with ❤️ using <span className="font-semibold">Next.js</span> & <span className="font-semibold text-sky-600">TailwindCSS</span>.
      </footer>
    </div>
  );
}
