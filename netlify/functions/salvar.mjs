// Recebe o conteúdo do painel e grava no armazenamento do site.
// Senha na variável de ambiente SENHA_PAINEL (Netlify > Site configuration > Environment variables).
import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Método não permitido — a função está funcionando.", { status: 405 });
  }

  const esperada = process.env.SENHA_PAINEL;
  if (!esperada) return new Response("SENHA_PAINEL não configurada", { status: 500 });
  if (req.headers.get("x-senha") !== esperada) return new Response("Senha incorreta", { status: 401 });

  let dados;
  try { dados = await req.json(); }
  catch { return new Response("JSON inválido", { status: 400 }); }
  if (!dados || typeof dados !== "object") return new Response("JSON inválido", { status: 400 });

  // modo teste: confere tudo mas não grava
  if (dados.__teste === true) return Response.json({ ok: true, teste: true });

  dados.__atualizadoEm = new Date().toISOString();
  try {
    const store = getStore("ohara");
    await store.setJSON("dados", dados);
    // lê de volta para confirmar que gravou de verdade
    const conf = await store.get("dados", { type: "json", consistency: "strong" });
    if (!conf) return new Response("Gravou mas não consegui reler", { status: 500 });
    return Response.json({ ok: true, salvoEm: dados.__atualizadoEm,
                           tamanhoKB: Math.round(JSON.stringify(conf).length / 1024) });
  } catch (e) {
    return new Response("Falha ao gravar: " + e.message, { status: 500 });
  }
};

export const config = { path: "/api/salvar" };
