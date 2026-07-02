import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get("format") || "json"
    const adminKey = searchParams.get("key")

    // Simple admin key protection - in production use proper auth
    const expectedKey = process.env.ADMIN_EXPORT_KEY
    
    if (!expectedKey || adminKey !== expectedKey) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        { error: "Erro ao buscar dados" },
        { status: 500 }
      )
    }

    if (format === "csv") {
      // Generate CSV
      const headers = [
        "ID",
        "Nome",
        "Email",
        "WhatsApp",
        "Cidade",
        "Modalidade",
        "Objetivo",
        "Usa Strava",
        "Smartwatch",
        "Tipo Celular",
        "Aceita Termos",
        "Data Cadastro"
      ]

      const csvRows = [headers.join(",")]

      for (const lead of data || []) {
        const row = [
          lead.id,
          `"${lead.nome}"`,
          lead.email,
          lead.whatsapp,
          `"${lead.cidade}"`,
          lead.modalidade,
          `"${lead.objetivo}"`,
          lead.usa_strava,
          lead.smartwatch,
          lead.tipo_celular,
          lead.aceita_termos ? "Sim" : "Não",
          new Date(lead.created_at).toLocaleString("pt-BR")
        ]
        csvRows.push(row.join(","))
      }

      const csv = csvRows.join("\n")

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="leads-smartfit-wooshy-${new Date().toISOString().split("T")[0]}.csv"`
        }
      })
    }

    // Default: JSON format
    return NextResponse.json({
      total: data?.length || 0,
      leads: data,
      exportedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error("Server error:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
