"use client"

import { useActionState } from "react"
import { createBlog } from "@/app/actions/blogs"

const initialState: {
  errors: {
    title?: string
    author?: string
    url?: string
  }
  values: {
    title: string
    author: string
    url: string
  }
} = {
  errors: {},
  values: {
    title: "",
    author: "",
    url: "",
  },
}

const NewBlogForm = () => {
  const [state, formAction] = useActionState(createBlog, initialState)

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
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
