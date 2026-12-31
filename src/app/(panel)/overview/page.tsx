import { MessageCircleIcon, StarIcon } from "lucide-react";
import Link from "next/link";
import { AppChart } from "@/components/app-chart";
import { TopSellingServicesChart } from "@/components/top-selling-services-chart";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Dashboard() {
  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <p className="text-muted-foreground text-sm">Bom dia, Rafael</p>
        <h2 className="font-semibold text-2xl text-accent-foreground">Visão geral</h2>
      </header>

      <section className="space-y-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card className="gap-2">
            <CardHeader>
              <CardDescription className="text-xs md:text-sm">Faturamento</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <CardTitle className="font-bold text-xl md:text-3xl">R$10.440,00</CardTitle>

              <div className="flex items-center gap-1">
                <div className="flex items-baseline gap-1">
                  <div className="size-2 bg-success [clip-path:polygon(50%_0%,0%_100%,100%_100%)] md:size-2.5" />
                  <span className="font-medium text-[10px] text-success md:text-sm">12,4%</span>
                </div>

                <CardDescription className="text-[10px] md:text-sm">vs. período anterior</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-2">
            <CardHeader>
              <CardDescription className="text-xs md:text-sm">Atendimentos</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <CardTitle className="font-bold text-xl md:text-3xl">171</CardTitle>

              <div className="flex items-center gap-1">
                <div className="flex items-baseline gap-1">
                  <div className="size-2 bg-success [clip-path:polygon(50%_0%,0%_100%,100%_100%)] md:size-2.5" />
                  <span className="font-medium text-[10px] text-success md:text-sm">8,1%</span>
                </div>

                <CardDescription className="text-[10px] md:text-sm">vs. período anterior</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-2">
            <CardHeader>
              <CardDescription className="text-xs md:text-sm">Ticket médio</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <CardTitle className="font-bold text-xl md:text-3xl">R$61,05</CardTitle>

              <div className="flex items-center gap-1">
                <div className="flex items-baseline gap-1">
                  <div className="size-2 bg-success [clip-path:polygon(50%_0%,0%_100%,100%_100%)] md:size-2.5" />
                  <span className="font-medium text-[10px] text-success md:text-sm">3,9%</span>
                </div>

                <CardDescription className="text-[10px] md:text-sm">vs. período anterior</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-2">
            <CardHeader>
              <CardDescription className="text-xs md:text-sm">Taxa de faltas</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <CardTitle className="font-bold text-xl md:text-3xl">4,2%</CardTitle>

              <div className="flex items-center gap-1">
                <div className="flex items-baseline gap-1">
                  <div className="size-2 bg-destructive [clip-path:polygon(0%_0%,100%_0%,50%_100%)] md:size-2.5" />
                  <span className="font-medium text-[10px] text-destructive md:text-sm">1,8 p.p.</span>
                </div>

                <CardDescription className="text-[10px] md:text-sm">c/ lembretes ativos</CardDescription>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <Card className="gap-2 lg:col-span-2">
            <CardHeader className="flex items-center justify-between">
              <div>
                <CardTitle>Faturamento por dia</CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  Passe o mouse nas barras para ver o valor
                </CardDescription>
              </div>

              <div>
                <CardTitle className="font-bold lg:text-lg">R$10.440,00</CardTitle>
                <CardDescription className="justify-self-end text-xs md:text-sm">Total do período</CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <AppChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Próximos</CardTitle>
              <Button nativeButton={false} render={<Link href="/appointments" />} size="lg" variant="link">
                Ver agenda
              </Button>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <b className="font-mono text-sm">10:30</b>

                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="font-semibold text-sm">CA</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <b className="text-accent-foreground">Carlos Alves</b>
                        <span className="text-muted-foreground text-xs">Barba · Rafael</span>
                      </div>
                    </div>
                  </div>

                  <Badge>Confirmado</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <b className="font-mono text-sm">11:15</b>

                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="font-semibold text-sm">PL</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <b className="text-accent-foreground">Pedro Lima</b>
                        <span className="text-muted-foreground text-xs">Pigmentação · Diego</span>
                      </div>
                    </div>
                  </div>

                  <Badge>Confirmado</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <b className="font-mono text-sm">13:00</b>

                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="font-semibold text-sm">AC</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <b className="text-accent-foreground">André Costa</b>
                        <span className="text-muted-foreground text-xs">Corte Social · Rafael</span>
                      </div>
                    </div>
                  </div>

                  <Badge variant="outline">Pendente</Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-muted-foreground text-sm">Ocupação hoje</p>
                  <span className="font-mono text-sm">72%</span>
                </div>
                <Progress className="**:data-[slot=progress-track]:h-2" value={72} />
              </div>

              <div className="flex items-center gap-2 rounded-[10px] border border-ring/25 bg-primary/5 p-3">
                <MessageCircleIcon className="size-4.5 text-primary" />
                <span className="text-xs md:text-sm">
                  3 horários livres à tarde.{" "}
                  <Button className="m-0 h-fit p-0 text-xs md:text-sm" variant="link">
                    Avisar clientes inativos
                  </Button>
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm md:text-lg">Serviços mais vendidos</CardTitle>
              <CardDescription className="text-xs md:text-sm">Quantidade no período</CardDescription>
            </CardHeader>

            <CardContent>
              <TopSellingServicesChart />
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-sm md:text-lg">Desempenho da equipe</CardTitle>
              <CardDescription className="text-xs md:text-sm">Período selecionado</CardDescription>
            </CardHeader>

            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Profissional</TableHead>
                    <TableHead>Atendimentos</TableHead>
                    <TableHead>Faturado</TableHead>
                    <TableHead>Avaliação</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="font-semibold text-xs">RM</AvatarFallback>
                      </Avatar>{" "}
                      <p>Rafael</p>
                    </TableCell>
                    <TableCell>98</TableCell>
                    <TableCell>R$ 5.840,00</TableCell>
                    <TableCell className="flex items-center gap-1">
                      4.9 <StarIcon className="size-3 fill-accent-foreground" />
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="font-semibold text-xs">DC</AvatarFallback>
                      </Avatar>{" "}
                      <p>Diego</p>
                    </TableCell>
                    <TableCell>84</TableCell>
                    <TableCell>R$ 5.120,00</TableCell>
                    <TableCell className="flex items-center gap-1">
                      4.8 <StarIcon className="size-3 fill-accent-foreground" />
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="font-semibold text-xs">TS</AvatarFallback>
                      </Avatar>{" "}
                      <p>Thiago</p>
                    </TableCell>
                    <TableCell>54</TableCell>
                    <TableCell>R$ 2.970,00</TableCell>
                    <TableCell className="flex items-center gap-1">
                      4.7 <StarIcon className="size-3 fill-accent-foreground" />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
