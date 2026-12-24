import { cn } from "cn";
import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";

interface ServiceItemProps {
  service: {
    id: number;
    name: string;
    price: number;
    duration: number;
  };
}

export function ServiceItem({ service }: ServiceItemProps) {
  const [isServiceSelected, setIsServiceSelected] = useState(false);

  const toggleServiceSelection = () => {
    setIsServiceSelected((current) => !current);
  };

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Checkbox
              checked={isServiceSelected}
              className="size-5"
              id="haircut"
              onCheckedChange={toggleServiceSelection}
            />
            <label
              className={cn("font-semibold text-muted-foreground text-sm", isServiceSelected && "text-foreground")}
              htmlFor="haircut"
            >
              {service.name}
            </label>
          </div>

          {!isServiceSelected && (
            <span className="text-muted-foreground text-sm">
              R${service.price} - {service.duration} min
            </span>
          )}
        </div>

        {isServiceSelected && (
          <div className="flex items-center gap-3">
            <div className="flex flex-1 flex-col gap-1">
              <label className="font-medium text-foreground text-sm" htmlFor="price">
                Preço
              </label>

              <div className="relative">
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground text-sm">R$</span>
                <Input
                  className="pr-9"
                  id="price"
                  name="price"
                  placeholder="Ex.: R$40,00"
                  type="number"
                  value={service.price}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1">
              <label className="font-medium text-foreground text-sm" htmlFor="duration">
                Duração
              </label>
              <div className="relative">
                <Input
                  className="pr-10"
                  id="duration"
                  name="duration"
                  placeholder="Ex.: 30min"
                  type="number"
                  value={service.duration}
                />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground text-sm">min</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
