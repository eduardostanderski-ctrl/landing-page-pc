import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const {
      nome,
      email,
      whatsapp,
      cidade,
      modalidade,
      objetivo,
      usaStrava,
      smartwatch,
      tipoCelular,
      aceitaTermos,
      // Perguntas de autoconhecimento (opcionais)
      qIdentificaIntensidade,
      qZonaEsforco,
      qRecuperacaoSono,
      qPercebeRecuperacao,
      qTreinarForte,
      qEntendeCorpo,
      qQuerEntender
    } = body

    // Validação básica
    if (!nome || !email || !whatsapp || !cidade || !modalidade || !objetivo || !usaStrava || !smartwatch || !tipoCelular) {
      return NextResponse.json(
        { error: "Todos os campos obrigatórios devem ser preenchidos" },
        { status: 400 }
      )
    }

    if (!aceitaTermos) {
      return NextResponse.json(
        { error: "Você deve aceitar os termos e condições" },
        { status: 400 }
      )
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      )
    }

    // Formata WhatsApp para o padrão 55XXXXXXXXXXX
    // Remove todos os caracteres não numéricos
    let whatsappOnlyNumbers = whatsapp.replace(/\D/g, "")
    
    // Se já começa com 55 e tem 12 ou 13 dígitos, remove o 55 para reprocessar
    if (whatsappOnlyNumbers.startsWith("55") && whatsappOnlyNumbers.length >= 12) {
      whatsappOnlyNumbers = whatsappOnlyNumbers.slice(2)
    }
    
    // Valida se tem pelo menos 10 dígitos (DDD + 8 dígitos) ou 11 (DDD + 9 dígitos)
    if (whatsappOnlyNumbers.length < 10 || whatsappOnlyNumbers.length > 11) {
      return NextResponse.json(
        { error: "WhatsApp inválido. Digite DDD + número (10 ou 11 dígitos)" },
        { status: 400 }
      )
    }

    // Adiciona o código do país 55 no início
    const whatsappFormatted = `55${whatsappOnlyNumbers}`

    // Using admin client to bypass RLS for public lead submissions
    const supabase = createAdminClient()

    const { data, error } = await supabase
      .from("leads")
      .insert({
        nome,
        email,
        whatsapp: whatsappFormatted,
        cidade,
        modalidade,
        objetivo,
        usa_strava: usaStrava,
        smartwatch,
        tipo_celular: tipoCelular,
        aceita_termos: aceitaTermos,
        // Perguntas de autoconhecimento (opcionais)
        q_identifica_intensidade: qIdentificaIntensidade || null,
        q_zona_esforco: qZonaEsforco || null,
        q_recuperacao_sono: qRecuperacaoSono || null,
        q_percebe_recuperacao: qPercebeRecuperacao || null,
        q_treinar_forte: qTreinarForte || null,
        q_entende_corpo: qEntendeCorpo || null,
        q_quer_entender: qQuerEntender || null
      })
      .select()
      .single()

    if (error) {
      // Check for unique constraint violation (duplicate email)
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Este email já está cadastrado" },
          { status: 409 }
        )
      }
      
      console.error("Supabase error:", error)
      return NextResponse.json(
        { error: "Erro ao salvar cadastro" },
        { status: 500 }
      )
    }

    // Dispara webhook para o Make com os dados do lead
    // IMPORTANTE: Os nomes dos campos devem corresponder às colunas esperadas
    try {
      const makeWebhookPayload = {
        id: data.id,
        nome,
        email,
        cidade,
        modalidade,
        whatsapp: whatsappFormatted,
        objetivo,
        usa_strava: usaStrava,
        smartwatch,
        tipo_celular: tipoCelular,
        aceita_termos: aceitaTermos ? "TRUE" : "FALSE",
        created_at: data.created_at,
        updated_at: data.updated_at,
        // Campos de Fisiologia/Autoconhecimento
        q_identifica_intensidade: qIdentificaIntensidade || "",
        q_zona_esforco: qZonaEsforco || "",
        q_recuperacao_sono: qRecuperacaoSono || "",
        q_percebe_recuperacao: qPercebeRecuperacao || "",
        q_treinar_forte: qTreinarForte || "",
        q_entende_corpo: qEntendeCorpo || "",
        q_quer_entender: qQuerEntender || ""
      }
      
      await fetch("https://hook.us2.make.com/g1g7dng1pvyxro6pwk8wvjmyql21jhdp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(makeWebhookPayload),
      })
    } catch (webhookError) {
      // Log do erro mas não falha o cadastro - o lead já foi salvo
      console.error("Webhook error:", webhookError)
    }

    // Dispara webhook ADICIONAL para o novo cenário do Make (em paralelo)
    // Não altera o fluxo do Google Sheets nem do webhook anterior
    try {
      const makeWebhookPayload2 = {
        id: data.id,
        nome,
        email,
        cidade,
        modalidade,
        whatsapp: whatsappFormatted,
        objetivo,
        usa_strava: usaStrava,
        smartwatch,
        tipo_celular: tipoCelular,
        aceita_termos: aceitaTermos ? "TRUE" : "FALSE",
        created_at: data.created_at,
        updated_at: data.updated_at,
        // Campos de Fisiologia/Autoconhecimento
        q_identifica_intensidade: qIdentificaIntensidade || "",
        q_zona_esforco: qZonaEsforco || "",
        q_recuperacao_sono: qRecuperacaoSono || "",
        q_percebe_recuperacao: qPercebeRecuperacao || "",
        q_treinar_forte: qTreinarForte || "",
        q_entende_corpo: qEntendeCorpo || "",
        q_quer_entender: qQuerEntender || ""
      }

      await fetch("https://hook.us2.make.com/guavoyunia3ns5dfuoqx4q03pc06dvae", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(makeWebhookPayload2),
      })
    } catch (webhookError2) {
      // Log do erro mas não falha o cadastro - o lead já foi salvo
      console.error("Make webhook 2 error:", webhookError2)
    }

    // Envia dados para Google Sheets via Google Apps Script
    // IMPORTANTE: Os nomes dos campos DEVEM corresponder EXATAMENTE às colunas do Google Sheets
    try {
      const googleSheetsPayload = {
        id: data.id,
        nome,
        email,
        cidade,
        modalidade,
        whatsapp: whatsappFormatted,
        objetivo,
        usa_strava: usaStrava,
        smartwatch,
        tipo_celular: tipoCelular,
        aceita_termos: aceitaTermos ? "TRUE" : "FALSE",
        created_at: data.created_at,
        updated_at: data.updated_at,
        // Campos de Fisiologia/Autoconhecimento - TODOS devem ser enviados
        q_identifica_intensidade: qIdentificaIntensidade || "",
        q_zona_esforco: qZonaEsforco || "",
        q_recuperacao_sono: qRecuperacaoSono || "",
        q_percebe_recuperacao: qPercebeRecuperacao || "",
        q_treinar_forte: qTreinarForte || "",
        q_entende_corpo: qEntendeCorpo || "",
        q_quer_entender: qQuerEntender || ""
      }
      
      await fetch("https://script.google.com/macros/s/AKfycbxviKBU5HtgKeZRJpvO0S9ylP8TcSJv7Wf_G8P72MoHRNbI8WHEkWNtupnqjMJthmpDsA/exec", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(googleSheetsPayload),
      })
    } catch (sheetsError) {
      // Log do erro mas não falha o cadastro - o lead já foi salvo no banco
      console.error("Google Sheets error:", sheetsError)
    }

    return NextResponse.json(
      { message: "Cadastro realizado com sucesso!", data },
      { status: 201 }
    )
  } catch (error) {
    console.error("Server error:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
