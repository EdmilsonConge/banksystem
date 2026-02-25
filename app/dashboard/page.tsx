"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DollarSign, CreditCard, Wallet } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <Avatar>
          <AvatarFallback>EC</AvatarFallback>
        </Avatar>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-xl rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Saldo</CardTitle>
            <Wallet className="text-[#01f463]" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">45,000 MZN</p>
          </CardContent>
        </Card>

        <Card className="shadow-xl rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recebido</CardTitle>
            <DollarSign className="text-[#01f463]" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">12,500 MZN</p>
          </CardContent>
        </Card>

        <Card className="shadow-xl rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pagamentos</CardTitle>
            <CreditCard className="text-[#01f463]" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8 Transações</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10 flex gap-4">
        <Button className="bg-[#01f463] hover:bg-[#0e7a39] text-black font-semibold">
          Enviar Dinheiro
        </Button>

        <Button variant="outline">Histórico</Button>
      </div>
    </div>
  );
}
