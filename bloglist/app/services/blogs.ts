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

let nextId = 4

export const getBlogs = () => {
  return blogs
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({
    id: nextId++,
    title,
    author,
    url,
    likes: 0,
  })
}

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}

export const likeBlog = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id)

  if (blog) {
    blog.likes += 1
  }
}