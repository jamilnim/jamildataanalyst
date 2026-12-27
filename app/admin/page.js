
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const ADMIN_EMAIL = "jamilnimbook2@gmail.com";

export default function AdminDashboard() {
  const router = useRouter();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    setLoading(true);
    setError("");

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    const user = sessionData?.session?.user;

    if (
      sessionError ||
      !user ||
      user.email?.toLowerCase() !== ADMIN_EMAIL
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

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  async function handleDelete(project) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(project.id);
    setError("");

    const { error: deleteError } = await supabase
      .from("projects")
      .delete()
      .eq("id", project.id);

    if (deleteError) {
      setError(deleteError.message);
      setDeletingId(null);
      return;
    }

    setProjects((previous) =>
      previous.filter((item) => item.id !== project.id)
    );

    setDeletingId(null);
  }

  const totalProjects = projects.length;
  const publishedProjects = projects.filter(
    (project) => project.published
  ).length;
  const draftProjects = totalProjects - publishedProjects;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-[#008CFF]">
          Loading admin dashboard...
        </p>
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

          <StatCard
            title="Total Projects"
            value={totalProjects}
            description="All portfolio projects"
          />

          <StatCard
            title="Published Projects"
            value={publishedProjects}
            description="Visible on your website"
            color="text-[#008CFF]"
          />

          <StatCard
            title="Draft Projects"
            value={draftProjects}
            description="Not published yet"
            color="text-yellow-400"
          />

        </div>

        {/* PROJECT MANAGEMENT */}
        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#171717]">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6">
            <div>
              <h3 className="text-xl font-bold">
                Your Projects
              </h3>

              <p className="mt-1 text-sm text-gray-400">
                Edit, publish or delete your projects.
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
              <p className="text-gray-400">
                No projects found.
              </p>

              <Link
                href="/admin/projects/new"
                className="mt-4 inline-block text-[#008CFF] hover:text-white"
              >
                Add your first project →
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[950px] text-left">

                <thead className="bg-black/40 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Project</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Featured</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">

                  {projects.map((project) => (
                    <tr
                      key={project.id}
                      className="transition hover:bg-white/[0.03]"
                    >

                      <td className="px-6 py-5">
                        <p className="font-semibold">
                          {project.title}
                        </p>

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
                          <span className="text-[#008CFF]">
                            Yes
                          </span>
                        ) : (
                          <span className="text-gray-500">
                            No
                          </span>
                        )}
                      </td>

                      {/* ACTIONS */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">

                          <Link
                            href={`/admin/projects/edit/${project.id}`}
                            className="rounded-lg border border-[#008CFF]/40 px-4 py-2 text-sm font-medium text-[#008CFF] transition hover:bg-[#008CFF] hover:text-white"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDelete(project)}
                            disabled={deletingId === project.id}
                            className="rounded-lg border border-red-500/40 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                          >
                            {deletingId === project.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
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

function StatCard({ title, value, description, color = "text-white" }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#171717] p-6">
      <p className="text-sm text-gray-400">{title}</p>

      <h3 className={`mt-3 text-4xl font-bold ${color}`}>
        {value}
      </h3>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}
