import { Link2, BarChart3, FileText } from "lucide-react"

const steps = [
  {
    icon: Link2,
    step: "01",
    title: "Você conecta seus dados",
    description: "Através do Strava, sincronize seu Garmin, Apple Watch ou outro dispositivo em poucos segundos."
  },
  {
    icon: BarChart3,
    step: "02",
    title: "O Wooshy analisa seu padrão",
    description: "Nossa inteligência processa seus dados e identifica padrões únicos do seu corpo."
  },
  {
    icon: FileText,
    step: "03",
    title: "Você recebe uma leitura clara",
    description: "Receba recomendações objetivas sobre o que fazer para evoluir com segurança."
  }
]

export function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Processo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            Como funciona
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Três passos simples para começar a treinar com mais inteligência.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
              
              <div className="bg-card border border-border rounded-2xl p-8 text-center relative z-10">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 relative">
                  <step.icon className="w-10 h-10 text-primary" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
