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
    <div>
      <h2>Create a new blog</h2>
      {/* <form action={formAction}> */}
      <form
        action={(formData) => {
          handledSuccess.current = false
          formAction(formData)
        }}
        ref={formRef}
      >
        <div>
          Title:
          <input
            type="text"
            name="title"
            defaultValue={state.values?.title}
          />
          {state.errors.title && (
            <p style={{ color: "red" }}>{state.errors.title}</p>
          )}
        </div>

        <div>
          Author:
          <input
            type="text"
            name="author"
            defaultValue={state.values?.author}
          />
          {state.errors.author && (
            <p style={{ color: "red" }}>{state.errors.author}</p>
          )}
        </div>

        <div>
          URL:
          <input
            type="text"
            name="url"
            defaultValue={state.values?.url}
          />
          {state.errors.url && (
            <p style={{ color: "red" }}>{state.errors.url}</p>
          )}
        </div>

        <button type="submit">Create</button>
      </form>
    </div>
  )
}

export default NewBlogForm
