import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"

export const GET = async (req: NextRequest) => {
  const authHeader = req.headers.get("Authorization")

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    )
  }

  const token = authHeader.substring(7)

  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
    with: {
        blogs: true,
    },
  })

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    )
  }

  return NextResponse.json({
    id: user.id,
    name: user.name,
    username: user.username,
    createdBlogs: user.blogs,
  })
}