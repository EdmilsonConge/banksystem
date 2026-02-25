"use client"

import { api } from "../lib/api"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/app/context/AuthContext"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function Login() {
  const [loginValue, setLoginValue] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const { login } = useAuth()

  const handleLogin = async () => {
    try {
      setLoading(true)

      const response = await api.post("auth/login", {
        login: loginValue,
        password,
      })

      const token = response.data.token

      // usa o contexto
      login(token)

      router.push("/dashboard")
    } catch (error) {
      console.error("Erro no login", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-2 min-h-screen">
      <div className="flex items-center justify-center p-12 bg-background">

        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="pt-8 space-y-6">

            <div className="text-center">
              <h1 className="text-2xl font-bold">
                Bem Vindo de Volta ao AkiPay
              </h1>
            </div>

            <div className="space-y-4">

              <div className="space-y-2">
                <Label>Username</Label>
                <Input
                  placeholder="Digite seu username"
                  value={loginValue}
                  onChange={(e) => setLoginValue(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Palavra-Passe</Label>
                <Input
                  type="password"
                  placeholder="Digite sua palavra-passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

            </div>

            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-[#01f463] hover:bg-[#0e7a39] text-black font-semibold"
            >
              {loading ? "Entrando..." : "Entrar"}
            </Button>

          </CardContent>
        </Card>
      </div>

      <div
        className="bg-cover bg-left"
        style={{
          backgroundImage: "url('/black-lady-texting-her-phone-park.jpg')",
        }}
      />
    </div>
  )
}