import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Termos e Condições | SmartFit Wooshy Lab",
  description: "Termos e Condições de Participação do Programa Piloto Wooshy - Smart Fit"
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
          </Link>
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fDfPHjhM3xGQfElqIkaYwUMamojyX2.png" 
            alt="Smart Fit" 
            className="h-8 object-contain"
          />
        </div>
      </header>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert prose-yellow max-w-none">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Termos e Condições de Participação</h1>
          <p className="text-primary font-semibold text-lg mb-8">Programa Piloto Wooshy – Smart Fit</p>
          
          <p className="text-muted-foreground mb-8">Última atualização: Abril de 2026</p>

          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <p className="text-foreground leading-relaxed">
              Estes Termos e Condições regulam a participação voluntária no <strong className="text-primary">Programa Piloto Wooshy</strong>, realizado em parceria com unidades da <strong className="text-primary">Smart Fit</strong>, bem como o uso da plataforma tecnológica <strong>Wooshy – Human Twin Sports Intelligence</strong>.
            </p>
            <p className="text-foreground leading-relaxed mt-4">
              Ao realizar seu cadastro, acessar a plataforma ou utilizar qualquer funcionalidade do serviço, o usuário declara que <strong>leu, compreendeu e concorda integralmente com os presentes Termos de Uso, Política de Privacidade e Consentimento de Tratamento de Dados</strong>, conforme descrito abaixo.
            </p>
            <p className="text-muted-foreground mt-4">
              Caso o usuário não concorde com estes termos, deverá interromper imediatamente o uso da plataforma.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">1. Natureza do Programa Piloto</h2>
            <p className="text-muted-foreground mb-4">
              O <strong className="text-foreground">Programa Piloto Wooshy</strong> é um projeto experimental destinado a avaliar e validar funcionalidades de uma plataforma tecnológica voltada à interpretação de dados de atividade física.
            </p>
            <p className="text-muted-foreground mb-4">O piloto tem como objetivos:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>testar algoritmos de interpretação de dados esportivos;</li>
              <li>avaliar experiência do usuário;</li>
              <li>validar hipóteses tecnológicas;</li>
              <li>coletar feedback para evolução do produto.</li>
            </ul>
            <p className="text-muted-foreground mb-4">Durante o piloto, participantes poderão receber:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>análises automatizadas de treinos;</li>
              <li>relatórios de evolução;</li>
              <li>sugestões relacionadas à prática esportiva.</li>
            </ul>
            <p className="text-muted-foreground">
              O usuário reconhece que o serviço está em <strong className="text-foreground">fase experimental</strong>, podendo apresentar mudanças de funcionalidade, instabilidades técnicas e interrupções temporárias.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">2. Natureza Tecnológica e Não Médica do Serviço</h2>
            <p className="text-muted-foreground mb-4">
              O Wooshy é uma <strong className="text-foreground">plataforma tecnológica de interpretação de dados esportivos</strong>.
            </p>
            <p className="text-muted-foreground mb-4">A plataforma:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>não oferece aconselhamento médico;</li>
              <li>não realiza diagnóstico clínico;</li>
              <li>não substitui avaliação médica ou fisiológica.</li>
            </ul>
            <p className="text-muted-foreground">
              As informações fornecidas pela plataforma devem ser interpretadas <strong className="text-foreground">exclusivamente como orientações informativas baseadas em dados</strong>, não devendo ser utilizadas como base para decisões médicas ou tratamentos. O usuário declara estar ciente de que <strong className="text-foreground">deve consultar um médico ou profissional de saúde antes de iniciar ou alterar qualquer programa de exercícios físicos</strong>.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">3. Assunção de Risco na Prática de Atividade Física</h2>
            <p className="text-muted-foreground mb-4">
              A prática de atividades físicas envolve riscos inerentes, incluindo, mas não se limitando a:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>lesões musculares;</li>
              <li>distensões;</li>
              <li>fraturas;</li>
              <li>fadiga extrema;</li>
              <li>desidratação;</li>
              <li>eventos cardiovasculares;</li>
              <li>agravamento de condições médicas pré-existentes.</li>
            </ul>
            <p className="text-muted-foreground">
              Ao participar do programa piloto, o usuário declara que está apto a praticar atividade física, assume voluntariamente todos os riscos associados à prática esportiva e é responsável por respeitar seus limites físicos. O usuário declara compreender que <strong className="text-foreground">toda atividade física deve ser realizada sob sua própria responsabilidade</strong>.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">4. Isenção de Responsabilidade (Waiver)</h2>
            <p className="text-muted-foreground mb-4">
              Na máxima extensão permitida pela legislação aplicável, o usuário concorda que a <strong className="text-foreground">Wooshy</strong>, seus desenvolvedores, colaboradores, parceiros tecnológicos e a <strong className="text-foreground">Smart Fit</strong>, incluindo suas unidades, funcionários, afiliados e representantes:
            </p>
            <p className="text-muted-foreground mb-4">
              <strong className="text-foreground">não poderão ser responsabilizados por qualquer dano, lesão ou prejuízo decorrente da prática de atividade física ou do uso da plataforma</strong>, incluindo, mas não se limitando a: lesões corporais, eventos cardíacos, agravamento de condições médicas, acidentes durante exercícios, overtraining ou fadiga excessiva.
            </p>
            <p className="text-muted-foreground">
              O usuário renuncia expressamente a qualquer reivindicação judicial ou administrativa contra Wooshy ou Smart Fit relacionada a tais eventos.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">5. Limitação de Responsabilidade</h2>
            <p className="text-muted-foreground mb-4">
              Em nenhuma hipótese Wooshy ou Smart Fit serão responsáveis por: danos indiretos, danos incidentais, danos consequenciais, perda de dados, perda de desempenho esportivo, decisões tomadas pelo usuário com base em informações da plataforma.
            </p>
            <p className="text-muted-foreground">
              A responsabilidade total das partes, quando aplicável, será limitada ao valor eventualmente pago pelo usuário pelo serviço, se houver.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">6. Uso de Dispositivos e Dados de Terceiros</h2>
            <p className="text-muted-foreground mb-4">
              A plataforma Wooshy pode integrar dados provenientes de: aplicativos de atividade física (ex.: Strava), relógios esportivos, sensores cardíacos, smartphones, outros dispositivos vestíveis.
            </p>
            <p className="text-muted-foreground">
              O usuário reconhece que esses dados são gerados por dispositivos de terceiros, podem conter erros, falhas ou imprecisões, e podem sofrer perda de sincronização. Wooshy e Smart Fit <strong className="text-foreground">não garantem a precisão, integridade ou disponibilidade desses dados</strong>.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">7. Consentimento Informado para Uso de Dados de Atividade Física</h2>
            <p className="text-muted-foreground mb-4">
              Ao participar do programa piloto, o usuário autoriza o uso de dados relacionados a: atividades físicas, intensidade de treinos, métricas fisiológicas provenientes de sensores, histórico de exercícios.
            </p>
            <p className="text-muted-foreground">
              Esses dados poderão ser utilizados para: funcionamento da plataforma, geração de análises, desenvolvimento de algoritmos, melhoria do produto. Sempre que possível, dados poderão ser utilizados de forma <strong className="text-foreground">anonimizada para fins de pesquisa e desenvolvimento tecnológico</strong>.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">8. Política de Privacidade e LGPD</h2>
            <p className="text-muted-foreground mb-4">
              Nos termos da <strong className="text-foreground">Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong>, Wooshy poderá coletar e tratar dados pessoais necessários para a operação da plataforma.
            </p>
            <p className="text-muted-foreground">
              Dados coletados podem incluir: nome, e-mail, telefone, cidade, modalidade esportiva, dados de atividade física, dados provenientes de dispositivos esportivos.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">9. Finalidade do Tratamento de Dados</h2>
            <p className="text-muted-foreground">
              Os dados poderão ser utilizados para: operação da plataforma, geração de relatórios esportivos, aprimoramento tecnológico, análise estatística, melhoria da experiência do usuário. Os dados também poderão ser utilizados de forma agregada e anonimizada para fins de pesquisa e desenvolvimento.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">10. Compartilhamento de Dados</h2>
            <p className="text-muted-foreground">
              Os dados poderão ser compartilhados com: parceiros tecnológicos necessários à operação da plataforma, unidades participantes da Smart Fit para fins de avaliação do piloto. Wooshy compromete-se a adotar medidas razoáveis de proteção de dados.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">11. Segurança da Informação</h2>
            <p className="text-muted-foreground">
              Wooshy adota medidas técnicas e administrativas para proteção de dados pessoais, incluindo: criptografia de dados, controle de acesso, monitoramento de sistemas. Entretanto, o usuário reconhece que <strong className="text-foreground">nenhum sistema digital é completamente seguro</strong>.
            </p>
          </section>

          {/* Section 12 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">12. Direitos do Titular dos Dados</h2>
            <p className="text-muted-foreground mb-4">
              Nos termos da LGPD, o usuário poderá solicitar: acesso aos dados pessoais, correção de dados, exclusão de dados, revogação do consentimento.
            </p>
            <p className="text-muted-foreground">
              Solicitações poderão ser feitas através do e-mail: <a href="mailto:privacidade@wooshy.com" className="text-primary hover:underline">privacidade@wooshy.com</a>
            </p>
          </section>

          {/* Section 13 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">13. Propriedade Intelectual</h2>
            <p className="text-muted-foreground">
              Todos os direitos relacionados à plataforma Wooshy pertencem exclusivamente à Wooshy, incluindo: software, algoritmos, modelos de análise, relatórios gerados, interface da aplicação. É proibida a reprodução ou exploração comercial sem autorização.
            </p>
          </section>

          {/* Section 14 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">14. Idade Mínima</h2>
            <p className="text-muted-foreground">
              A participação no programa piloto é permitida apenas para pessoas com <strong className="text-foreground">18 anos ou mais</strong>. Ao se cadastrar, o usuário declara possuir idade legal para aceitar estes termos.
            </p>
          </section>

          {/* Section 15 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">15. Cancelamento da Participação</h2>
            <p className="text-muted-foreground">
              O usuário poderá interromper sua participação no piloto a qualquer momento. Wooshy também poderá suspender ou encerrar o acesso do usuário em caso de: violação destes termos, uso indevido da plataforma, encerramento do programa piloto.
            </p>
          </section>

          {/* Section 16 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">16. Arbitragem e Foro</h2>
            <p className="text-muted-foreground">
              Eventuais disputas relacionadas a estes termos deverão ser resolvidas preferencialmente por <strong className="text-foreground">mediação ou arbitragem</strong>, nos termos da legislação brasileira. Caso necessário, fica eleito o foro da comarca de <strong className="text-foreground">São Paulo – SP</strong>, com renúncia a qualquer outro.
            </p>
          </section>

          {/* Section 17 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">17. Aceitação dos Termos</h2>
            <p className="text-muted-foreground">
              Ao clicar em <strong className="text-primary">{'"Cadastrar"'}</strong>, <strong className="text-primary">{'"Participar do Beta"'}</strong> ou ação equivalente, o usuário declara que: leu estes Termos e Condições, compreendeu seu conteúdo, concorda integralmente com todas as disposições aqui descritas.
            </p>
          </section>

          {/* Section 18 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4 mb-4">18. Contato</h2>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-foreground font-semibold mb-2">Wooshy – Plataforma de Inteligência Esportiva</p>
              <p className="text-muted-foreground">
                <a href="mailto:contato@wooshy.com" className="text-primary hover:underline">contato@wooshy.com</a>
              </p>
            </div>
          </section>

        </div>

        {/* Back to form CTA */}
        <div className="mt-12 text-center">
          <Link href="/#cadastro">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl">
              Voltar para o Cadastro
            </Button>
          </Link>
        </div>
      </article>
    </main>
  )
}
