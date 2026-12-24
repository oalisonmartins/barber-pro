import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { Input } from "../ui/input";

export function NewServiceDrawer() {
  return (
    <Drawer showSwipeHandle swipeDirection="down">
      <DrawerTrigger
        render={
          <Button className="gap-2" size="lg" variant="ghost">
            <Plus className="size-4" />
            Adicionar outro
          </Button>
        }
      />

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="font-semibold text-xl">Novo serviço</DrawerTitle>
        </DrawerHeader>

        <div className="space-y-4 p-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="service-name">Nome do serviço</label>
            <Input id="service-name" name="service-name" placeholder="Ex.: Sombrancelha" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-1 flex-col gap-1">
              <label className="font-medium text-foreground text-sm" htmlFor="price">
                Preço
              </label>

              <div className="relative">
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground text-sm">R$</span>
                <Input className="pr-9" id="price" name="price" placeholder="Ex.: 40,00" type="number" />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1">
              <label className="font-medium text-foreground text-sm" htmlFor="duration">
                Duração
              </label>

              <div className="relative">
                <Input className="pr-10" id="duration" name="duration" placeholder="Ex.: 30" type="number" />
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground text-sm">min</span>
              </div>
            </div>
          </div>
        </div>

        <DrawerFooter>
          <DrawerClose render={<Button size="lg">Adicionar serviço</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
