import { getBlogs } from "../services/blogs"

const Blogs = () => {
  const blogs = getBlogs()

  return (
    <div>
      <h2>Blogs</h2>
      {blogs.map(blog =>
        <div key={blog.id}>
          <h3>{blog.title}</h3>
          <p>Author: {blog.author}</p>
          <p>URL: <a href={blog.url}>{blog.url}</a></p>
          <p>Likes: {blog.likes}</p>
        </div>
      )}
    </div>
  )
}

export default Blogs