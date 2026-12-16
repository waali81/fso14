"use client"

import { useActionState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useNotification } from "@/app/components/NotificationContext"
import { createBlog } from "@/app/actions/blogs"

const NewBlogForm = () => {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
    values: {
      title: "",
      author: "",
      url: "",
    },
    success: false,
  })
  const router = useRouter()
  const { showNotification } = useNotification()
  const handledSuccess = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success && !handledSuccess.current) {
      handledSuccess.current = true
      formRef.current?.reset()
      showNotification("Blog created successfully", "success")
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <main className="max-w-2xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          Create a new blog
        </h2>

        <form
          action={(formData) => {
            handledSuccess.current = false
            formAction(formData)
          }}
          ref={formRef}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="title"
              className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Title
            </label>
            <input
            id="title"
              type="text"
              name="title"
              defaultValue={state.values?.title}
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors.title && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                {state.errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="author"
              className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              Author
            </label>
            <input
              id="author"
              type="text"
              name="author"
              defaultValue={state.values?.author}
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors.author && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                {state.errors.author}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="url"
              className="block font-medium text-gray-700 dark:text-gray-200 mb-1">
              URL
            </label>
            <input
              id="url"
              type="text"
              name="url"
              defaultValue={state.values?.url}
              className="w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors.url && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                {state.errors.url}
              </p>
            )}
          </div>

          <button
            type="submit"
            data-testid="create-blog-button"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md"
          >
            Create
          </button>
        </form>
      </div>
    </main>
  )
}

export default NewBlogForm
