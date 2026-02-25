import React from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"


export default function SignUp() {
  return (

    <div className="grid grid-cols-2 min-h-screen">

      <div className="flex items-center justify-center p-12 bg-background">

        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="pt-8 space-y-6">

            <div className="text-center">
              <h1 className="text-2xl font-bold">
                Crie a sua conta AkiPay
              </h1>
            </div>

            <div className="space-y-4">

              <div className="space-y-2">
                <Label>Username</Label>
                <Input placeholder="Digite seu username" />
              </div>

              <div className="space-y-2">
                <Label>Palavra-Passe</Label>
                <Input type="password" placeholder="Digite sua palavra-passe" />
              </div>

            </div>

            <Button className="w-full bg-[#01f463] hover:bg-[#0e7a39] text-black font-semibold">
              Criar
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
