import { Button } from "@/components/button";
import { TOKEN } from "@/constants";
import { formatPhone } from "@/helpers";
import { useSearchCustomer } from "@/hooks/useCustomer";
import { Customer } from "@/types";

interface Props {
  phone: string;
  setPhone: (phone: string) => void;
  onFound: (customer: Customer) => void;
  onNotFound: () => void;
}

export function SearchStep({ phone, setPhone, onFound, onNotFound }: Props) {
  const { mutate, isPending, error } = useSearchCustomer(TOKEN);

  const handleSearch = () => {
    if (phone.length !== 11) {
      alert("Telefone deve conter 11 dígitos");
      return;
    }

    mutate(phone, {
      onSuccess: (customer) => {
        if (customer) onFound(customer);
        else onNotFound();
      },
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Buscar cliente</h2>
      <input
        value={formatPhone(phone)}
        onChange={(e) => {
          const raw = e.target.value.replace(/\D/g, "");
          setPhone(raw);
        }}
        placeholder="Telefone"
        className="border p-3"
        maxLength={15}
      />
      <Button
        onClick={handleSearch}
        disabled={isPending || phone.length !== 11}
        variant="primary"
      >
        {isPending ? "Buscando..." : "Buscar"}
      </Button>

      {error && <p className="text-destructive">{error.message}</p>}
    </div>
  );
}
