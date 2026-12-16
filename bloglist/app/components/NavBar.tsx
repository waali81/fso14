"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export default function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-6">
        <Link href="/" className="font-bold text-xl hover:text-blue-400">
          Home
        </Link>

        <Link href="/blogs" className="hover:text-blue-400">
          Blogs
        </Link>

        <Link href="/users" className="hover:text-blue-400">
          Users
        </Link>

        {session ? (
          <>
            <Link
              href="/blogs/new" className="hover:text-blue-400">
              Create a new blog
            </Link>

            <Link href="/me" className="hover:text-blue-400">
              me
            </Link>

            <div className="ml-auto flex items-center gap-4">
              <em className="text-gray-300">
                {session.user?.name} logged in
              </em>

              <button
                onClick={() => signOut()}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md">
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="ml-auto flex items-center gap-4">
            <Link href="/login" className="hover:text-blue-400">
              login
            </Link>

            <Link
              href="/register"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md">
              register
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}