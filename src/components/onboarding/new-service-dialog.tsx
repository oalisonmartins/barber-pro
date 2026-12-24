import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";

export function NewServiceDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="gap-2" size="lg" variant="ghost">
            <Plus className="size-4" />
            Adicionar outro
          </Button>
        }
      />

      <DialogContent className="min-w-xl">
        <DialogHeader>
          <DialogTitle className="font-semibold text-xl">Novo serviço</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Nome do serviço</label>
            <Input id="name" name="name" placeholder="Ex.: Sombrancelha" />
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

        <DialogFooter>
          <DialogClose
            render={
              <Button size="lg" variant="outline">
                Cancelar
              </Button>
            }
          />
          <DialogClose render={<Button size="lg">Adicionar serviço</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
