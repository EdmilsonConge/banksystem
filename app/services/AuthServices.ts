import { api } from "@/app/lib/api"

export const loginRequest = async (login: string, password: string) => {
  const response = await api.post("/auth/login", {
    login,
    password,
  })

  return response.data
}