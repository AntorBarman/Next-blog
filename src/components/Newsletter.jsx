"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-3xl bg-slate-900 text-white px-6 py-12 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lg">
        <div className="max-w-xl text-center lg:text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Newsletter
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">
            নতুন ব্লগ পোস্ট, টিউটোরিয়াল এবং ওয়েব ডেভেলপমেন্ট আপডেট সরাসরি আপনার ইনবক্সে পান।
          </p>
        </div>

        <div className="w-full max-w-md">
          {subscribed ? (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 p-4 text-sm text-center">
              ধন্যবাদ! আমাদের নিউজলেটারে সফলভাবে সাবস্ক্রাইব করা হয়েছে।
              <button
                type="button"
                onClick={() => setSubscribed(false)}
                className="block mx-auto mt-2 text-xs underline text-emerald-300 cursor-pointer"
              >
                আরেকটি ইমেইল দিন
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 text-sm transition shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}