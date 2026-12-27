
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    async function getProjects() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (!error) {
        setProjects(data || []);
      } else {
        console.error("Project loading error:", error.message);
      }
    }

    getProjects();
  }, []);

  // RESPONSIVE CAROUSEL
  useEffect(() => {
    function updateVisibleCards() {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    }

    updateVisibleCards();

    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  // FEATURED PROJECTS FIRST
  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [projects]);

  const maxIndex = Math.max(0, sortedProjects.length - visibleCards);

  useEffect(() => {
    setCurrentIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  function previousProjects() {
    setCurrentIndex((current) => Math.max(0, current - 1));
  }

  function nextProjects() {
    setCurrentIndex((current) => Math.min(maxIndex, current + 1));
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* NAVIGATION */}
      <nav className="relative z-30 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 bg-black px-6 py-6 md:px-20">

        <Link href="/" className="text-2xl font-bold tracking-wide">
          JAMIL<span className="text-[#008CFF]">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 md:gap-8">

          {[
            ["Home", "#home"],
            ["Projects", "#projects"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <a
              key={label}
              href={link}
              className="transition-colors duration-300 hover:text-[#008CFF]"
            >
              {label}
            </a>
          ))}

          {/* ADMIN LOGIN BUTTON */}
          <Link
            href="/admin/login"
            className="rounded-lg border border-[#008CFF]/60 px-4 py-2 font-semibold text-[#008CFF] transition duration-300 hover:bg-[#008CFF] hover:text-white hover:shadow-[0_0_20px_rgba(0,140,255,0.35)]"
          >
            Admin Login
          </Link>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate grid min-h-[700px] items-center overflow-hidden bg-black md:min-h-[750px] md:grid-cols-2"
      >

        {/* DESKTOP ANIMATED PORTRAIT */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-1/2 overflow-hidden bg-black md:block">

          <img
            src="/hero-portrait.gif"
            alt="Blue digital portrait"
            className="absolute inset-0 h-full w-full object-contain object-top"
          />

          <div className="absolute inset-y-0 left-0 z-10 w-2/3 bg-gradient-to-r from-black via-black/80 to-transparent" />

          <div className="absolute inset-x-0 top-0 z-10 h-56 bg-gradient-to-b from-black via-black/70 to-transparent" />

          <div className="absolute inset-x-0 top-0 z-20 h-48 bg-[radial-gradient(ellipse_at_top,rgba(0,120,255,0.35),transparent_70%)]" />

          <div className="absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#008CFF]/10 to-transparent" />

        </div>

        {/* HERO CONTENT */}
        <div className="relative z-20 px-8 py-24 md:pl-20 md:pr-8">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#008CFF]">
            Data Analytics · Business Intelligence
          </p>

          <h2 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
            Turning Data Into
            <span className="block text-[#008CFF]">
              Business Insights.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
            Hello, I'm Muhammad Jamil. I work with Python, SQL and Power BI
            to transform complex data into meaningful insights and business
            decisions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-[#008CFF] px-7 py-3 font-semibold text-white shadow-[0_0_20px_rgba(0,140,255,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-white hover:to-[#BDE3FF] hover:text-black hover:shadow-[0_0_15px_white,0_0_35px_#008CFF]"
            >
              Explore Projects
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-[#008CFF]/60 px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-gradient-to-r hover:from-white hover:to-[#BDE3FF] hover:text-black hover:shadow-[0_0_15px_white,0_0_35px_#008CFF]"
            >
              Contact Me
            </a>

          </div>
        </div>

        {/* MOBILE PORTRAIT */}
        <div className="relative h-[500px] overflow-hidden bg-black md:hidden">

          <img
            src="/hero-portrait.gif"
            alt="Blue digital portrait"
            className="h-full w-full object-contain object-top"
          />

          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black via-black/60 to-transparent" />

          <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(0,120,255,0.3),transparent_70%)]" />

        </div>

      </section>

      {/* FEATURED PROJECTS CAROUSEL */}
      <section
        id="projects"
        className="bg-[#171717] px-8 py-20 md:px-20"
      >

        <div className="mx-auto max-w-[1600px]">

          {/* SECTION HEADER */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#008CFF]">
                My Work
              </p>

              <h2 className="text-4xl font-bold md:text-5xl">
                Featured Projects
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-gray-400">
                Explore my data analytics and business intelligence projects,
                combining technical skills with practical business insights.
              </p>
            </div>

            {/* CAROUSEL CONTROLS */}
            {sortedProjects.length > visibleCards && (
              <div className="flex shrink-0 gap-3">

                <button
                  type="button"
                  onClick={previousProjects}
                  disabled={currentIndex === 0}
                  aria-label="Previous projects"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition hover:border-[#008CFF] hover:bg-[#008CFF] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={nextProjects}
                  disabled={currentIndex >= maxIndex}
                  aria-label="Next projects"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition hover:border-[#008CFF] hover:bg-[#008CFF] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ›
                </button>

              </div>
            )}

          </div>

          {/* PROJECT CAROUSEL */}
          <div className="mt-12 overflow-hidden">

            {sortedProjects.length > 0 ? (
              <div
                className="flex items-stretch transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
                }}
              >

                {sortedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="shrink-0 px-2"
                    style={{ width: `${100 / visibleCards}%` }}
                  >

                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-black transition-all duration-300 hover:-translate-y-2 hover:border-[#008CFF]/70 hover:shadow-[0_0_25px_rgba(0,140,255,0.15)]">

                      {/* PROJECT COVER IMAGE */}
                      <a
                        href={`/projects/${project.slug}`}
                        className="relative block aspect-[16/9] overflow-hidden bg-[#101010]"
                      >

                        {project.cover_image ? (
                          <img
                            src={project.cover_image}
                            alt={project.title}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <span className="text-5xl text-[#008CFF]">▦</span>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />

                        <div className="absolute left-5 top-5">
                          <span className="rounded-md border border-[#008CFF]/40 bg-black/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#008CFF]">
                            {project.category}
                          </span>
                        </div>

                        {project.featured && (
                          <div className="absolute right-5 top-5">
                            <span className="rounded-md bg-[#008CFF] px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/30">
                              Featured
                            </span>
                          </div>
                        )}

                      </a>

                      {/* PROJECT INFORMATION */}
                      <div className="flex flex-1 flex-col p-6 md:p-7">

                        <h3 className="min-h-[60px] text-xl font-bold leading-snug transition group-hover:text-[#008CFF] md:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-4 line-clamp-3 min-h-[84px] text-sm leading-7 text-gray-400 md:text-base">
                          {project.description}
                        </p>

                        {/* TECHNOLOGY TAGS */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {(project.tools || []).slice(0, 4).map((tool, index) => (
                            <span
                              key={index}
                              className="rounded-full border border-[#008CFF]/30 bg-[#008CFF]/5 px-3 py-1 text-xs text-[#008CFF]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* PROJECT ACTIONS */}
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 mt-7">

                          <a
                            href={`/projects/${project.slug}`}
                            className="font-semibold text-[#008CFF] transition hover:text-white"
                          >
                            View Details →
                          </a>

                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-gray-400 transition hover:text-[#008CFF]"
                            >
                              GitHub ↗
                            </a>
                          )}

                        </div>

                      </div>

                    </article>

                  </div>
                ))}

              </div>
            ) : (
              <p className="py-10 text-gray-400">
                No published projects yet.
              </p>
            )}

          </div>

          {/* CAROUSEL POSITION INDICATORS */}
          {sortedProjects.length > visibleCards && (
            <div className="mt-8 flex justify-center gap-2">

              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to project position ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-8 bg-[#008CFF]"
                      : "w-2 bg-gray-600 hover:bg-gray-400"
                  }`}
                />

              ))}

            </div>
          )}

          {/* VIEW ALL PROJECTS */}
          <div className="mt-12 text-center">
            <a
              href="/projects"
              className="inline-flex items-center gap-3 rounded-lg border border-[#008CFF]/50 px-7 py-3 font-semibold text-[#008CFF] transition duration-300 hover:border-[#008CFF] hover:bg-[#008CFF] hover:text-white"
            >
              View All Projects
              <span>→</span>
            </a>
          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-black px-8 py-24 md:px-20"
      >

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#008CFF]">
          About Me
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Data Meets Business Experience
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          I combine business and supply chain experience with data analytics
          skills to understand performance, discover opportunities and support
          better business decisions.
        </p>

      </section>

      {/* SHARED CONTACT FOOTER */}
      <SiteFooter />

    </main>
  );
}
