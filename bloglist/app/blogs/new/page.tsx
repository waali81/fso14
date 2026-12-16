import { auth } from "@/auth"
import { redirect } from "next/navigation"
import NewBlogForm from "./NewBlogForm"
import { connection } from "next/server"

export const instant = false

const NewBlog = async () => {
  await connection()
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return <NewBlogForm />
}

export default NewBlog