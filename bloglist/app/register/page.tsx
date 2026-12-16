"use client"

import { useActionState } from "react"
import { registerUser } from "@/app/actions/users"

const initialState = {
  error: "",
  values: {
    username: "",
    name: "",
  },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <main className="max-w-md mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          Register
        </h2>

        <form action={formAction} className="space-y-5">
          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              autoComplete="username"
              required
              defaultValue={state.values.username}
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              defaultValue={state.values.name}
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Confirm password
            </label>
            <input
              type="password"
              name="passwordConfirm"
              autoComplete="new-password"
              required
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md"
          >
            Register
          </button>

          {state.error && (
            <p className="text-red-600 dark:text-red-400 text-sm">{state.error}</p>
          )}
        </form>
      </div>
    </main>
  )
}
