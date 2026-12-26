
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function ProjectDetails() {
  const params = useParams();
  const slug = params.slug;

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [imageZoom, setImageZoom] = useState(false);

  useEffect(() => {
    async function getProject() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .single();

      if (error) {
        setError("Project not found or unavailable.");
      } else {
        setProject(data);
      }

      setLoading(false);
    }

    if (slug) getProject();
  }, [slug]);

  const dashboardImages = Array.isArray(project?.dashboard_images)
    ? project.dashboard_images
    : [];

  const currentImage = dashboardImages[activeImage];

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setImageZoom(false);
      }

      if (imageZoom && dashboardImages.length > 1) {
        if (event.key === "ArrowRight") {
          setActiveImage((current) =>
            current < dashboardImages.length - 1 ? current + 1 : 0
          );
        }

        if (event.key === "ArrowLeft") {
          setActiveImage((current) =>
            current > 0 ? current - 1 : dashboardImages.length - 1
          );
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [imageZoom, dashboardImages.length]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-blue-400 text-lg animate-pulse">
          Loading project...
        </p>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-5">
        <h1 className="text-3xl font-bold">Project Not Found</h1>
        <p className="text-gray-400">
          {error || "This project is unavailable."}
        </p>
        <Link href="/" className="text-blue-400 hover:text-white transition">
          Back to Home
        </Link>
      </main>
    );
  }

  const metrics = Array.isArray(project.metrics) ? project.metrics : [];
  const tools = Array.isArray(project.tools) ? project.tools : [];
  const objectives = Array.isArray(project.objectives)
    ? project.objectives
    : [];
  const workflow = Array.isArray(project.workflow) ? project.workflow : [];

  function showPreviousImage() {
    setActiveImage((current) =>
      current === 0 ? dashboardImages.length - 1 : current - 1
    );
  }

  function showNextImage() {
    setActiveImage((current) =>
      current === dashboardImages.length - 1 ? 0 : current + 1
    );
  }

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
            ← Back to Portfolio
          </Link>
        </div>
      </nav>

      {/* PROJECT HERO */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* PROJECT INFORMATION */}
          <div>
            <p className="text-blue-400 uppercase tracking-[0.3em] text-sm mb-5">
              {project.category}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-7">
              {project.title}
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/20 transition"
              >
                View GitHub Repository ↗
              </a>
            )}
          </div>

          {/* DASHBOARD IMAGE CAROUSEL */}
          <div className="relative">
            {dashboardImages.length > 0 ? (
              <div className="relative">

                <div className="rounded-2xl overflow-hidden border border-blue-500/30 bg-[#101010] shadow-2xl shadow-blue-500/10">

                  <button
                    type="button"
                    onClick={() => setImageZoom(true)}
                    className="block w-full cursor-zoom-in"
                    aria-label="Zoom dashboard image"
                  >
                    <img
                      src={currentImage?.url}
                      alt={currentImage?.title || "Project dashboard"}
                      className="w-full h-[280px] md:h-[420px] object-contain bg-[#101010] hover:scale-[1.02] transition duration-300"
                    />
                  </button>

                  <div className="px-5 py-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-white">
                        {currentImage?.title || "Dashboard"}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Click image to zoom
                      </p>
                    </div>

                    <span className="text-sm text-blue-400">
                      {activeImage + 1} / {dashboardImages.length}
                    </span>
                  </div>
                </div>

                {dashboardImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousImage}
                      aria-label="Previous dashboard image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white hover:bg-blue-600 transition"
                    >
                      ‹
                    </button>

                    <button
                      type="button"
                      onClick={showNextImage}
                      aria-label="Next dashboard image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white hover:bg-blue-600 transition"
                    >
                      ›
                    </button>

                    <div className="flex justify-center gap-2 mt-5">
                      {dashboardImages.map((image, index) => (
                        <button
                          key={image.url || index}
                          type="button"
                          onClick={() => setActiveImage(index)}
                          aria-label={`Show dashboard image ${index + 1}`}
                          className={`h-2.5 rounded-full transition-all ${
                            activeImage === index
                              ? "w-8 bg-blue-500"
                              : "w-2.5 bg-gray-600 hover:bg-gray-400"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="h-[350px] rounded-2xl border border-white/10 bg-[#111] flex items-center justify-center text-gray-500">
                No dashboard images uploaded yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* IMAGE ZOOM */}
      {imageZoom && currentImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          onClick={() => setImageZoom(false)}
        >
          <button
            type="button"
            onClick={() => setImageZoom(false)}
            aria-label="Close image zoom"
            className="absolute top-5 right-6 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-blue-600 text-white text-3xl transition"
          >
            ×
          </button>

          {dashboardImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousImage();
                }}
                aria-label="Previous image"
                className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-blue-600 text-white text-3xl transition"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextImage();
                }}
                aria-label="Next image"
                className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-blue-600 text-white text-3xl transition"
              >
                ›
              </button>
            </>
          )}

          <div
            className="max-w-[95vw] max-h-[90vh] flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={currentImage.url}
              alt={currentImage.title || "Dashboard image"}
              className="max-w-full max-h-[82vh] object-contain rounded-lg shadow-2xl shadow-blue-500/10"
            />

            <div className="mt-4 text-center">
              <p className="text-white font-semibold">
                {currentImage.title || "Dashboard"}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {activeImage + 1} / {dashboardImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT DOCUMENTS - IMMEDIATELY AFTER HERO */}
      <section className="max-w-7xl mx-auto px-6 pb-16 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Project <span className="text-blue-500">Documents</span>
            </h2>
            <p className="text-gray-400 mt-2">
              Explore the dashboard and complete business analysis report.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">

            {project.dashboard_pdf && (
              <a
                href={project.dashboard_pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/20 transition"
              >
                <span>📊</span>
                Dashboard PDF ↗
              </a>
            )}

            {project.business_report && (
              <a
                href={project.business_report}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-lg border border-blue-500/40 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 font-semibold transition"
              >
                <span>📄</span>
                Business Report ↗
              </a>
            )}

          </div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">
          Project <span className="text-blue-500">Overview</span>
        </h2>

        <p className="text-gray-400 leading-8 max-w-4xl">
          {project.overview}
        </p>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          Technology <span className="text-blue-500">Stack</span>
        </h2>

        <div className="flex flex-wrap gap-4">
          {tools.map((tool, index) => (
            <span
              key={index}
              className="px-5 py-3 rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* OBJECTIVES */}
      {objectives.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-8">
            Project <span className="text-blue-500">Objectives</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {objectives.map((objective, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-[#111] border border-white/10"
              >
                <span className="text-blue-500 mr-3">✓</span>
                <span className="text-gray-300">{objective}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PROJECT METRICS */}
      {metrics.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-8">
            Key Project <span className="text-blue-500">Metrics</span>
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-[#111] border border-blue-500/20"
              >
                <p className="text-gray-400 text-sm mb-3">
                  {metric.label}
                </p>
                <p className="text-2xl md:text-3xl font-bold text-blue-400">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* INTERACTIVE POWER BI DASHBOARD */}
      {project.powerbi_url && (
        <section className="max-w-7xl mx-auto px-6 py-16 border-t border-white/10">
          <h2 className="text-3xl font-bold mb-6">
            Interactive <span className="text-blue-500">Power BI Dashboard</span>
          </h2>

          <a
            href={project.powerbi_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-7 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
          >
            Open Interactive Dashboard ↗
          </a>
        </section>
      )}

      {/* PROJECT WORKFLOW */}
      {workflow.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-8">
            Project <span className="text-blue-500">Workflow</span>
          </h2>

          <div className="space-y-5">
            {workflow.map((step, index) => (
              <div
                key={index}
                className="flex gap-5 p-6 rounded-xl bg-[#111] border border-white/10"
              >
                <div className="w-10 h-10 shrink-0 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">
                    {step.title || `Step ${index + 1}`}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description || step.details || ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Muhammad Jamil. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
