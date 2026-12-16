"use client"

import { useNotification } from "./NotificationContext"

const Notification = () => {
  const { message, type } = useNotification()

  if (!message) {
    return null
  }

  const styles =
    type === "success"
      ? "bg-green-100 text-green-800 border-green-400"
      : "bg-red-100 text-red-800 border-red-400"

  return (
    <div
      data-testid="notification"
      className={`border px-4 py-2 rounded ${styles}`}>
      {message}
    </div>
  )
}

export default Notification