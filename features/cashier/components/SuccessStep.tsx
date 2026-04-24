import { Button } from "@/components/button";
import { formatCurrency } from "@/helpers";
import { Customer, TransactionResult } from "@/types";

type Props = {
  result: TransactionResult;
  customer: Customer;
  onReset: () => void;
};

export function SuccessStep({ result, customer, onReset }: Props) {
  return (
    <>
      <h1 className="text-green-600 text-xl font-bold">
        Cashback gerado!
      </h1>

      <p>{customer.name}</p>

      <p>
        Cashback Recebido: {formatCurrency(result.transaction.cashbackGenerated)}
      </p>

      <p>
        Saldo: {formatCurrency(result.customerBalance)}
      </p>

      <Button onClick={onReset} variant="primary">
        Nova operação
      </Button>
    </>
  );
}