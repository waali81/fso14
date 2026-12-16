import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "@/app/services/blogs"
import { likeBlogAction } from "@/app/actions/blogs"
import { getCurrentUser } from "@/app/services/session"
import { addToReadingList } from "@/app/actions/blogs"

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const user = await getCurrentUser()
    const isOnReadingList = user?.readingList.some(
      (item) => item.blogId === blog.id,
    )

  return (
    <main className="max-w-4xl mx-auto px-6 py-8">
      <div
        data-testid="blog-detail"
        className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <h2
          data-testid="blog-title"
          className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
          {blog.title}
        </h2>

        <p data-testid="blog-author" className="text-gray-600 dark:text-gray-300 mb-2">
          Author: {blog.author}
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-1">
          URL:{" "}
          <a
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline break-all"
          >
            {blog.url}
          </a>
        </p>

        <p className="text-gray-500 dark:text-gray-400 mb-4">
          Likes: {blog.likes}
        </p>

        <form action={likeBlogAction}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md"
          >
            Like
          </button>
        </form>
        {user && user.id !== blog.userId && (
          isOnReadingList ? (
            <button
              type="button"
              disabled
              className="bg-gray-400 text-white px-5 py-2 rounded-md mt-4 cursor-not-allowed"
            >
              Already in reading list
            </button>
          ) : (
            <form action={addToReadingList}>
              <input type="hidden" name="id" value={blog.id} />
              <button
                type="submit"
                data-testid="add-to-reading-list-button"
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md mt-4"
              >
                Add to reading list
              </button>
            </form>
          )
        )}
      </div>
    </main>
  )
}

const BlogPage = ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  return (
    <Suspense fallback={<p>Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage