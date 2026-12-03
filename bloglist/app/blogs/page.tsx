import Link from "next/link"
import { getBlogs } from "../services/blogs"

const Blogs = () => {
  const blogs = getBlogs().sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>Blogs</h2>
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

export default Blogs