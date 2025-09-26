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
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <div style={{ display: "flex", gap: "1rem", margin: "1rem 0" }}>
        <input
          type="text"
          placeholder="Search advocates..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={{ border: "1px solid black", padding: "0.5rem" }}
        />
        <select
          value={sortBy}
          onChange={handleSortByChange}
          style={{ border: "1px solid black", padding: "0.5rem" }}
        >
          <option value="">Select option...</option>
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="city">City</option>
          <option value="degree">Degree</option>
          <option value="yearsOfExperience">Years of Experience</option>
        </select>
        <select
          value={order}
          onChange={handleOrderChange}
          style={{ border: "1px solid black", padding: "0.5rem" }}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>City</th>
                <th>Degree</th>
                <th>Specialties</th>
                <th>Years of Experience</th>
                <th>Phone Number</th>
              </tr>
            </thead>
            <tbody>
              {advocates.map((advocate) => (
                <tr key={advocate.id}>
                  <td>{advocate.firstName}</td>
                  <td>{advocate.lastName}</td>
                  <td>{advocate.city}</td>
                  <td>{advocate.degree}</td>
                  <td>
                    {Array.isArray(advocate.specialties) &&
                      advocate.specialties.map((s) => <div key={s}>{s}</div>)}
                  </td>
                  <td>{advocate.yearsOfExperience}</td>
                  <td>{advocate.phoneNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div
            style={{
              marginTop: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <button
              onClick={() => handlePageChange(meta.page - 1)}
              disabled={meta.page <= 1}
            >
              Previous
            </button>
            <span>
              Page {meta.page} of {meta.totalPages}
            </span>
            <button
              onClick={() => handlePageChange(meta.page + 1)}
              disabled={meta.page >= meta.totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}