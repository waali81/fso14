import { redirect } from "next/navigation"
import { getCurrentUser } from "@/app/services/session"
import { generateToken } from "@/app/actions/users"
import Link from "next/link"

export const instant = false

const MePage = async () => {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          My profile
        </h1>

        <div className="space-y-3 mb-6">
          <p className="text-gray-700 dark:text-gray-200">
            <span className="font-medium">Name:</span> {user.name}
          </p>

          <p className="text-gray-700 dark:text-gray-200">
            <span className="font-medium">Username:</span> {user.username}
          </p>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
          <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            API token
          </h2>

          {user.token ? (
            <div className="mb-4">
              <p className="text-gray-700 dark:text-gray-200 font-medium mb-2">
                Current token:
              </p>
              <p className="text-gray-700 dark:text-gray-200 break-all">
                {user.token}
              </p>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No API token generated yet.
            </p>
          )}

          <form action={generateToken}>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              Generate new token
            </button>
          </form>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-5 mt-5">
            <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
              Reading List
            </h2>

            {user.readingList.length > 0 ? (
              <ul className="space-y-3">
                {user.readingList.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/blogs/${item.blog.id}`}
                      className="text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      {item.blog.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">
                Your reading list is empty.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default MePage