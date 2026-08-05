# Ohara Imports — publicar no Netlify

## O que tem aqui

```
index.html                  o site
painel.html                 painel de conteúdo (o Dio usa esse)
dados.json                  conteúdo inicial / reserva
netlify.toml                configuração do Netlify
package.json                dependência das funções
netlify/functions/
  ├── dados.mjs             GET /api/dados   → devolve o conteúdo salvo
  └── salvar.mjs            POST /api/salvar → grava o que vem do painel
robots.txt, _redirects
```

---

## Caminho recomendado: GitHub + Netlify

Só assim as funções (`/api/salvar`) funcionam — é o que faz o botão **Salvar alterações** do painel atualizar o site sozinho, sem ninguém mexer em arquivo.

1. Crie um repositório no GitHub e suba esta pasta inteira.
2. No Netlify: **Add new site → Import an existing project → GitHub** e escolha o repositório.
3. Nas opções de build, deixe assim:
   - **Build command:** vazio
   - **Publish directory:** `.`
   - **Functions directory:** `netlify/functions`
4. Antes do primeiro deploy (ou logo depois), vá em
   **Site configuration → Environment variables → Add a variable**:
   - **Key:** `SENHA_PAINEL`
   - **Value:** a senha que o Dio vai usar (ex.: `ohara2026`)
   - Marque para todos os contextos (Production, Deploy previews, Branch deploys).
5. Faça o deploy. O site fica em `algumacoisa.netlify.app` — dá pra renomear em
   **Site configuration → Change site name**.

> A senha precisa ser **igual** nos dois lugares: na variável `SENHA_PAINEL` do Netlify
> e na linha `const SENHA = "..."` dentro do `painel.html`. Se mudar uma, mude a outra.

### Depois de publicar

- Site: `https://SEUSITE.netlify.app`
- Painel: `https://SEUSITE.netlify.app/painel`

O Dio abre o painel, edita, clica em **Salvar alterações** e o site já muda. Não precisa
baixar nem enviar arquivo nenhum. O botão **Backup** continua ali para ele guardar uma
cópia do conteúdo de vez em quando.

---

## Caminho rápido (sem GitHub)

Arraste o `.zip` em **app.netlify.com/drop**. O site sobe na hora, mas as funções não
sobem com as dependências instaladas — nesse modo o botão Salvar cai no plano B:
baixa o `dados.json`, e alguém precisa subir o arquivo de novo. Serve para mostrar
o site pro Dio antes de decidir.

---

## Domínio próprio

Se ele comprar `oharaimports.com.br` (Registro.br, ~R$ 40/ano), é só ir em
**Domain management → Add a domain** e apontar os DNS. O HTTPS o Netlify emite sozinho.

---

## Detalhes que valem saber

- **Fotos** ficam dentro do `dados.json` em base64. O painel mostra o peso no topo.
  A gravação passa por uma função serverless, que aceita requisições de até ~6 MB —
  se o painel começar a falhar ao salvar, é sinal de que passou disso, e aí o próximo
  passo é guardar as imagens separadas (Netlify Blobs ou Cloudinary) em vez de embutidas.
- **A senha do painel protege a gravação**, que é validada no servidor pela função.
  A tela de senha do painel em si é só client-side: ela afasta curioso, não hacker.
  Como o único dado ali é conteúdo público de vitrine, o risco é baixo.
- **Plano grátis do Netlify** cobre esse site com folga: 300 créditos/mês, e uma loja
  local não chega perto disso.
- Os `.mjs` das funções rodam no runtime v2 do Netlify (`export default` + `export const config`).
  Não precisa de build nem de framework.
