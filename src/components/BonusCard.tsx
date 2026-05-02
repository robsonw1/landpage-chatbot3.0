import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BonusCardProps {
  number: string;
  title: string;
  description: string;
  originalPrice: string;
}

export const BonusCard = ({ number, title, description, originalPrice }: BonusCardProps) => {
  return (
    <Card className="p-6 border-2 border-primary bg-gradient-to-br from-primary/5 to-primary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16" />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <Badge className="bg-primary text-primary-foreground text-lg px-4 py-1">
            {number}
          </Badge>
          <div className="text-right">
            <p className="text-sm text-muted-foreground line-through">{originalPrice}</p>
            <p className="text-xl font-bold text-success">GRÁTIS HOJE</p>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </Card>
  );
};
