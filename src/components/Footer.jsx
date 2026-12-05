export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Blogs", href: "#latest-blogs" },
    { label: "Categories", href: "#categories" },
  ];

  const socialLinks = [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ];

  return (
    <footer id="footer" className="bg-white border-t border-slate-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <a href="#home" className="inline-flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-base">
              B
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              Blog<span className="text-indigo-600">Vista</span>
            </span>
          </a>
          <p className="text-sm text-slate-500 mt-3 leading-relaxed">
            Next.js ও Tailwind CSS দিয়ে তৈরি আধুনিক রেসপন্সিভ ব্লগ ওয়েবসাইট।
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-indigo-600 transition">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
            Follow Us
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-semibold transition"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5 px-4 text-center text-xs text-slate-500">
        © 2026 BlogVista. All rights reserved.
      </div>
    </footer>
  );
}