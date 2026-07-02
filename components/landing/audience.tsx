import { Bike, Footprints, Dumbbell, Target } from "lucide-react"

const audiences = [
  {
    icon: Bike,
    title: "Ciclistas",
    description: "Analise potência, cadência e zonas de esforço para pedalar de forma mais inteligente."
  },
  {
    icon: Footprints,
    title: "Corredores",
    description: "Entenda seu pace, frequência cardíaca e recuperação para correr melhor."
  },
  {
    icon: Dumbbell,
    title: "Alunos de academia",
    description: "Monitore sua evolução e intensidade nos treinos de musculação e cardio."
  },
  {
    icon: Target,
    title: "Buscando emagrecimento e performance",
    description: "Descubra o equilíbrio ideal entre esforço e resultado para seus objetivos."
  }
]

export function Audience() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Público-alvo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            Para quem é
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            O Wooshy é para quem quer ir além dos números e realmente entender o que seu corpo está comunicando.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="flex gap-5 bg-card border border-border rounded-2xl p-6 transition-all hover:border-primary/50"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                <audience.icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {audience.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {audience.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
