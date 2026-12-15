import { notFound } from "next/navigation"
import { getUserByUsername } from "@/app/services/users"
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
    <main className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {user.name}
        </h1>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Added blogs
      </h2>

      <ul className="space-y-4">
        {user.blogs.map((blog) => (
          <li
            key={blog.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm mb-6"
          >
            <Link
              href={`/blogs/${blog.id}`}
              className="text-xl font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:underline:underline"
            >
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
