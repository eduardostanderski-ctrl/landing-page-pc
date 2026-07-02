"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle2, Loader2, ChevronRight, SkipForward } from "lucide-react"
import Link from "next/link"

const phoneTypes = [
  { value: "android", label: "Android" },
  { value: "iphone", label: "iPhone" }
]

const modalities = [
  { value: "bike", label: "Bike" },
  { value: "corrida", label: "Corrida" },
  { value: "academia", label: "Academia" },
  { value: "caminhada", label: "Caminhada" },
  { value: "outro", label: "Outro" }
]

const objectives = [
  { value: "emagrecer", label: "Emagrecer" },
  { value: "vo2", label: "Melhorar VO₂" },
  { value: "condicionamento", label: "Ganhar condicionamento" },
  { value: "evolucao", label: "Acompanhar evolução" },
  { value: "outro", label: "Outro" }
]

const smartwatches = [
  { value: "garmin", label: "Garmin" },
  { value: "apple", label: "Apple Watch" },
  { value: "samsung", label: "Samsung" },
  { value: "coros", label: "Coros" },
  { value: "polar", label: "Polar" },
  { value: "outro", label: "Outro" },
  { value: "nao-uso", label: "Não uso" }
]

// Perguntas de autoconhecimento - uma por vez para ser mais leve
const autoConhecimentoQuestions = [
  {
    id: "qIdentificaIntensidade",
    question: "Você sabe identificar quando está treinando leve, moderado ou forte?",
    options: [
      { value: "sim-claramente", label: "Sim, claramente" },
      { value: "mais-ou-menos", label: "Mais ou menos" },
      { value: "nao-muito", label: "Não muito" },
      { value: "nao-sei", label: "Não faço ideia" }
    ]
  },
  {
    id: "qZonaEsforco",
    question: "Você sabe o que significa zona de esforço cardíaco?",
    options: [
      { value: "sim-exatamente", label: "Sim, sei exatamente" },
      { value: "ja-ouvi", label: "Já ouvi falar" },
      { value: "tenho-duvida", label: "Tenho dúvida" },
      { value: "nao-sei", label: "Não sei o que é" }
    ]
  },
  {
    id: "qRecuperacaoSono",
    question: "Você acredita que recuperação e sono impactam seu desempenho físico?",
    options: [
      { value: "sim-muito", label: "Sim, muito" },
      { value: "sim-pouco", label: "Sim, um pouco" },
      { value: "pouco", label: "Pouco" },
      { value: "nunca-pensei", label: "Nunca pensei nisso" }
    ]
  },
  {
    id: "qPercebeRecuperacao",
    question: "Você consegue perceber quando seu corpo ainda não se recuperou de um treino?",
    options: [
      { value: "sim-claramente", label: "Sim, claramente" },
      { value: "as-vezes", label: "Às vezes" },
      { value: "raramente", label: "Raramente" },
      { value: "nao", label: "Não" }
    ]
  },
  {
    id: "qTreinarForte",
    question: "Na sua opinião, treinar mais forte sempre significa evoluir mais?",
    options: [
      { value: "sim", label: "Sim" },
      { value: "maioria", label: "Na maioria das vezes" },
      { value: "nem-sempre", label: "Nem sempre" },
      { value: "nao", label: "Não" }
    ]
  },
  {
    id: "qEntendeCorpo",
    question: "Você sente que entende como seu corpo responde aos seus treinos hoje?",
    options: [
      { value: "sim-muito", label: "Sim, muito bem" },
      { value: "parcialmente", label: "Parcialmente" },
      { value: "pouco", label: "Pouco" },
      { value: "nao", label: "Não" }
    ]
  },
  {
    id: "qQuerEntender",
    question: "O que você mais gostaria de entender sobre o seu corpo e seus treinos?",
    options: [
      { value: "condicionamento", label: "Como melhorar condicionamento sem exagerar" },
      { value: "intensidade", label: "Se estou treinando forte demais ou de menos" },
      { value: "recuperacao", label: "Como recuperação e sono impactam resultados" },
      { value: "sinais", label: "Os sinais que meu corpo dá durante treinos" }
    ]
  }
]

export function SignupForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState<"form" | "questions">("form")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    whatsapp: "",
    cidade: "",
    modalidade: "",
    objetivo: "",
    usaStrava: "",
    smartwatch: "",
    tipoCelular: "",
    aceitaTermos: false,
    // Perguntas de autoconhecimento (opcionais)
    qIdentificaIntensidade: "",
    qZonaEsforco: "",
    qRecuperacaoSono: "",
    qPercebeRecuperacao: "",
    qTreinarForte: "",
    qEntendeCorpo: "",
    qQuerEntender: ""
  })

  const validateForm = () => {
    if (!formData.nome.trim()) {
      setError("Por favor, preencha seu nome completo")
      return false
    }
    if (!formData.email.trim()) {
      setError("Por favor, preencha seu email")
      return false
    }
    if (!formData.whatsapp.trim()) {
      setError("Por favor, preencha seu WhatsApp")
      return false
    }
    if (!formData.cidade.trim()) {
      setError("Por favor, preencha sua cidade")
      return false
    }
    if (!formData.modalidade) {
      setError("Por favor, selecione sua modalidade principal")
      return false
    }
    if (!formData.objetivo) {
      setError("Por favor, selecione seu objetivo principal")
      return false
    }
    if (!formData.usaStrava) {
      setError("Por favor, informe se você usa Strava")
      return false
    }
    if (!formData.smartwatch) {
      setError("Por favor, selecione seu smartwatch")
      return false
    }
    if (!formData.tipoCelular) {
      setError("Por favor, selecione o tipo do seu celular")
      return false
    }
    if (!formData.aceitaTermos) {
      setError("Você precisa aceitar os termos e condições")
      return false
    }
    return true
  }

  const handleContinueToQuestions = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    
    if (validateForm()) {
      setStep("questions")
      setCurrentQuestion(0)
    }
  }

  const handleQuestionAnswer = (value: string) => {
    const questionId = autoConhecimentoQuestions[currentQuestion].id
    setFormData({ ...formData, [questionId]: value })
    
    // Auto-avança para próxima pergunta ou submete
    if (currentQuestion < autoConhecimentoQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleSubmit()
    }
  }

  const handleSkipQuestions = () => {
    handleSubmit()
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setError(null)
    
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || "Erro ao enviar cadastro")
      }
      
      setIsSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar cadastro. Tente novamente.")
      setStep("form") // Volta para o formulário em caso de erro
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="cadastro" className="py-20 px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-card border border-primary/30 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Cadastro realizado!
            </h3>
            <p className="text-muted-foreground mb-6">
              Você está na lista do SmartFit Wooshy Lab. Entraremos em contato em breve com os próximos passos.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
              Seja bem-vindo ao futuro do treino inteligente
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Tela de perguntas rápidas
  if (step === "questions") {
    const question = autoConhecimentoQuestions[currentQuestion]
    const progress = ((currentQuestion) / autoConhecimentoQuestions.length) * 100

    return (
      <section id="cadastro" className="py-20 px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            {/* Header */}
            <div className="text-center mb-6">
              <span className="text-primary text-xs font-medium uppercase tracking-wider">
                Quase lá! Pergunta {currentQuestion + 1} de {autoConhecimentoQuestions.length}
              </span>
              
              {/* Progress bar */}
              <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h3 className="text-xl md:text-2xl font-semibold text-foreground text-center mb-8 text-balance">
              {question.question}
            </h3>

            {/* Options - botões grandes e fáceis de clicar */}
            <div className="space-y-3">
              {question.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleQuestionAnswer(option.value)}
                  disabled={isSubmitting}
                  className="w-full p-4 text-left rounded-xl border border-border bg-background hover:bg-primary/5 hover:border-primary/50 transition-all duration-200 text-foreground font-medium disabled:opacity-50"
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Skip option */}
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={handleSkipQuestions}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Finalizando...
                  </>
                ) : (
                  <>
                    <SkipForward className="w-4 h-4" />
                    Pular e finalizar cadastro
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="mt-4 bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-4 text-sm">
                {error}
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="cadastro" className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Cadastro</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            Participe do piloto
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Preencha o formulário abaixo e seja um dos primeiros a experimentar o Wooshy na SmartFit Poços de Caldas.
          </p>
        </div>

        <form onSubmit={handleContinueToQuestions} className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">
          {error && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-4 text-sm">
              {error}
            </div>
          )}
          
          {/* Nome */}
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-foreground">Nome completo *</Label>
            <Input
              id="nome"
              required
              placeholder="Seu nome completo"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* WhatsApp */}
          <div className="space-y-2">
            <Label htmlFor="whatsapp" className="text-foreground">WhatsApp *</Label>
            <Input
              id="whatsapp"
              required
              placeholder="(35) 99999-9999"
              value={formData.whatsapp}
              onChange={(e) => {
                // Remove tudo que não é número
                const onlyNumbers = e.target.value.replace(/\D/g, "")
                // Limita a 11 dígitos (DDD + 9 dígitos)
                const limited = onlyNumbers.slice(0, 11)
                // Formata para exibição: (XX) XXXXX-XXXX
                let formatted = limited
                if (limited.length > 0) {
                  formatted = `(${limited.slice(0, 2)}`
                  if (limited.length > 2) {
                    formatted += `) ${limited.slice(2, 7)}`
                  }
                  if (limited.length > 7) {
                    formatted += `-${limited.slice(7, 11)}`
                  }
                }
                setFormData({ ...formData, whatsapp: formatted })
              }}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
            <p className="text-xs text-muted-foreground">Digite DDD + número (ex: 35999999999)</p>
          </div>

          {/* Cidade */}
          <div className="space-y-2">
            <Label htmlFor="cidade" className="text-foreground">Cidade *</Label>
            <Input
              id="cidade"
              required
              placeholder="Sua cidade"
              value={formData.cidade}
              onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Modalidade */}
          <div className="space-y-2">
            <Label className="text-foreground">Modalidade principal *</Label>
            <Select
              required
              value={formData.modalidade}
              onValueChange={(value) => setFormData({ ...formData, modalidade: value })}
            >
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Selecione sua modalidade" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {modalities.map((mod) => (
                  <SelectItem key={mod.value} value={mod.value} className="text-foreground">
                    {mod.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Objetivo */}
          <div className="space-y-2">
            <Label className="text-foreground">Objetivo principal *</Label>
            <Select
              required
              value={formData.objetivo}
              onValueChange={(value) => setFormData({ ...formData, objetivo: value })}
            >
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Selecione seu objetivo" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {objectives.map((obj) => (
                  <SelectItem key={obj.value} value={obj.value} className="text-foreground">
                    {obj.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Usa Strava */}
          <div className="space-y-3">
            <Label className="text-foreground">Usa Strava? *</Label>
            <RadioGroup
              required
              value={formData.usaStrava}
              onValueChange={(value) => setFormData({ ...formData, usaStrava: value })}
              className="flex gap-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sim" id="strava-sim" className="border-border text-primary" />
                <Label htmlFor="strava-sim" className="text-foreground cursor-pointer">Sim</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="nao" id="strava-nao" className="border-border text-primary" />
                <Label htmlFor="strava-nao" className="text-foreground cursor-pointer">Não</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Smartwatch */}
          <div className="space-y-2">
            <Label className="text-foreground">Usa smartwatch? *</Label>
            <Select
              required
              value={formData.smartwatch}
              onValueChange={(value) => setFormData({ ...formData, smartwatch: value })}
            >
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Selecione seu smartwatch" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {smartwatches.map((watch) => (
                  <SelectItem key={watch.value} value={watch.value} className="text-foreground">
                    {watch.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tipo de Celular */}
          <div className="space-y-3">
            <Label className="text-foreground">Tipo de celular *</Label>
            <RadioGroup
              required
              value={formData.tipoCelular}
              onValueChange={(value) => setFormData({ ...formData, tipoCelular: value })}
              className="flex gap-6"
            >
              {phoneTypes.map((phone) => (
                <div key={phone.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={phone.value} id={`phone-${phone.value}`} className="border-border text-primary" />
                  <Label htmlFor={`phone-${phone.value}`} className="text-foreground cursor-pointer">{phone.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Termos e Condições */}
          <div className="flex items-start space-x-3 pt-4 border-t border-border">
            <Checkbox
              id="termos"
              checked={formData.aceitaTermos}
              onCheckedChange={(checked) => setFormData({ ...formData, aceitaTermos: checked === true })}
              className="mt-1 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <Label htmlFor="termos" className="text-sm text-muted-foreground cursor-pointer leading-relaxed">
              Declaro que li e concordo com os{" "}
              <Link href="/terms" target="_blank" className="text-primary hover:underline font-medium">
                Termos e Condições
              </Link>{" "}
              e{" "}
              <Link href="/terms" target="_blank" className="text-primary hover:underline font-medium">
                Política de Privacidade
              </Link>
            </Label>
          </div>

          {/* Submit */}
          <Button 
            type="submit" 
            disabled={!formData.aceitaTermos}
            className="w-full py-6 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continuar
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Ao se cadastrar, você concorda em receber comunicações sobre o SmartFit Wooshy Lab.
          </p>
        </form>
      </div>
    </section>
  )
}
