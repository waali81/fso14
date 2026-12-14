"use client"

import { useActionState } from "react"
import { createBlog } from "@/app/actions/blogs"

const NewBlogForm = () => {
  const [state, formAction] = useActionState(createBlog, { error: "" })

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
          Title:
          <input type="text" name="title" />
        </div>
        <div>
          Author:
          <input type="text" name="author" />
        </div>
        <div>
          URL:
          <input type="text" name="url" />
        </div>
        <button type="submit">Create</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      </form>
    </div>
  )
}

export default NewBlogForm