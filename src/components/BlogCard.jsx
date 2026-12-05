export default function BlogCard({ blog, onSelectBlog }) {
  return (
    <article
      onClick={() => onSelectBlog?.(blog)}
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col cursor-pointer"
    >
      {/* Blog Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur text-indigo-700 text-xs font-semibold px-3 py-1 shadow-xs">
          {blog.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 mb-2">{blog.date}</p>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
            {blog.title}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {blog.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
          <span>Read Article</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </article>
  );
}