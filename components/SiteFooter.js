
export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer
        id="contact"
        className="border-t border-[#008CFF]/20 bg-[#171717] px-6 py-14 text-white"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-3">

            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-bold">
                Let's <span className="text-[#008CFF]">Connect.</span>
              </h2>

              <p className="mt-4 max-w-sm leading-7 text-gray-400">
                Have a project, business challenge, or collaboration in mind?
                Feel free to get in touch. Let's turn data into meaningful insights.
              </p>

              <p className="mt-5 text-sm font-medium text-[#008CFF]">
                Data Analytics · Python · SQL · Power BI
              </p>
            </div>

            {/* Contact details */}
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                Contact Information
              </h3>

              <div className="space-y-4 text-gray-400">
                <p>
                  <span className="mb-1 block text-sm text-gray-500">Name</span>
                  Muhammad Jamil
                </p>

                <p>
                  <span className="mb-1 block text-sm text-gray-500">Email</span>
                  <a
                    href="mailto:jamilnimbook2@gmail.com"
                    className="transition hover:text-[#008CFF]"
                  >
                    jamilnimbook2@gmail.com
                  </a>
                </p>

                <p>
                  <span className="mb-1 block text-sm text-gray-500">Phone</span>
                  <a
                    href="tel:+3583261981"
                    className="transition hover:text-[#008CFF]"
                  >
                    +358 3261981
                  </a>
                </p>
              </div>
            </div>

            {/* Professional profiles */}
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                Professional Profiles
              </h3>

              <div className="flex flex-col items-start gap-4 text-gray-400">
                <a
                  href="https://github.com/jamilnim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#008CFF]"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/muhammad-jamil-1a7a6864/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#008CFF]"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://jamildataanalyst.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#008CFF]"
                >
                  Portfolio Website ↗
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-gray-500">
              © {currentYear} Muhammad Jamil. All rights reserved.
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Designed with a passion for Data and Business Intelligence.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/3583261981"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Muhammad Jamil on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition duration-300 hover:scale-110 hover:bg-[#20BA5A] md:bottom-8 md:right-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.99c0 2.29.6 4.52 1.74 6.5L3 29l6.67-1.74a12.94 12.94 0 0 0 6.35 1.66h.01c7.16 0 12.99-5.83 12.99-13S23.19 3 16.02 3zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.7 10.7 0 1 1 9 4.94zm5.87-8.02c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.15-.14.32-.38.48-.56.16-.19.21-.32.32-.53.1-.22.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.21 2.27 3.47 5.5 4.86.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </>
  );
}
