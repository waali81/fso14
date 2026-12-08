import { db } from "../../db"
import { blogs } from "../../db/schema"
import { eq, sql } from "drizzle-orm"

export const getBlogs = async () => {
  return await db.select().from(blogs)
}

export const addBlog = async (title: string, author: string, url: string) => {
  await db.insert(blogs).values({
    title,
    author,
    url,
    likes: 0,
  })
}

export const getBlogById = async (id: number) => {
  const [blog] = await db.select().from(blogs).where(eq(blogs.id, id))
  return blog
}

export const likeBlog = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
}