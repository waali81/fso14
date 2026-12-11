import { createBlog } from "@/app/actions/blogs"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export const instant = false

const NewBlog = async () => {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={createBlog}>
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
      </form>
    </div>
  )
}

export default NewBlog