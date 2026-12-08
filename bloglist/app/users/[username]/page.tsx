import { notFound } from "next/navigation"
import { getUserByUsername } from "../../services/users"
import Link from "next/link"

export const instant = false

export default async function UserPage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  const user = await getUserByUsername(username)

  if (!user) {
    notFound()
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <h2>Added blogs</h2>
      <ul>
        {user.blogs.map((blog) => (
        <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
        </li>
        ))}
      </ul>
    </div>
  )
}
