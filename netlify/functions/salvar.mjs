// Recebe o conteúdo do painel e grava no armazenamento do site.
// A senha fica na variável de ambiente SENHA_PAINEL (Netlify > Site configuration > Environment variables).
import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") return new Response("Método não permitido", { status: 405 });

  const esperada = process.env.SENHA_PAINEL;
  if (!esperada) return new Response("SENHA_PAINEL não configurada", { status: 500 });
  if (req.headers.get("x-senha") !== esperada) return new Response("Senha incorreta", { status: 401 });

  let dados;
  try { dados = await req.json(); }
  catch { return new Response("JSON inválido", { status: 400 }); }
  if (!dados || typeof dados !== "object") return new Response("JSON inválido", { status: 400 });

  const store = getStore("ohara");
  await store.setJSON("dados", dados);
  return Response.json({ ok: true, salvoEm: new Date().toISOString() });
};

export const config = { path: "/api/salvar" };
