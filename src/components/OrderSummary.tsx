import Card from "@/components/Card";
import Button from "@/components/Button";
import { currency } from "@/lib/utils";

type Props = {
  subtotal: number;
  total: number;
  ctaLabel: string;
  onClick?: () => void;
};

export default function OrderSummary({ subtotal, total, ctaLabel, onClick }: Props) {
  return (
    <Card className="sticky top-24 space-y-4">
      <h3 className="text-lg font-bold">Order summary</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-600">Subtotal</span>
          <span>{currency(subtotal)}</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{currency(total)}</span>
        </div>
      </div>
      <Button className="w-full" onClick={onClick}>{ctaLabel}</Button>
    </Card>
  );
}
