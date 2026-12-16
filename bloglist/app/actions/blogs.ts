"use server"

import { redirect } from "next/navigation"
import { addBlog, likeBlog } from "@/app/services/blogs"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"
import { db } from "@/db"
import { readingList } from "@/db/schema"
import { and, eq } from "drizzle-orm"
import { getBlogById } from "@/app/services/blogs"
import { getCurrentUser } from "@/app/services/session"

export const createBlog = async (
  prevState: {
    errors: {
      title?: string
      author?: string
      url?: string
    }
    values?: {
      title: string
      author: string
      url: string
    }
  },
  formData: FormData,
) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }

  const title = formData.get("title") as string
  const author = formData.get("author") as string
  const url = formData.get("url") as string

  const errors: {
    title?: string
    author?: string
    url?: string
  } = {}

  if (!title || title.length < 5) {
    errors.title = "Title must be at least 5 characters long"
  }

  if (!author || author.length < 5) {
    errors.author = "Author must be at least 5 characters long"
  }

  if (!url || url.length < 5) {
    errors.url = "URL must be at least 5 characters long"
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: { title, author, url },
      success: false,
    }
  }

  const { newBlog, userId } = await addBlog(title, author, url)

  await db.insert(readingList).values({
    userId,
    blogId: newBlog.id,
  })

  revalidatePath("/blogs")

  return {
    errors: {},
    values: {
      title: "",
      author: "",
      url: "",
    },
    success: true,
  }
}

export const likeBlogAction = async (formData: FormData) => {
  const id = Number(formData.get("id"))

  await likeBlog(id)

  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}

export const addToReadingList = async (formData: FormData) => {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const blogId = Number(formData.get("id"))
  const blog = await getBlogById(blogId)

  if (!blog || blog.userId === user.id) {
    return
  }

  const existing = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, user.id),
      eq(readingList.blogId, blogId),
    ),
  })

  if (!existing) {
    await db.insert(readingList).values({
      userId: user.id,
      blogId,
    })
  }

  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/me")
}

export const markAsRead = async (formData: FormData) => {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const readingListId = Number(formData.get("id"))

  await db
    .update(readingList)
    .set({ read: true })
    .where(
      and(
        eq(readingList.id, readingListId),
        eq(readingList.userId, user.id),
      ),
    )

  revalidatePath("/me")
}
