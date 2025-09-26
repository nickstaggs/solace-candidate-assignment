"use client";

import { useEffect, useState } from "react";
import Advocate from "./types/advocate";

type Meta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [meta, setMeta] = useState<Meta>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: meta.page.toString(),
          limit: meta.limit.toString(),
          sortBy,
          order,
          search: searchTerm,
        });
        const response = await fetch(`/api/advocates?${params.toString()}`);
        const jsonResponse = await response.json();
        setAdvocates(jsonResponse.data);
        setMeta(jsonResponse.meta);
      } catch (error) {
        console.error("Error fetching advocates:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [meta.page, meta.limit, sortBy, order, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  const handleOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOrder(e.target.value);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= meta.totalPages) {
      setMeta((prev) => ({ ...prev, page: newPage }));
    }
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Solace Advocates</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search advocates..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="border border-gray-300 rounded-md p-2 w-full md:w-1/3"
        />
        <select
          value={sortBy}
          onChange={handleSortByChange}
          className="border border-gray-300 rounded-md p-2"
        >
          <option value="">Sort by...</option>
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="city">City</option>
          <option value="degree">Degree</option>
          <option value="yearsOfExperience">Years of Experience</option>
        </select>
        <select
          value={order}
          onChange={handleOrderChange}
          className="border border-gray-300 rounded-md p-2"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center">
          <p>Loading...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advocates.map((advocate) => (
              <div
                key={advocate.id}
                className="bg-white shadow-md rounded-lg p-6"
              >
                <h2 className="text-xl font-bold mb-2">
                  {advocate.firstName} {advocate.lastName}
                </h2>
                <p className="text-gray-600">{advocate.city}</p>
                <p className="text-gray-600">{advocate.degree}</p>
                <div className="mt-4">
                  <h3 className="font-semibold">Specialties:</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {Array.isArray(advocate.specialties) &&
                      advocate.specialties.map((s) => (
                        <span
                          key={s}
                          className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-sm"
                        >
                          {s}
                        </span>
                      ))}
                  </div>
                </div>
                <div className="mt-4">
                  <p>
                    <span className="font-semibold">Years of Experience:</span>{" "}
                    {advocate.yearsOfExperience}
                  </p>
                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {advocate.phoneNumber}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => handlePageChange(meta.page - 1)}
              disabled={meta.page <= 1}
              className="bg-gray-800 text-white px-4 py-2 rounded-md disabled:bg-gray-400"
            >
              Previous
            </button>
            <span>
              Page {meta.page} of {meta.totalPages}
            </span>
            <button
              onClick={() => handlePageChange(meta.page + 1)}
              disabled={meta.page >= meta.totalPages}
              className="bg-gray-800 text-white px-4 py-2 rounded-md disabled:bg-gray-400"
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}
