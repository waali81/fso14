import { Suspense } from "react"
import Link from "next/link"
import { getBlogs } from "@/app/services/blogs"

const BlogList = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const allBlogs = await getBlogs()
  
  const blogs = allBlogs
    .filter((blog) =>
      blog.title.toLowerCase().includes(filter?.toLowerCase() || "")
    )
  .sort((a, b) => b.likes - a.likes)

  return (
    <main className="max-w-4xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Blogs</h2>

      <form className="flex gap-2 mb-8">
        <input
          data-testid="filter-input"
          type="text"
          name="filter"
          defaultValue={filter || ""}
          placeholder="Search blogs..."
          className="border border-gray-300 rounded-md px-4 py-2 flex-1"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md"
        >
          Search
        </button>
      </form>

      <div data-testid="blogs-list" className="space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm"
          >
            <h3 className="text-xl font-semibold mb-2">
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:underline"
              >
                {blog.title}
              </Link>
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-1">Author: {blog.author}</p>

            <p className="text-gray-600 dark:text-gray-300 mb-1">
              URL:{" "}
              <a
                href={blog.url}
                className="text-blue-600 dark:text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {blog.url}
              </a>
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {blog.likes} likes
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}

const Blogs = ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  return (
    <Suspense fallback={<p>Loading blogs...</p>}>
      <BlogList searchParams={searchParams} />
    </Suspense>
  )
}

export default Blogs