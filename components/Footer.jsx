export default function Footer() {
  return (
    <footer className="bg-white/90 backdrop-blur-md shadow-inner py-4 text-center text-gray-700 text-sm">
      © {new Date().getFullYear()}{" "}
      <span className="font-semibold text-indigo-600">School Manager</span>. 
      Built with ❤️ using <span className="font-semibold">Next.js</span> &{" "}
      <span className="font-semibold text-sky-600">TailwindCSS</span>.
    </footer>
  );
}
