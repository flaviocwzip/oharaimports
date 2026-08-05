// Devolve o conteúdo do site salvo pelo painel.
// /api/dados?debug=1  → mostra o que está gravado, para diagnóstico.
import { getStore } from "@netlify/blobs";

export default async (req) => {
  const debug = new URL(req.url).searchParams.has("debug");
  try {
    const store = getStore("ohara");
    const dados = await store.get("dados", { type: "json", consistency: "strong" });

    if (debug) {
      return Response.json({
        gravado: !!dados,
        tamanhoKB: dados ? Math.round(JSON.stringify(dados).length / 1024) : 0,
        produtos: dados?.produtos?.length ?? null,
        telefone: dados?.contato?.telefone ?? null,
        atualizadoEm: dados?.__atualizadoEm ?? null
      }, { headers: { "cache-control": "no-store" } });
    }

    if (!dados) return new Response("Nada gravado ainda", { status: 404 });
    return Response.json(dados, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return new Response("Erro ao ler: " + e.message, { status: 500 });
  }
};

export const config = { path: "/api/dados" };
