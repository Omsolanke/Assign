import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getConnection } from "../lib/db";

export async function getServerSideProps() {
  const conn = await getConnection();
  const [rows] = await conn.execute("SELECT * FROM schools");
  return { props: { schools: JSON.parse(JSON.stringify(rows)) } };
}

export default function ShowSchools({ schools }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-gray-50 to-gray-100">
      <Navbar />
      <main className="flex-1 py-12 px-6">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          🏫 Explore Our Schools
        </h1>

        {schools.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No schools added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {schools.map((school) => (
              <div
                key={school.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <img
                  src={`/schoolImages/${school.image}`}
                  alt={school.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-gray-800">{school.name}</h2>
                  <p className="text-gray-600 mt-2">{school.address}</p>
                  <p className="text-gray-600">{school.city}, {school.state}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="px-4 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full">
                      {school.city}
                    </span>
                    <span className="text-gray-500 text-sm">{school.contact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
