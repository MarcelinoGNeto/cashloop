"use client";

import { Customer, TransactionResult } from "@/types";
import { useState } from "react";
import { useTransaction } from "@/hooks/useTransaction";
import { CASHBACK_LIMIT, CASHBACK_PERCENT, TOKEN } from "@/constants";
import { formatCurrency } from "@/helpers";
import { Button } from "@/components/button";

type Props = {
  customer: Customer;
  onSuccess: (data: TransactionResult) => void;
  onBack: () => void;
};

export function OperationStep({ customer, onSuccess, onBack }: Props) {
  const [amount, setAmount] = useState<number>(0);
  const limitBuy = 1000;

  const handleApplyValue = () => {
    if (amount === 0) return "";
    if (amount > limitBuy) {
      return formatCurrency(limitBuy);
    }
    return amount === 0 ? "" : formatCurrency(amount);
  };

  const handleAmountChange = (value: string) => {
    const raw = value.replace(/\D/g, "");
    const numeric = Number(raw) / 100;

    setAmount(Number.isNaN(numeric) ? 0 : numeric);
  };

  function calculateCashback(amount: number) {
    const eligibleAmount = Math.min(amount, CASHBACK_LIMIT);
    return eligibleAmount * CASHBACK_PERCENT;
  }

  const { mutate, isPending, error } = useTransaction(TOKEN);

  const handleTransaction = () => {
    if (!TOKEN) return;
    if (!amount || amount <= 0) return;

    mutate(
      {
        customerId: customer._id,
        amount,
      },
      {
        onSuccess: (data: TransactionResult) => {
          onSuccess(data);
        },
      },
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">{customer.name}</h1>

      <p className="text-lg">
        Saldo: <strong>{formatCurrency(customer.balance)}</strong>
      </p>

      {!TOKEN && (
        <p className="text-red-500 text-sm">Usuário não autenticado</p>
      )}

      <input
        type="text"
        className="border rounded-md p-3"
        placeholder="Valor da compra"
        value={handleApplyValue()}
        onChange={(e) => handleAmountChange(e.target.value)}
      />

      <button
        onClick={handleTransaction}
        disabled={isPending || amount <= 0 || !TOKEN}
        className="bg-primary text-white rounded-md p-3 disabled:opacity-50"
      >
        {isPending ? "Processando..." : "Finalizar"}
      </button>

      <Button onClick={onBack} variant="secondary">
        Voltar
      </Button>

      {amount > 0 && (
        <p className="text-sm text-gray-600">
          Cashback: <strong>{formatCurrency(calculateCashback(amount))}</strong>
        </p>
      )}

      {amount > CASHBACK_LIMIT && (
        <p className="text-xs text-yellow-600">
          Cashback aplicado apenas sobre {formatCurrency(CASHBACK_LIMIT)}
        </p>
      )}

      {error && <span className="text-red-500 text-sm">{error.message}</span>}
    </div>
  );
}
