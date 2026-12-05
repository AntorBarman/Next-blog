export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <span className="inline-block rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold px-4 py-1.5 mb-5">
          Welcome to BlogVista • Tech & Learning Hub
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Read. Learn. <span className="text-indigo-600">Grow.</span>
        </h1>

        <p
          id="about"
          className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          নতুন কিছু জানুন, নিজেকে আরও উন্নত করুন। Next.js, আধুনিক ওয়েব ডেভেলপমেন্ট এবং প্রোডাক্টিভিটি নিয়ে সাজানো আমাদের কিউরেটেড ব্লগগুলো ঘুরে দেখুন।
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#latest-blogs"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3.5 text-sm sm:text-base shadow-md shadow-indigo-200 transition"
          >
            Explore Blogs
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="#newsletter"
            className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold px-6 py-3.5 text-sm sm:text-base border border-slate-300 transition"
          >
            Subscribe Newsletter
          </a>
        </div>
      </div>
    </section>
  );
}