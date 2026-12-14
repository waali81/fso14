import { auth } from "@/auth"
import { redirect } from "next/navigation"
import NewBlogForm from "./NewBlogForm"

export const instant = false

const NewBlog = async () => {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return <NewBlogForm />
}

export default NewBlog