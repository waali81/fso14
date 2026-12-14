"use client"

import { useActionState } from "react"
import { registerUser } from "@/app/actions/users"

const initialState = {
  error: "",
  values: {
    username: "",
    name: "",
  },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              autoComplete="username"
              required
              defaultValue={state.values.username}
            />
          </label>
        </div>

        <div>
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              defaultValue={state.values.name}
            />
          </label>
        </div>

        <div>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
            />
          </label>
        </div>

        <div>
          <label>
            Confirm password
            <input
              type="password"
              name="passwordConfirm"
              autoComplete="new-password"
              required
            />
          </label>
        </div>

        <button type="submit">Register</button>

        {state.error && (
          <p style={{ color: "red" }}>{state.error}</p>
        )}
      </form>
    </div>
  )
}
