import { Brain, TrendingUp, AlertTriangle, Sparkles } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Interpreta seus treinos",
    description: "Traduz seus dados de treino em insights claros e acionáveis, sem jargões técnicos."
  },
  {
    icon: TrendingUp,
    title: "Mostra sua evolução",
    description: "Acompanhe seu progresso ao longo do tempo com métricas que realmente importam."
  },
  {
    icon: AlertTriangle,
    title: "Identifica excesso de intensidade",
    description: "Detecta quando você está forçando demais e precisa de recuperação."
  },
  {
    icon: Sparkles,
    title: "Gera recomendações personalizadas",
    description: "Receba orientações específicas baseadas no seu padrão único de treino."
  }
]

export function Features() {
  return (
    <section className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Funcionalidades</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            O que o Wooshy faz
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Não é um app de treino. É uma camada de inteligência que analisa o atleta, não o treino.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-2xl p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
