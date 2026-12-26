
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function getProjects() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) {
        setError("Unable to load projects. Please try again.");
      } else {
        setProjects(data || []);
      }

      setLoading(false);
    }

    getProjects();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(projects.map((project) => project.category).filter(Boolean)),
    ];

    return ["All", ...uniqueCategories];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        project.title?.toLowerCase().includes(searchText) ||
        project.description?.toLowerCase().includes(searchText) ||
        project.category?.toLowerCase().includes(searchText) ||
        (project.tools || []).some((tool) =>
          tool.toLowerCase().includes(searchText)
        );

      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [projects, search, selectedCategory]);

  return (
    <main className="min-h-screen bg-black text-white">

      {/* NAVIGATION */}
      <nav className="border-b border-white/10 bg-black/90">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <Link href="/" className="text-xl font-bold tracking-wide">
            Muhammad Jamil<span className="text-blue-500">.</span>
          </Link>

          <Link
            href="/"
            className="text-sm text-gray-300 hover:text-blue-400 transition"
          >
            ← Back to Home
          </Link>

        </div>
      </nav>

      {/* PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12">

        <p className="text-blue-400 uppercase tracking-[0.3em] text-sm mb-5">
          My Portfolio
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Explore My <span className="text-blue-500">Projects</span>
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
          A collection of data analytics, business intelligence and
          technology projects demonstrating practical problem-solving
          through data, Python, SQL and Power BI.
        </p>

        <div className="mt-8 text-gray-400 text-sm">
          {projects.length} published{" "}
          {projects.length === 1 ? "project" : "projects"}
        </div>

      </section>

      {/* SEARCH AND FILTERS */}
      <section className="max-w-7xl mx-auto px-6 pb-12">

        <div className="flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">

          {/* SEARCH */}
          <div className="w-full lg:max-w-md relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects, tools or keywords..."
              className="w-full bg-[#111] border border-white/10 rounded-xl py-4 pl-12 pr-5 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
            />

          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex flex-wrap gap-3">

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "bg-[#151515] border border-white/10 text-gray-400 hover:border-blue-500 hover:text-blue-400"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

        </div>

      </section>

      {/* PROJECT GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        {loading ? (
          <div className="text-center py-24">
            <p className="text-blue-400 animate-pulse text-lg">
              Loading projects...
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-24">
            <p className="text-red-400">{error}</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-24 border border-white/10 rounded-2xl bg-[#101010]">
            <h2 className="text-2xl font-semibold mb-3">
              No Projects Found
            </h2>

            <p className="text-gray-400">
              Try another search term or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-6 text-blue-400 hover:text-white transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group rounded-2xl overflow-hidden bg-[#101010] border border-white/10 hover:border-blue-500/50 transition duration-300 hover:-translate-y-2"
              >

                {/* PROJECT COVER IMAGE */}
                <div className="relative h-56 bg-[#171717] overflow-hidden">

                  {project.cover_image ? (
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl text-blue-500">▦</span>
                    </div>
                  )}

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-md bg-black/80 border border-blue-500/30 text-blue-400 text-xs">
                      {project.category}
                    </span>
                  </div>

                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs font-semibold">
                        Featured
                      </span>
                    </div>
                  )}

                </div>

                {/* PROJECT INFORMATION */}
                <div className="p-6">

                  <h2 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition">
                    {project.title}
                  </h2>

                  <p className="text-gray-400 text-sm leading-7 line-clamp-3 min-h-[84px]">
                    {project.description}
                  </p>

                  {/* TECHNOLOGY TAGS */}
                  <div className="flex flex-wrap gap-2 mt-5">

                    {(project.tools || []).slice(0, 4).map((tool, index) => (
                      <span
                        key={index}
                        className="text-xs px-3 py-1.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {tool}
                      </span>
                    ))}

                    {(project.tools || []).length > 4 && (
                      <span className="text-xs px-3 py-1.5 text-gray-500">
                        +{project.tools.length - 4} more
                      </span>
                    )}

                  </div>

                  {/* PROJECT LINK */}
                  <div className="border-t border-white/10 mt-6 pt-5">

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-blue-400 font-semibold text-sm hover:text-white transition"
                    >
                      View Project Details
                      <span className="group-hover:translate-x-1 transition">
                        →
                      </span>
                    </Link>

                  </div>

                </div>

              </article>
            ))}

          </div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Muhammad Jamil. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
