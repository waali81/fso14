import { redirect } from "next/navigation"
import { getCurrentUser } from "@/app/services/session"
import { generateToken } from "@/app/actions/users"
import Link from "next/link"
import { markAsRead } from "@/app/actions/blogs"
import { connection } from "next/server"

export const instant = false

const MePage = async () => {
  await connection()
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const unreadBlogs = user.readingList.filter((item) => !item.read)
  const readBlogs = user.readingList.filter((item) => item.read)

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          My profile
        </h1>

        <div data-testid="user-profile" className="space-y-3 mb-6">
          <p data-testid="user-name" className="text-gray-700 dark:text-gray-200">
            <span className="font-medium">Name:</span> {user.name}
          </p>

          <p data-testid="user-username" className="text-gray-700 dark:text-gray-200">
            <span className="font-medium">Username:</span> {user.username}
          </p>
        </div>

        <div data-testid="api-token-section" className="border-t border-gray-200 dark:border-gray-700 pt-5">
          <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            API token
          </h2>

          {user.token ? (
            <div className="mb-4">
              <p className="text-gray-700 dark:text-gray-200 font-medium mb-2">
                Current token:
              </p>
              <p data-testid="token-display" className="text-gray-700 dark:text-gray-200 break-all">
                <code data-testid="api-token">{user.token}</code>
              </p>
            </div>
          ) : (
            <p data-testid="no-token-message" className="text-gray-500 dark:text-gray-400 mb-4">
              No API token generated yet.
            </p>
          )}

          <form action={generateToken}>
            <button
              type="submit"
              data-testid="generate-token-button"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              Generate new token
            </button>
          </form>

          <div data-testid="reading-list-section" className="border-t border-gray-200 dark:border-gray-700 pt-5 mt-5">
            <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
              Reading List
            </h2>

            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
              Unread ({unreadBlogs.length})
            </h3>

            {unreadBlogs.length > 0 ? (
              <ul data-testid="unread-section" className="space-y-3 mb-5">
                {unreadBlogs.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 shadow-sm"
                  >
                    <Link
                      href={`/blogs/${item.blog.id}`}
                      className="text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      {item.blog.title}
                    </Link>

                    <form action={markAsRead}>
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        data-testid={`mark-read-${item.id}`}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm"
                      >
                        Mark as read
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            ) : (
              <p
                data-testid="empty-reading-list"
                className="text-gray-500 dark:text-gray-400 mb-5"
              >
                <span data-testid="no-unread-blogs">No unread blogs.</span>
              </p>
/*               <p data-testid="no-unread-blogs" className="text-gray-500 dark:text-gray-400 mb-5">
                No unread blogs.
              </p> */
            )}
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
              Read ({readBlogs.length})
            </h3>

            {readBlogs.length > 0 ? (
              <ul className="space-y-3">
                {readBlogs.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 shadow-sm"
                  >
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
                No read blogs.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MePage