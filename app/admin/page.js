
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const router = useRouter();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      const user = sessionData?.session?.user;

      if (
        sessionError ||
        !user ||
        user.email?.toLowerCase() !== "jamilnimbook2@gmail.com"
      ) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      const { data, error: projectError } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (projectError) {
        setError(projectError.message);
      } else {
        setProjects(data || []);
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const totalProjects = projects.length;
  const publishedProjects = projects.filter(
    (project) => project.published
  ).length;
  const draftProjects = totalProjects - publishedProjects;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-[#008CFF]">Loading admin dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 bg-[#171717] px-6 py-6 md:px-12">
        <div>
          <h1 className="text-2xl font-bold">
            JAMIL<span className="text-[#008CFF]">.</span>
            <span className="ml-3 text-sm font-normal text-gray-400">
              Admin Dashboard
            </span>
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Welcome, Muhammad Jamil
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            target="_blank"
            className="rounded-lg border border-white/20 px-5 py-2.5 text-sm transition hover:border-[#008CFF] hover:text-[#008CFF]"
          >
            View Website ↗
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-red-500/40 px-5 py-2.5 text-sm text-red-400 transition hover:bg-red-500 hover:text-white"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">

        {/* PAGE TITLE */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#008CFF]">
              Portfolio Management
            </p>
            <h2 className="text-4xl font-bold">
              Dashboard Overview
            </h2>
            <p className="mt-3 text-gray-400">
              Manage your data analytics portfolio projects.
            </p>
          </div>

          <Link
            href="/admin/projects/new"
            className="rounded-lg bg-[#008CFF] px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
          >
            + Add New Project
          </Link>
        </div>

        {/* STATISTICS */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border border-white/10 bg-[#171717] p-6">
            <p className="text-sm text-gray-400">Total Projects</p>
            <h3 className="mt-3 text-4xl font-bold text-white">
              {totalProjects}
            </h3>
            <p className="mt-2 text-xs text-gray-500">
              All portfolio projects
            </p>
          </div>

          <div className="rounded-xl border border-[#008CFF]/30 bg-[#171717] p-6">
            <p className="text-sm text-gray-400">Published Projects</p>
            <h3 className="mt-3 text-4xl font-bold text-[#008CFF]">
              {publishedProjects}
            </h3>
            <p className="mt-2 text-xs text-gray-500">
              Visible on your website
            </p>
          </div>

          <div className="rounded-xl border border-yellow-500/20 bg-[#171717] p-6">
            <p className="text-sm text-gray-400">Draft Projects</p>
            <h3 className="mt-3 text-4xl font-bold text-yellow-400">
              {draftProjects}
            </h3>
            <p className="mt-2 text-xs text-gray-500">
              Not published yet
            </p>
          </div>

        </div>

        {/* PROJECT MANAGEMENT */}
        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#171717]">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6">
            <div>
              <h3 className="text-xl font-bold">Your Projects</h3>
              <p className="mt-1 text-sm text-gray-400">
                Projects stored in your Supabase database.
              </p>
            </div>

            <span className="rounded-full bg-[#008CFF]/10 px-4 py-2 text-sm text-[#008CFF]">
              {totalProjects} Projects
            </span>
          </div>

          {error && (
            <div className="m-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {projects.length === 0 && !error ? (
            <div className="p-12 text-center">
              <p className="text-gray-400">No projects found.</p>
              <Link
                href="/admin/projects/new"
                className="mt-4 inline-block text-[#008CFF] hover:text-white"
              >
                Add your first project →
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-black/40 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Project</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Featured</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {projects.map((project) => (
                    <tr
                      key={project.id}
                      className="transition hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold">{project.title}</p>
                        <p className="mt-1 text-xs text-gray-500">
                          /projects/{project.slug}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-400">
                        {project.category}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            project.published
                              ? "bg-green-500/10 text-green-400"
                              : "bg-yellow-500/10 text-yellow-400"
                          }`}
                        >
                          {project.published ? "Published" : "Draft"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {project.featured ? (
                          <span className="text-[#008CFF]">Yes</span>
                        ) : (
                          <span className="text-gray-500">No</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </section>

      </div>
    </main>
  );
}

