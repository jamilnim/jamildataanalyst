
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const ADMIN_EMAIL = "jamilnimbook2@gmail.com";

const initialForm = {
  title: "",
  slug: "",
  category: "",
  description: "",
  overview: "",
  tools: "",
  objectives: "",
  metrics: "",
  workflow: "",
  cover_image: "",
  dashboard_images: "",
  powerbi_url: "",
  github_url: "",
  dashboard_pdf: "",
  business_report: "",
  workflow_pdf: "",
  featured: false,
  published: false,
};

export default function NewProjectPage() {
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data, error } = await supabase.auth.getSession();
      const user = data?.session?.user;

      if (
        error ||
        !user ||
        user.email?.toLowerCase() !== ADMIN_EMAIL
      ) {
        router.replace("/admin/login");
        return;
      }

      setChecking(false);
    }

    checkAdmin();
  }, [router]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleTitleChange(event) {
    const title = event.target.value;

    setForm((previous) => ({
      ...previous,
      title,
      slug: title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    }));
  }

  function parseRows(value, fields) {
    if (!value.trim()) return [];

    return value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split("|").map((part) => part.trim());

        if (parts.length !== fields.length || parts.some((part) => !part)) {
          throw new Error(
            `Please check this entry: "${line}". Use ${fields.length} fields separated by |.`
          );
        }

        return Object.fromEntries(
          fields.map((field, index) => [field, parts[index]])
        );
      });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      const user = sessionData?.session?.user;

      if (
        sessionError ||
        !user ||
        user.email?.toLowerCase() !== ADMIN_EMAIL
      ) {
        throw new Error("Your admin session has expired. Please log in again.");
      }

      if (!form.title.trim() || !form.slug.trim() || !form.category.trim()) {
        throw new Error("Please complete the title, slug and category.");
      }

      const tools = form.tools
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const objectives = form.objectives
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      const metrics = parseRows(form.metrics, [
        "name",
        "value",
        "description",
      ]);

      const workflow = parseRows(form.workflow, [
        "title",
        "description",
      ]);

      const dashboardImages = parseRows(form.dashboard_images, [
        "title",
        "url",
      ]);

      const projectData = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category.trim(),
        description: form.description.trim(),
        overview: form.overview.trim(),
        tools,
        objectives,
        metrics,
        workflow,
        cover_image: form.cover_image.trim() || null,
        dashboard_images: dashboardImages,
        powerbi_url: form.powerbi_url.trim() || null,
        github_url: form.github_url.trim() || null,
        dashboard_pdf: form.dashboard_pdf.trim() || null,
        business_report: form.business_report.trim() || null,
        workflow_pdf: form.workflow_pdf.trim() || null,
        featured: form.featured,
        published: form.published,
      };

      const { error: insertError } = await supabase
        .from("projects")
        .insert([projectData]);

      if (insertError) {
        throw insertError;
      }

      setSuccess("Project saved successfully!");

      setTimeout(() => {
        router.push("/admin");
        router.refresh();
      }, 1200);

    } catch (err) {
      setError(err.message || "Something went wrong while saving the project.");
    } finally {
      setSaving(false);
    }
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-[#008CFF]">Checking administrator access...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#171717] px-6 py-6 md:px-12">
        <div>
          <h1 className="text-2xl font-bold">
            JAMIL<span className="text-[#008CFF]">.</span>
            <span className="ml-3 text-sm font-normal text-gray-400">
              Admin
            </span>
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Create a new portfolio project
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-lg border border-white/20 px-5 py-2.5 text-sm transition hover:border-[#008CFF] hover:text-[#008CFF]"
        >
          ← Back to Dashboard
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12">

        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#008CFF]">
            Portfolio Management
          </p>
          <h2 className="text-4xl font-bold">Add New Project</h2>
          <p className="mt-3 text-gray-400">
            Enter your project information and save it to Supabase.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* BASIC INFORMATION */}
          <section className="space-y-6 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">01. Basic Information</h3>
              <p className="mt-1 text-sm text-gray-400">
                Main details displayed on your portfolio.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Project Title *">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleTitleChange}
                  required
                  placeholder="Fashion Supply Chain Analytics"
                  className={inputClass}
                />
              </Field>

              <Field label="Project Slug *">
                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  required
                  placeholder="fashion-supply-chain-analytics"
                  className={inputClass}
                />
              </Field>

              <Field label="Category *">
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  placeholder="Data Analytics"
                  className={inputClass}
                />
              </Field>

              <Field label="Technology Stack">
                <input
                  name="tools"
                  value={form.tools}
                  onChange={handleChange}
                  placeholder="Python, SQL, Power BI"
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-gray-500">
                  Separate technologies with commas.
                </p>
              </Field>
            </div>

            <Field label="Short Description">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="A short introduction to your project..."
                className={inputClass}
              />
            </Field>

            <Field label="Project Overview">
              <textarea
                name="overview"
                value={form.overview}
                onChange={handleChange}
                rows={5}
                placeholder="Explain the business context, dataset and analysis..."
                className={inputClass}
              />
            </Field>
          </section>

          {/* OBJECTIVES */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">02. Project Objectives</h3>
              <p className="mt-1 text-sm text-gray-400">
                Enter one objective per line.
              </p>
            </div>

            <Field label="Objectives">
              <textarea
                name="objectives"
                value={form.objectives}
                onChange={handleChange}
                rows={6}
                placeholder={`Analyze sales and revenue performance\nIdentify supply chain inefficiencies\nEvaluate delivery performance`}
                className={inputClass}
              />
            </Field>
          </section>

          {/* METRICS */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">03. Key Metrics & KPIs</h3>
              <p className="mt-1 text-sm text-gray-400">
                Enter one metric per line using this format:
              </p>
              <p className="mt-2 rounded-lg bg-black p-3 text-xs text-[#008CFF]">
                Metric name | Value | Description
              </p>
              <p className="text-xs text-gray-500">
                Example: Total Sales | $12.5M | Total sales across all orders
              </p>
            </div>

            <Field label="Metrics">
              <textarea
                name="metrics"
                value={form.metrics}
                onChange={handleChange}
                rows={7}
                placeholder={`Total Sales | $12.5M | Total sales value\nTotal Orders | 180K | Number of orders\nProfit Margin | 18% | Overall profit margin`}
                className={inputClass}
              />
            </Field>
          </section>

          {/* WORKFLOW */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">04. Project Workflow</h3>
              <p className="mt-1 text-sm text-gray-400">
                Add your workflow steps in order.
              </p>
              <p className="mt-2 rounded-lg bg-black p-3 text-xs text-[#008CFF]">
                Step title | Step description
              </p>
            </div>

            <Field label="Workflow Steps">
              <textarea
                name="workflow"
                value={form.workflow}
                onChange={handleChange}
                rows={7}
                placeholder={`Data Collection | Collected the original dataset\nData Cleaning | Cleaned data using Python\nData Analysis | Performed SQL analysis\nVisualization | Created Power BI dashboards`}
                className={inputClass}
              />
            </Field>
          </section>

          {/* IMAGES */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">05. Project Images</h3>
              <p className="mt-1 text-sm text-gray-400">
                Add public image URLs from your Supabase Storage.
              </p>
            </div>

            <Field label="Cover Image URL">
              <input
                name="cover_image"
                type="url"
                value={form.cover_image}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
              />
            </Field>

            <Field label="Dashboard Images">
              <p className="mb-2 text-xs text-gray-500">
                One image per line: Image title | Image URL
              </p>
              <textarea
                name="dashboard_images"
                value={form.dashboard_images}
                onChange={handleChange}
                rows={5}
                placeholder={`Sales Dashboard | https://...\nProfit Analysis | https://...`}
                className={inputClass}
              />
            </Field>
          </section>

          {/* DOCUMENTS AND LINKS */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">06. Documents & External Links</h3>
              <p className="mt-1 text-sm text-gray-400">
                Add links to your reports, dashboards and source code.
              </p>
            </div>

            <Field label="Interactive Power BI URL">
              <input
                name="powerbi_url"
                type="url"
                value={form.powerbi_url}
                onChange={handleChange}
                placeholder="https://app.powerbi.com/..."
                className={inputClass}
              />
            </Field>

            <Field label="GitHub Repository URL">
              <input
                name="github_url"
                type="url"
                value={form.github_url}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className={inputClass}
              />
            </Field>

            <Field label="Dashboard PDF URL">
              <input
                name="dashboard_pdf"
                type="url"
                value={form.dashboard_pdf}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
              />
            </Field>

            <Field label="Business Report PDF URL">
              <input
                name="business_report"
                type="url"
                value={form.business_report}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
              />
            </Field>

            <Field label="Workflow PDF URL">
              <input
                name="workflow_pdf"
                type="url"
                value={form.workflow_pdf}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
              />
            </Field>
          </section>

          {/* PUBLISH SETTINGS */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#171717] p-6 md:p-8">
            <div>
              <h3 className="text-xl font-bold">07. Publishing Settings</h3>
              <p className="mt-1 text-sm text-gray-400">
                Choose how your project appears on the website.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-4 rounded-lg border border-white/10 bg-black p-4">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="mt-1 h-5 w-5 accent-[#008CFF]"
              />
              <span>
                <span className="block font-semibold">Featured Project</span>
                <span className="mt-1 block text-sm text-gray-400">
                  Highlight this project in the homepage carousel.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-4 rounded-lg border border-white/10 bg-black p-4">
              <input
                type="checkbox"
                name="published"
                checked={form.published}
                onChange={handleChange}
                className="mt-1 h-5 w-5 accent-[#008CFF]"
              />
              <span>
                <span className="block font-semibold">Publish Project</span>
                <span className="mt-1 block text-sm text-gray-400">
                  Make this project visible to website visitors.
                </span>
              </span>
            </label>
          </section>

          {/* FEEDBACK */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
              {success}
            </div>
          )}

          {/* FORM ACTIONS */}
          <div className="flex flex-wrap justify-end gap-4 pb-12">
            <Link
              href="/admin"
              className="rounded-lg border border-white/20 px-7 py-3 font-semibold transition hover:border-white"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#008CFF] px-8 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving Project..." : "Save Project"}
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#008CFF] focus:ring-1 focus:ring-[#008CFF]";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        {label}
      </label>
      {children}
    </div>
  );
}
