import Link from "next/link"
import { getUsers } from "@/app/services/users"

export const instant = false

export default async function UsersPage() {
  const users = await getUsers()

  return (
    <main className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Users
      </h1>

      <ul className="space-y-4">
        {users.map((user) => (
          <li
            key={user.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm"
          >
            <Link
              href={`/users/${user.username}`}
              className="text-xl font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:underline"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
