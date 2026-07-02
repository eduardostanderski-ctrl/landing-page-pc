export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xl md:text-2xl font-semibold text-foreground mb-2 text-balance">
            Seja um dos primeiros usuários do{" "}
            <span className="text-primary">SmartFit Wooshy Lab</span>.
          </p>
          <p className="text-muted-foreground">
            O futuro do treino inteligente começa em Poços de Caldas.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 mb-8">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mbGaSW8u5hrcNjPvQE6n7soGMRjShi.png" 
            alt="Smart Fit - A academia inteligente" 
            className="h-20 object-contain"
          />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>tecnologia por</span>
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wooshy%20Pro-HxzA2IGm0XD44mWGWOI2zFty8Z3PtF.jpg" 
              alt="Wooshy" 
              className="h-10 object-contain rounded-lg"
            />
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Smart Fit & Wooshy. Todos os direitos reservados.</p>
          <p className="mt-1">SmartFit Poços de Caldas, MG - Brasil</p>
        </div>
      </div>
    </footer>
  )
}
