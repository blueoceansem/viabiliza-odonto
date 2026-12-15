import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Bot,
  Brain,
  CalendarClock,
  ChartColumn,
  ChartLine,
  Check,
  ChevronDown,
  CreditCard,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Timer,
  TrendingDown,
  Upload,
  UserRound,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

import alSultan from "@/assets/al-sultan.png.asset.json";
import clientMartins from "@/assets/client_martins.png.asset.json";
import clientNeico from "@/assets/client_neico.webp.asset.json";
import clientSambatech from "@/assets/client_sambatech.webp.asset.json";
import clientShopfisio from "@/assets/client_shopfisio.webp.asset.json";
import clientUmv from "@/assets/client_umv.webp.asset.json";
import expandirFranquias from "@/assets/expandir-franquias.jpg.asset.json";
import florestaEmPe from "@/assets/floresta-em-pe.jpg.asset.json";
import grupoAvva from "@/assets/grupo-avva.jpg.asset.json";
import grupoElo from "@/assets/grupo-elo.jpg.asset.json";
import grupoTechbiz from "@/assets/grupo-techbiz.svg.asset.json";
import investMinas from "@/assets/invest-minas.png.asset.json";
import senhorSorriso from "@/assets/senhor-sorriso.png.asset.json";
import v4Company from "@/assets/v4-company.png.asset.json";
import vdm from "@/assets/vdm.jpg.asset.json";
import viabilizaLogo from "@/assets/viabiliza_logo_white.png.asset.json";
import vidaVeda from "@/assets/vida-veda.webp.asset.json";
import wama from "@/assets/wama.jpg.asset.json";
import { Reveal } from "@/components/viabiliza/reveal";
import {
  annualCharge,
  annualMonthlyEquivalent,
  calculateMonthlyResult,
  formatCurrency,
  PLANS,
  TRIAL_DAYS,
} from "@/lib/viabiliza";

const CTA_LABEL = `Começar meus ${TRIAL_DAYS} dias grátis`;
const CARD_MICROCOPY = "Cartão necessário. Nada será cobrado durante o teste.";

const stats = [
  { icon: Timer, value: "60%", label: "menos tempo de gestão" },
  { icon: TrendingDown, value: "3×", label: "mais crédito aprovado" },
  { icon: ChartColumn, value: "+10", label: "setores atendidos" },
  { icon: Wallet, value: "R$ 10 mi", label: "em recebíveis antecipados" },
];

const logos = [
  { name: "Neico", url: clientNeico.url },
  { name: "Shopfisio", url: clientShopfisio.url },
  { name: "Sambatech", url: clientSambatech.url },
  { name: "Martins", url: clientMartins.url },
  { name: "UMV", url: clientUmv.url },
  { name: "Invest Minas", url: investMinas.url },
  { name: "Grupo Elo", url: grupoElo.url },
  { name: "Senhor Sorriso Odontologia", url: senhorSorriso.url },
  { name: "Grupo Avva", url: grupoAvva.url },
  { name: "Grupo TechBiz", url: grupoTechbiz.url },
  { name: "V4 Company", url: v4Company.url },
  { name: "Expandir Franquias", url: expandirFranquias.url },
  { name: "Al Sultan", url: alSultan.url },
  { name: "Floresta em Pé", url: florestaEmPe.url },
  { name: "Wama Diagnóstica", url: wama.url },
  { name: "VDM Acabamentos & Tintas", url: vdm.url },
  { name: "Vida Veda", url: vidaVeda.url },
];

const pains: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: TrendingDown,
    title: "Você atende o mês inteiro, mas não sabe quanto ficou",
    description:
      "Depois de pagar laboratório, materiais, repasse dos dentistas e folha, sobra menos do que a agenda prometia. Sem os números organizados, fica difícil entender o que consumiu sua margem.",
  },
  {
    icon: CalendarClock,
    title: "O tratamento foi parcelado, mas a conta vence agora",
    description:
      "O paciente parcelou, mas o laboratório e o material são pagos hoje. Você só percebe o aperto quando precisa pagar uma obrigação e o saldo não cobre.",
  },
  {
    icon: FileSpreadsheet,
    title: "O último paciente sai, mas a planilha continua",
    description:
      "Você abre o extrato e separa o que veio de particular, de convênio, do cartão e do Pix, tudo na mão. O tempo que deveria ir para a gestão da clínica fica preso na conferência.",
  },
];

const steps: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: Upload,
    title: "Importe seus extratos.",
    description:
      "Reúna as movimentações financeiras da clínica: entradas de pacientes, convênios e maquininhas, e saídas com fornecedores.",
  },
  {
    icon: Brain,
    title: "Deixe a IA organizar os números.",
    description: "A Viabiliza transforma os dados em DRE, fluxo de caixa e indicadores.",
  },
  {
    icon: ChartLine,
    title: "Entenda os números antes de decidir.",
    description: "Conte com o Consultor-IA e, conforme o plano, um especialista financeiro.",
  },
];

const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}> = [
  {
    icon: ChartColumn,
    title: "DRE e margens",
    description:
      "Veja como os procedimentos, os custos com laboratório e materiais e as despesas fixas compõem o resultado da clínica.",
    color: "bg-teal",
  },
  {
    icon: ChartLine,
    title: "Fluxo de caixa projetado",
    description:
      "Visualize as entradas e saídas previstas para não ser pego de surpresa no mês em que laboratório, aluguel e folha vencem juntos.",
    color: "bg-orange",
  },
  {
    icon: Bot,
    title: "Consultor-IA",
    description:
      "Pergunte, por exemplo, por que o lucro da clínica caiu este mês, e receba explicações para apoiar suas decisões.",
    color: "bg-sky",
  },
  {
    icon: UserRound,
    title: "Consultor humano",
    description:
      "No plano Controle, tenha uma hora mensal com um especialista financeiro para discutir as dúvidas e prioridades da clínica.",
    color: "bg-royal",
  },
];

const faqs = [
  {
    question: "Preciso entender de finanças?",
    answer:
      "Não. A IA organiza os dados e ajuda você a entender os números da clínica. Sua formação pode ser em odontologia, não em finanças.",
  },
  {
    question: "Meus dados ficam seguros?",
    answer: "Cada clínica só enxerga os próprios dados, com login e permissão por usuário.",
  },
  {
    question: "Quanto tempo dura o teste?",
    answer: "Você pode testar a Viabiliza gratuitamente por 7 dias.",
  },
  {
    question: "Preciso cadastrar um cartão?",
    answer: "Sim. O cartão é necessário para começar, mas nada será cobrado durante o teste.",
  },
  {
    question: "E se eu cancelar?",
    answer:
      "Se cancelar durante o teste, nada é cobrado. Depois, você pode cancelar quando quiser.",
  },
  {
    question: "Quanto tempo leva para ver o DRE?",
    answer:
      "Assim que você importa os extratos da clínica, a IA organiza os números e monta seu DRE.",
  },
  {
    question: "Qual plano escolher?",
    answer:
      "Quer só ver os números da clínica? Básico. Quer tirar dúvidas com a IA? Plus. Quer conversar com um especialista todo mês? Controle.",
  },
  {
    question: "Todos os planos incluem consultoria humana?",
    answer: "Não. O plano Controle inclui uma hora mensal com um consultor financeiro.",
  },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <img src={viabilizaLogo.url} alt="Viabiliza" className="h-7 w-auto" />
        <nav
          className="hidden items-center gap-8 text-sm text-navy-foreground/85 md:flex"
          aria-label="Navegação principal"
        >
          <a href="#como-funciona" className="hover:text-lime">
            Como funciona
          </a>
          <a href="#recursos" className="hover:text-lime">
            Recursos
          </a>
          <a href="#planos" className="hover:text-lime">
            Planos
          </a>
          <a href="#duvidas" className="hover:text-lime">
            Dúvidas
          </a>
        </nav>
        <a href="#planos" className="btn-outline-light text-sm">
          Teste grátis
        </a>
      </div>
    </header>
  );
}

function Dashboard() {
  const rows = [
    { label: "Receita de procedimentos", value: "R$ 248.600", style: "" },
    { label: "(-) Impostos", value: "R$ 19.880", style: "negative" },
    { label: "(-) Materiais, laboratório e repasses", value: "R$ 112.340", style: "negative" },
    { label: "= Lucro bruto", value: "R$ 116.380", style: "subtotal" },
    { label: "(-) Despesas operacionais", value: "R$ 78.920", style: "negative" },
    { label: "= Resultado líquido", value: "R$ 37.460", style: "total" },
  ];

  return (
    <div className="relative mx-auto max-w-lg">
      <span className="absolute -left-6 top-10 size-5 rounded-full bg-lime animate-floaty" />
      <span className="absolute -right-3 bottom-16 size-3 rounded-full bg-lime animate-floaty [animation-delay:1s]" />
      <span className="absolute -bottom-6 left-24 size-8 rounded-full bg-sky/70 animate-floaty [animation-delay:2s]" />
      <div className="absolute -right-8 -top-10 hidden size-40 rounded-full bg-lime sm:block" />
      <div className="relative rounded-3xl bg-card p-6 text-card-foreground shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Painel Viabiliza</p>
            <p className="font-semibold">DRE · Outubro</p>
          </div>
          <span className="rounded-full bg-lime/20 px-3 py-1 text-xs font-semibold text-lime-dark">
            Margem 15,1%
          </span>
        </div>
        <div className="mb-5 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl bg-teal p-3 text-accent-foreground">
            <p>Entradas</p>
            <p className="font-bold">R$ 248,6 mil</p>
          </div>
          <div className="rounded-xl bg-orange p-3 text-accent-foreground">
            <p>Saídas</p>
            <p className="font-bold">R$ 211,1 mil</p>
          </div>
          <div className="rounded-xl bg-royal p-3 text-accent-foreground">
            <p>Saldo</p>
            <p className="font-bold">R$ 37,5 mil</p>
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li
              key={row.label}
              className={`flex justify-between gap-3 rounded-lg px-3 py-1.5 ${
                row.style === "total"
                  ? "bg-navy font-semibold text-navy-foreground"
                  : row.style === "subtotal"
                    ? "bg-mist font-medium"
                    : ""
              }`}
            >
              <span>{row.label}</span>
              <span className={`shrink-0 ${row.style === "negative" ? "text-destructive" : ""}`}>
                {row.value}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex h-20 items-end gap-2 border-t pt-3">
          {[42, 58, 50, 72, 64, 86].map((height, index) => (
            <div
              key={height}
              className="flex-1 rounded-t-md bg-sky animate-grow"
              style={{ height: `${height}%`, animationDelay: `${index * 120 + 400}ms` }}
            />
          ))}
        </div>
      </div>
      <div className="absolute -bottom-8 -left-6 flex items-center gap-3 rounded-2xl bg-card p-3 pr-5 text-card-foreground shadow-card animate-floaty [animation-delay:1.5s]">
        <span className="grid size-10 place-items-center rounded-full bg-lime text-navy">
          <Bot className="size-5" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">Consultor-IA</p>
          <p className="text-muted-foreground">Seus gastos com laboratório subiram 8%</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pb-24 pt-36 text-navy-foreground lg:pb-32 lg:pt-44">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-royal/40 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-soft px-4 py-1.5 text-xs font-medium text-lime">
              <Sparkles className="size-4 shrink-0 animate-wiggle" />
              DRE e fluxo de caixa com IA para clínicas odontológicas
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] md:text-5xl lg:text-[3.4rem]">
              Dono de clínica odontológica, sua agenda está cheia.{" "}
              <span className="text-lime">Mas quanto sobra de lucro?</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg font-light text-navy-foreground/85">
              A Viabiliza transforma os extratos da sua clínica em DRE e fluxo de caixa com IA e
              mostra quanto realmente sobra depois de laboratório, materiais, repasses e impostos.
            </p>
            <p className="mt-4 font-medium">
              Teste grátis por {TRIAL_DAYS} dias. Depois, planos a partir de R$ 99/mês.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8">
              <a href="#planos" className="btn-lime group">
                {CTA_LABEL}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-3 flex items-center gap-2 text-sm opacity-80">
                <CreditCard className="size-4 shrink-0" /> {CARD_MICROCOPY}
              </p>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-navy-foreground/10 bg-navy-soft/60 p-4"
                >
                  <Icon className="mb-2 size-5 text-lime animate-floaty" />
                  <div className="text-2xl font-bold text-lime">{value}</div>
                  <div className="text-xs leading-snug text-navy-foreground/75">{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <Dashboard />
        </Reveal>
      </div>
    </section>
  );
}

function LogoCloud() {
  return (
    <section className="bg-mist py-16">
      <Reveal>
        <h2 className="px-6 text-center text-2xl font-semibold md:text-3xl">
          Empresas que já organizam seus números com a Viabiliza
        </h2>
      </Reveal>
      <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee [animation-duration:82s] motion-reduce:w-full motion-reduce:animate-none">
          <div className="flex shrink-0 items-center gap-20 pr-20 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-8 motion-reduce:px-10">
            {logos.map((logo) => (
              <img
                key={logo.name}
                src={logo.url}
                alt={logo.name}
                className="h-12 w-auto object-contain grayscale transition hover:grayscale-0"
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-20 pr-20 motion-reduce:hidden"
          >
            {logos.map((logo) => (
              <img
                key={logo.name}
                src={logo.url}
                alt=""
                className="h-12 w-auto object-contain grayscale transition hover:grayscale-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CurrencyFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function CurrencyField({ label, value, onChange }: CurrencyFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5 flex items-center rounded-xl border border-input bg-background px-4 focus-within:ring-2 focus-within:ring-ring">
        <span className="text-muted-foreground">R$</span>
        <input
          inputMode="numeric"
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
          placeholder="0"
          className="w-full bg-transparent px-2 py-3 outline-none"
        />
      </div>
    </label>
  );
}

function Simulator() {
  const [revenue, setRevenue] = useState("100000");
  const [costs, setCosts] = useState("55000");
  const [expenses, setExpenses] = useState("30000");
  const [result, setResult] = useState<ReturnType<typeof calculateMonthlyResult> | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(
      calculateMonthlyResult(Number(revenue) || 0, Number(costs) || 0, Number(expenses) || 0),
    );
  }

  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <span className="grid size-14 place-items-center rounded-2xl bg-lime text-navy animate-pulse-ring">
            <Wallet className="size-7" />
          </span>
          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Quanto sobra do faturamento da sua clínica?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Informe o faturamento mensal, os custos e as despesas da clínica para visualizar uma
            estimativa do resultado.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <form onSubmit={handleSubmit} className="rounded-3xl border bg-card p-8 shadow-card">
            <div className="space-y-4">
              <CurrencyField
                label="Faturamento mensal da clínica"
                value={revenue}
                onChange={setRevenue}
              />
              <CurrencyField
                label="Custos mensais (materiais, laboratório e repasses)"
                value={costs}
                onChange={setCosts}
              />
              <CurrencyField
                label="Despesas mensais (aluguel, folha e equipamentos)"
                value={expenses}
                onChange={setExpenses}
              />
            </div>
            <button type="submit" className="btn-lime mt-6 w-full">
              Calcular quanto sobra
            </button>
            {result && (
              <div
                aria-live="polite"
                className={`mt-6 rounded-2xl p-5 animate-in fade-in zoom-in-95 ${result.remaining >= 0 ? "bg-navy text-navy-foreground" : "bg-destructive text-destructive-foreground"}`}
              >
                <p className="text-sm opacity-80">Sobra estimada por mês</p>
                <p className="text-3xl font-bold">{formatCurrency(result.remaining)}</p>
                <p className="mt-1 text-sm">
                  Margem de {result.margin.toFixed(1).replace(".", ",")}% do faturamento
                </p>
              </div>
            )}
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Estimativa baseada nos valores informados.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Pains() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-royal/40 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-center text-4xl font-bold md:text-5xl">
            Cadeira ocupada não é <span className="text-lime">lucro.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pains.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 120}>
              <div className="group h-full rounded-3xl border border-navy-foreground/10 bg-navy-soft/70 p-8 transition hover:-translate-y-1 hover:border-lime/60">
                <span className="grid size-14 place-items-center rounded-full bg-lime text-navy transition group-hover:scale-110">
                  <Icon
                    className="size-7 animate-wiggle"
                    style={{ animationDelay: `${index * 400}ms` }}
                  />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 font-light text-navy-foreground/80">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold md:text-4xl">
            Do extrato da clínica à visão do seu resultado em 3 passos.
          </h2>
        </Reveal>
        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-lime md:block" />
          {steps.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 150} className="relative text-center">
              <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-card shadow-card">
                <Icon
                  className="size-8 text-royal animate-floaty"
                  style={{ animationDelay: `${index * 500}ms` }}
                />
                <span className="absolute -right-1 -top-1 grid size-8 place-items-center rounded-full bg-lime text-sm font-bold text-navy">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="recursos" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold md:text-4xl">
            Entenda o que reduz o lucro da sua clínica e o que aperta seu caixa.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description, color }, index) => (
            <Reveal key={title} delay={index * 100}>
              <div className="group flex h-full gap-5 rounded-3xl border bg-card p-8 transition hover:-translate-y-1 hover:shadow-card">
                <span
                  className={`grid size-14 shrink-0 place-items-center rounded-2xl ${color} text-accent-foreground transition group-hover:rotate-6 group-hover:scale-110`}
                >
                  <Icon className="size-7" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const items = [
    {
      icon: Zap,
      title: "Tecnologia",
      description: "A IA organiza os extratos da clínica em DRE e fluxo de caixa.",
    },
    {
      icon: UserRound,
      title: "Gente",
      description: "Especialistas financeiros para orientar as decisões da clínica.",
    },
    {
      icon: ShieldCheck,
      title: "Seus dados, só seus",
      description: "Cada clínica só enxerga os próprios dados, com login e permissão por usuário.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-lime/20" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold md:text-4xl">
            Tecnologia para organizar. <span className="text-lime">Gente para orientar.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {items.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 120} className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-lime text-navy animate-pulse-ring">
                <Icon className="size-8" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 font-light text-navy-foreground/80">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="planos" className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold md:text-4xl">
            Descubra quanto sobra na sua clínica. Teste a Viabiliza por {TRIAL_DAYS} dias grátis.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div
            className="mx-auto mt-8 flex w-fit rounded-full bg-card p-1 shadow-card"
            aria-label="Período de cobrança"
          >
            {[
              { label: "Mensal", value: false },
              { label: "Anual · 2 meses grátis", value: true },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={annual === option.value}
                onClick={() => setAnnual(option.value)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${annual === option.value ? "bg-navy text-navy-foreground" : "text-muted-foreground"}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map((plan, index) => {
            const displayedPrice = annual
              ? annualMonthlyEquivalent(plan.monthlyPrice)
              : plan.monthlyPrice;
            return (
              <Reveal key={plan.name} delay={index * 120}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-1 ${plan.featured ? "bg-navy text-navy-foreground shadow-card md:scale-105" : "border bg-card"}`}
                >
                  {plan.featured && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-lime px-4 py-1 text-xs font-bold text-navy">
                      Mais escolhido
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="mt-4">
                    <span className="text-4xl font-bold">{formatCurrency(displayedPrice)}</span>
                    <span className="opacity-70">/mês</span>
                  </p>
                  <p className="mt-1 h-5 text-xs opacity-70">
                    {annual
                      ? `cobrado anualmente: ${formatCurrency(annualCharge(plan.monthlyPrice))}`
                      : ""}
                  </p>
                  <p className="mt-4 opacity-85">{plan.description}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <Check className="size-5 shrink-0 text-lime" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a href="#planos" className="btn-lime mt-8 w-full text-sm">
                    {CTA_LABEL}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <CreditCard className="size-4 shrink-0" />
          {CARD_MICROCOPY}
        </p>
      </div>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="duvidas" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold md:text-4xl">Dúvidas rápidas</h2>
        </Reveal>
        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <Reveal key={faq.question} delay={index * 50}>
                <div
                  className={`rounded-2xl border transition ${open ? "border-lime bg-mist" : "bg-card"}`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`size-5 shrink-0 text-lime-dark transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <p
                      id={answerId}
                      className="px-5 pb-5 text-muted-foreground animate-in fade-in slide-in-from-top-1"
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold md:text-4xl">
            Sua clínica fatura. <span className="text-lime">Descubra quanto sobra.</span>
          </h2>
          <div className="mt-8 flex flex-col items-center">
            <a href="#planos" className="btn-lime group">
              {CTA_LABEL}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-3 flex items-center gap-2 text-sm opacity-80">
              <CreditCard className="size-4 shrink-0" /> {CARD_MICROCOPY}
            </p>
          </div>
        </Reveal>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-navy-foreground/70 md:flex-row">
          <img src={viabilizaLogo.url} alt="Viabiliza" className="h-6 w-auto" />
          <p>© 2026 Viabiliza. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export function ViabilizaLandingPage() {
  return (
    <main className="overflow-x-clip font-sans">
      <Header />
      <Hero />
      <LogoCloud />
      <Simulator />
      <Pains />
      <HowItWorks />
      <Features />
      <Technology />
      <Pricing />
      <Faq />
      <Footer />
    </main>
  );
}
