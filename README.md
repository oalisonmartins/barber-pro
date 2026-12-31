# BarberPRO

Aplicação web para agendamento e gestão de barbearias. Pelo link da barbearia, o cliente consulta preços e duração dos serviços antes de escolher um horário. No painel, a equipe organiza os atendimentos por profissional e acompanha o faturamento.

<p align="center">
  <img
    src="docs/images/overview.webp"
    alt="Visão geral do painel administrativo"
    width="100%"
  />
</p>

<p align="center">
  <img
    src="docs/images/agenda.webp"
    alt="Agenda de atendimentos da barbearia"
    width="72%"
  />
  <img
    src="docs/images/agendamento.webp"
    alt="Agendamento online pelo cliente"
    width="24%"
  />
</p>

## Escopo do projeto

O front-end está em desenvolvimento. As telas ilustram os fluxos previstos para o produto.

- **Agendamento** — escolha de serviço, profissional e horário disponível.
- **Clientes** — histórico de visitas, preferências de corte e cartão de fidelidade.
- **Equipe** — escalas, bloqueio de horários e comissões por profissional.
- **Gestão** — fluxo de caixa, assinaturas e indicadores de ocupação, faturamento e faltas.

## Tecnologias

Next.js 16 (App Router), React 19 e TypeScript. A interface usa Tailwind CSS 4 e shadcn/ui, com gráficos em Recharts e ícones do Lucide.

## Desenvolvimento local

Com Node.js e pnpm instalados, execute na raiz do repositório.

```sh
pnpm install
pnpm dev
```

O servidor inicia por padrão em [localhost:3000](http://localhost:3000). Use `pnpm lint` para verificar o código com o Biome e `pnpm build` para gerar a versão de produção.
