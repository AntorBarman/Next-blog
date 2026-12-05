"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";
import { categoriesList } from "@/data/blogs";

export default function LatestBlogs({
  blogs,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}) {
  const [activeBlog, setActiveBlog] = useState(null);

  return (
    <section id="latest-blogs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Latest Blogs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Recent Articles & Guides
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div id="categories" className="flex flex-wrap gap-2">
          {categoriesList.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {blogs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <p className="text-slate-700 font-semibold mb-2">
            কোনো ব্লগ পাওয়া যায়নি
          </p>
          <p className="text-sm text-slate-500 mb-4">
            অন্য কোনো ক্যাটাগরি বা কিওয়ার্ড দিয়ে খুঁজে দেখুন।
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="rounded-lg bg-indigo-600 text-white text-sm font-medium px-4 py-2 hover:bg-indigo-700 transition cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} onSelectBlog={setActiveBlog} />
          ))}
        </div>
      )}

      {/* Simple Reader Modal on Card Click */}
      {activeBlog && (
        <div
          onClick={() => setActiveBlog(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200"
          >
            <img
              src={activeBlog.image}
              alt={activeBlog.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-semibold text-indigo-600">{activeBlog.category}</span>
                <span>{activeBlog.date}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {activeBlog.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {activeBlog.description}
              </p>
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 transition cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}