"use client"

import { Button } from "@/components/ui/button"
import { Activity, Heart, TrendingUp, Zap } from "lucide-react"

export function Hero() {
  const scrollToForm = () => {
    document.getElementById("cadastro")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      
      {/* Animated circles */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000" />
      
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* SmartFit Logo Principal */}
        <div className="flex justify-center mb-6">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mbGaSW8u5hrcNjPvQE6n7soGMRjShi.png" 
            alt="Smart Fit - A academia inteligente" 
            className="h-24 md:h-32 object-contain"
          />
        </div>
        
        {/* Partnership badge */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="text-muted-foreground text-sm">em parceria com</span>
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wooshy%20Pro-HxzA2IGm0XD44mWGWOI2zFty8Z3PtF.jpg" 
            alt="Wooshy" 
            className="h-10 md:h-12 object-contain rounded-lg"
          />
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
            <Zap className="w-4 h-4" />
            Piloto Exclusivo Poços de Caldas
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-foreground leading-tight mb-6 text-balance">
          Chegou a hora de entender o que{" "}
          <span className="text-primary">seu corpo</span> está dizendo.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mx-auto mb-10 text-pretty">
          Conecte seus treinos, receba análises inteligentes e descubra como evoluir com mais consciência, consistência e segurança.
        </p>

        {/* CTA */}
        <div className="flex justify-center mb-16">
          <Button 
            size="lg" 
            onClick={scrollToForm}
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-105"
          >
            Quero participar do Piloto
          </Button>
        </div>

        {/* Dashboard Mock */}
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Seu Dashboard</p>
                  <p className="font-semibold text-foreground">Análise de Performance</p>
                </div>
              </div>
              <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">Ao vivo</span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-secondary/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-red-400" />
                  <span className="text-xs text-muted-foreground">FC Média</span>
                </div>
                <p className="text-2xl font-bold text-foreground">142</p>
                <p className="text-xs text-primary">bpm</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-muted-foreground">VO₂ Max</span>
                </div>
                <p className="text-2xl font-bold text-foreground">48.2</p>
                <p className="text-xs text-primary">ml/kg/min</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Zona</span>
                </div>
                <p className="text-2xl font-bold text-foreground">Z3</p>
                <p className="text-xs text-primary">Aeróbico</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">Evolução</span>
                </div>
                <p className="text-2xl font-bold text-foreground">+12%</p>
                <p className="text-xs text-primary">30 dias</p>
              </div>
            </div>

            {/* Chart placeholder */}
            <div className="bg-secondary/30 rounded-xl p-4 h-32 flex items-end gap-1">
              {[40, 65, 45, 80, 55, 70, 60, 85, 50, 75, 90, 65].map((height, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-primary/60 rounded-t transition-all hover:bg-primary"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
          
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
            Análise contínua
          </div>
        </div>
      </div>
    </section>
  )
}
