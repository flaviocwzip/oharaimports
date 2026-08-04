// Devolve o conteúdo do site salvo pelo painel.
import { getStore } from "@netlify/blobs";

export default async () => {
  try {
    const store = getStore("ohara");
    const dados = await store.get("dados", { type: "json", consistency: "strong" });
    if (!dados) return new Response("", { status: 404 }); // ainda não salvou nada: usa dados.json
    return Response.json(dados, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return new Response("", { status: 404 });
  }
};

export const config = { path: "/api/dados" };
