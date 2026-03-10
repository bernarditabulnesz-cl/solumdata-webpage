import type { Metadata } from "next"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/fade-in"
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CloudRain,
  Database,
  Leaf,
  Lightbulb,
  Mail,
  Sprout,
  TrendingDown,
} from "lucide-react"

export const metadata: Metadata = {
  title: "SolumData — Inteligencia de datos para decisiones agrícolas sostenibles",
  description:
    "Transformamos datos complejos en decisiones claras para el agricultor moderno. Más de 100 variables agroclimáticas con inteligencia artificial para optimizar la producción agrícola en América Latina.",
  keywords: [
    "agricultura inteligente",
    "datos agrícolas",
    "agtech Chile",
    "inversión agrícola",
    "agricultura sostenible",
    "inteligencia artificial agro",
    "machine learning agrícola",
    "SolumData",
  ],
  openGraph: {
    title: "SolumData — Inteligencia agrícola impulsada por IA",
    description:
      "Transformamos el futuro del agro latinoamericano mediante soluciones de datos inteligentes.",
    type: "website",
    locale: "es_CL",
  },
}

const stats = [
  { value: "100+", label: "Variables agroclimáticas" },
  { value: "74%", label: "Países con crisis climática" },
  { value: "14%", label: "Alimentos mundiales desde LatAm" },
  { value: "9.7B", label: "Personas que alimentar en 2050" },
]

const problems = [
  {
    icon: CloudRain,
    title: "Crisis climática",
    description:
      "El 74% de los países de la región enfrentan eventos extremos que reducen la producción. Las sequías aumentaron un 29% desde el año 2000.",
  },
  {
    icon: AlertTriangle,
    title: "Brecha tecnológica",
    description:
      "Más del 80% de las fincas no tienen acceso a herramientas de análisis. Las decisiones se basan en intuición, no en datos.",
  },
  {
    icon: TrendingDown,
    title: "Pérdidas productivas",
    description:
      "Se pierden entre el 21% y 40% de cosechas clave. Sin información confiable, los productores no pueden adaptarse a tiempo.",
  },
]

const solutions = [
  {
    icon: Database,
    title: "Datos integrados",
    description:
      "Reunimos más de 100 variables de suelo, agua, clima y economía en una sola plataforma fácil de usar.",
  },
  {
    icon: Brain,
    title: "Predicciones precisas",
    description:
      "Nuestros modelos analizan cada predio de forma individual, con pronósticos adaptados a las condiciones reales del terreno.",
  },
  {
    icon: Lightbulb,
    title: "Recomendaciones claras",
    description:
      "Sugerencias concretas: qué cultivar, cuándo sembrar, qué riesgos anticipar y cuánto vale tu terreno.",
  },
]

const steps = [
  {
    number: "01",
    title: "Selección de terreno",
    description: "Evaluación de potencial agronómico y riesgo climático.",
  },
  {
    number: "02",
    title: "Elección de cultivo",
    description: "Recomendaciones según datos del terreno y mercado.",
  },
  {
    number: "03",
    title: "Planificación",
    description: "Calendario optimizado según patrones climáticos.",
  },
  {
    number: "04",
    title: "Gestión del ciclo",
    description: "Monitoreo continuo y alertas tempranas de riesgo.",
  },
  {
    number: "05",
    title: "Valuación",
    description: "Valor productivo para decisiones de inversión.",
  },
]

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      {/* ── Navigation ── */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Image
            src="/Logo SolumData Espacios.png"
            alt="SolumData"
            width={200}
            height={50}
            className="h-9 w-auto"
          />
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a
              href="#problema"
              className="transition-colors hover:text-foreground"
            >
              Problema
            </a>
            <a
              href="#solucion"
              className="transition-colors hover:text-foreground"
            >
              Solución
            </a>
            <a
              href="#contacto"
              className="transition-colors hover:text-foreground"
            >
              Contacto
            </a>
          </div>
          <Button asChild size="sm">
            <a href="#contacto">Conversemos</a>
          </Button>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section className="relative">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:items-center md:pb-28 md:pt-24 lg:pb-36 lg:pt-32">
          <div>
            <div
              className="hero-animate inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
              style={{ animationDelay: "0.1s" }}
            >
              <Leaf className="size-3.5 text-primary" />
              <span className="text-xs font-medium tracking-wide text-primary">
                Agtech · Chile · América Latina
              </span>
            </div>

            <h1
              className="hero-animate mt-6 font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              style={{ animationDelay: "0.2s" }}
            >
              El futuro del agro se decide con datos
            </h1>

            <p
              className="hero-animate mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: "0.35s" }}
            >
              Inteligencia artificial que transforma más de 100 variables
              agroclimáticas en recomendaciones claras para productores e
              inversionistas.
            </p>

            <div
              className="hero-animate mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "0.5s" }}
            >
              <Button asChild size="lg">
                <a href="#contacto">
                  Agendar reunión
                  <ArrowRight className="ml-1 size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#solucion">Conoce nuestra solución</a>
              </Button>
            </div>
          </div>

          <div
            className="hero-animate relative"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/[0.04]" />
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
                alt="Campo agrícola al amanecer"
                width={600}
                height={400}
                className="aspect-[3/2] w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-xl border border-border/60 bg-background/95 px-5 py-3 shadow-lg backdrop-blur-sm">
              <div className="font-serif text-2xl text-primary">100+</div>
              <div className="text-xs text-muted-foreground">
                Variables agroclimáticas
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 size-72 rounded-full bg-chart-1/[0.06] blur-3xl" />
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-primary">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-6 py-12 md:grid-cols-4 md:py-14">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl text-primary-foreground md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm text-primary-foreground/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Problem ── */}
      <section id="problema" className="scroll-mt-16 bg-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              El desafío
            </span>
            <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]">
              La productividad agrícola está bajo presión
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              América Latina produce el 14% de los alimentos mundiales y es el
              mayor exportador neto del planeta, pero enfrenta desafíos sin
              precedentes.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {problems.map((problem, i) => (
              <FadeIn key={problem.title} delay={0.1 + i * 0.1}>
                <div className="h-full rounded-2xl border border-border/50 bg-background p-8 shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <problem.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {problem.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4} className="mt-12">
            <div className="mx-auto max-w-2xl rounded-2xl border border-primary/20 bg-primary/[0.04] px-8 py-6 text-center">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Según el BID, cada{" "}
                <span className="font-semibold text-foreground">
                  1% de mayor digitalización agrícola
                </span>{" "}
                podría elevar aproximadamente un{" "}
                <span className="font-semibold text-primary">
                  0,13% el PIB per cápita
                </span>
                , evidenciando las enormes oportunidades de crecimiento.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Solution ── */}
      <section id="solucion" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Nuestra solución
            </span>
            <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Inteligencia clara para decisiones complejas
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Transformamos datos dispersos en una plataforma inteligente que
              simplifica las decisiones agrícolas más importantes.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {solutions.map((solution, i) => (
              <FadeIn key={solution.title} delay={0.1 + i * 0.1}>
                <div className="group h-full rounded-2xl border border-border/50 bg-background p-8 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/15">
                    <solution.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {solution.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cycle ── */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Cobertura integral
            </span>
            <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Todo el ciclo productivo en una plataforma
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              SolumData entrega inteligencia que optimiza las decisiones de mayor
              impacto en cada etapa del ciclo agrícola.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-4 md:grid-cols-5">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={0.05 + i * 0.08}>
                <div className="h-full rounded-xl border border-border/50 bg-background p-6 text-center transition-shadow duration-300 hover:shadow-md">
                  <span className="font-serif text-3xl text-primary/25">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / Contact ── */}
      <section
        id="contacto"
        className="relative scroll-mt-16 overflow-hidden bg-primary"
      >
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <FadeIn>
            <Sprout className="mx-auto size-10 text-primary-foreground/50" />
            <h2 className="mt-6 font-serif text-3xl text-primary-foreground sm:text-4xl lg:text-5xl">
              ¿Listo para invertir en el futuro del agro?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/80">
              Conversemos sobre cómo SolumData está transformando la agricultura
              en América Latina con inteligencia de datos.
            </p>
            <div className="mt-10">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
              >
                <a href="mailto:contacto@solumdata.com">
                  <Mail className="mr-2 size-4" />
                  contacto@solumdata.com
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>

        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-white/[0.05] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 size-60 rounded-full bg-white/[0.05] blur-3xl" />
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <Image
            src="/Logo SolumData Espacios.png"
            alt="SolumData"
            width={160}
            height={40}
            className="h-7 w-auto"
          />
          <p className="text-sm text-muted-foreground">
            © 2026 SolumData. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}
