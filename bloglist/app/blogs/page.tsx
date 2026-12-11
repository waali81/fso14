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
    <div>
      <h2>Blogs</h2>
      <form>
        <input type="text" name="filter" />
        <button type="submit">Search</button>
      </form>
      {blogs.map(blog =>
        <div key={blog.id}>
          <h3>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </h3>
          <p>Author: {blog.author}</p>
          <p>URL: <a href={blog.url}>{blog.url}</a></p>
          <p>Likes: {blog.likes}</p>
        </div>
      )}
    </div>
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