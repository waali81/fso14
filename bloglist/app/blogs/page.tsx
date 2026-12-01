const blogs = [
  {
    id: 1,
    title: "FSO Journey",
    author: "Bitti Nikkari",
    url: "https://example.com/",
    likes: 9,
  },
  {
    id: 2,
    title: "Next.js tips",
    author: "Ville Vinkkaaja",
    url: "https://example.com/next.js",
    likes: 5,
  },
  {
    id: 3,
    title: "Use Server",
    author: "Seppo Serveri",
    url: "https://example.com/userver",
    likes: 12,
  },
]

const Blogs = () => {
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