import { Lock, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import GoogleSvg from "@/components/google-svg";
import { Input } from "@/components/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function Login() {
  return (
    <main className="flex size-full flex-col">
      <header className="sticky top-0 flex w-full items-center border-secondary border-b bg-background/80 p-4 backdrop-blur-xs will-change-[backgrop-filter]">
        <Image
          alt="Barber Pro"
          height={32}
          preload
          quality={100}
          src="/logo.png"
          width={131}
        />
      </header>

      <section className="flex flex-1 flex-col items-center justify-center p-4">
        <article className="mx-auto h-fit w-full space-y-5 md:w-95">
          <header className="flex flex-col gap-5">
            <div className="space-y-1.5">
              <h1 className="font-semibold text-[28px] text-foreground">
                Bem vindo de volta
              </h1>
              <p className="text-muted-foreground text-sm">
                Entre para ver a agenda de hoje.
              </p>
            </div>

            <Button
              className="h-10 space-x-2 text-sm"
              type="button"
              variant="outline"
            >
              <GoogleSvg />
              Entrar com Google
            </Button>
          </header>

          <div className="flex w-full items-center justify-between">
            <div className="h-px flex-1 bg-secondary" />
            <p className="px-3 text-center text-muted-foreground text-xs">
              ou com e-mail
            </p>
            <div className="h-px flex-1 bg-secondary" />
          </div>

          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="email">
                E-mail
              </label>
            </div>

            <Input
              icon={<Mail />}
              id="email"
              name="email"
              placeholder="voce@barbearia.com"
              type="email"
            />
          </div>

          <div className="space-y-1">
            <div className="flex w-full items-center justify-between">
              <label className="font-medium text-sm" htmlFor="password">
                Senha
              </label>

              <Button variant="link">
                <Link
                  className="font-medium text-primary text-sm"
                  href="/forgot-password"
                >
                  Esqueci a senha
                </Link>
              </Button>
            </div>

            <Input
              icon={<Lock />}
              id="password"
              name="password"
              placeholder="Digite sua senha"
              type="password"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              className="size-4.5 checked:bg-primary"
              id="keep-connected"
              name="keep-connected"
            />

            <label
              className="font-medium text-muted-foreground text-sm"
              htmlFor="keep-connected"
            >
              Mantenha-me conectado
            </label>
          </div>

          <Button className="h-12 w-full font-medium text-base">Entrar</Button>

          <p className="text-center text-muted-foreground text-sm">
            Ainda não tem uma conta?{" "}
            <Button className="p-0" variant="link">
              <Link className="text-primary" href="/signup">
                Cadastre sua barbearia
              </Link>
            </Button>
          </p>
        </article>
      </section>
    </main>
  );
}
