import { ChevronRight, Lock, Mail, SquarePen, UserPen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function Signup() {
  return (
    <main className="flex size-full flex-col">
      <header className="sticky top-0 flex w-full transform-gpu items-center border-secondary border-b bg-background/80 p-4 backdrop-blur-xs will-change-[backgrop-filter]">
        <Image
          alt="Logo da empresa Barber Pro"
          height={32}
          preload
          quality={100}
          src="/logo.png"
          width={131}
        />
      </header>

      <section className="flex flex-1 items-center justify-center p-4">
        <article className="h-fit w-full space-y-5 md:w-95">
          <header className="flex flex-col gap-5">
            <div className="space-y-1.5">
              <h1 className="font-semibold text-[28px] text-foreground">
                Crie sua conta
              </h1>
              <p className="text-muted-foreground text-sm">
                Depois vamos configurar serviços e horários juntos.
              </p>
            </div>

            <div className="flex w-full items-center gap-1.5 *:flex-1">
              <div className="h-1 rounded-full bg-primary" />
              <div className="h-1 rounded-full bg-muted" />
            </div>
          </header>

          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="barbershop-name">
                Nome da barbearia
              </label>
            </div>

            <div className="space-y-2">
              <Input
                icon={<SquarePen />}
                id="barbershop-name"
                name="barbershop-name"
                placeholder="Ex:. Barbearia Navalha"
                type="text"
              />

              <p className="select-none text-muted-foreground text-xs">
                Usado no seu link:{" "}
                <span className="font-medium text-primary">
                  barberpro.app/navalha
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="fullname">
                Seu nome
              </label>
            </div>

            <Input
              icon={<UserPen />}
              id="fullname"
              name="fullname"
              placeholder="Nome e sobrenome"
              type="text"
            />
          </div>

          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="barbershop-email">
                E-mail
              </label>
            </div>

            <Input
              icon={<Mail />}
              id="barbershop-email"
              name="barbershop-email"
              placeholder="voce@barbearia.com"
              type="email"
            />
          </div>

          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="password">
                Senha
              </label>
            </div>

            <div className="space-y-2.5">
              <Input
                icon={<Lock />}
                id="password"
                name="password"
                placeholder="Mínimo de 8 caracteres"
                type="password"
              />

              <div className="space-y-2">
                <div className="flex w-full items-center gap-1 *:flex-1">
                  <div className="h-1 w-full rounded-full bg-primary" />
                  <div className="h-1 w-full rounded-full bg-primary" />
                  <div className="h-1 w-full rounded-full bg-secondary" />
                  <div className="h-1 w-full rounded-full bg-secondary" />
                </div>

                <p className="text-muted-foreground text-xs">
                  Força média: adicione um número ou símbolo
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              className="size-4.5 checked:bg-primary"
              id="terms"
              name="terms"
            />

            <label
              className="font-medium text-muted-foreground text-xs"
              htmlFor="terms"
            >
              Li e aceito os Termos de uso e a Política de privacidade
            </label>
          </div>

          <Button className="h-12 w-full gap-2 font-medium text-base">
            Continuar
            <ChevronRight className="size-4" />
          </Button>

          <p className="text-center text-muted-foreground text-sm">
            Já tem uma conta?{" "}
            <Button className="p-0" variant="link">
              <Link className="text-primary" href="/login">
                Entrar
              </Link>
            </Button>
          </p>
        </article>
      </section>
    </main>
  );
}
