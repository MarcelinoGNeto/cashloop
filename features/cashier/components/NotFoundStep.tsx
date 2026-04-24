import { Button } from "@/components/button";
import { formatPhone } from "@/helpers";

type Props = {
  phone: string;
  onCreate: () => void;
  onBack: () => void;
};

export function NotFoundStep({ phone, onCreate, onBack }: Props) {
  return (
    <>
      <h1 className="text-xl font-bold">Cliente não encontrado</h1>
      <input
        value={formatPhone(phone)}
        placeholder="Telefone"
        className="border p-3 rounded"
        disabled
        maxLength={15}
      />

      <Button onClick={onCreate} variant="primary">
        Criar cliente
      </Button>
      <Button onClick={onBack} variant="secondary">
        Voltar
      </Button>

    </>
  );
}