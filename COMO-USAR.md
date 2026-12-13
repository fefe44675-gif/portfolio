# Portfólio: como executar, editar e publicar

React, TypeScript, Vite, Tailwind CSS, Motion e Lucide.

## Executar localmente
Requer Node 20.19 ou superior.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # verifica os tipos e gera dist/
    npm run preview   # serve o build

## Editar o conteúdo
Todo o conteúdo está em `src/content/content.json`. Há duas formas de alterar.

**Pelo site (visual):**
1. Abra o endereço com `?editar` no final, por exemplo `http://localhost:5173/?editar`.
2. Clique em um texto para alterar. Use os botões para adicionar, mover e remover itens.
3. Em "Links e SEO", preencha e-mail, GitHub, LinkedIn, título e endereço do site.
4. Clique em "Baixar content.json" e substitua o arquivo em `src/content/`.
5. Faça commit e push; a Vercel publica a nova versão.

O modo de edição não grava nada no servidor. Outra pessoa que abrir `?editar` só altera a cópia do próprio navegador.

**Direto no arquivo:** edite o JSON e salve.

## Antes de publicar
- **E-mail:** está vazio. Enquanto não for preenchido, o botão e a linha de e-mail não aparecem.
- **Sigilo:** o material do PsClin não faz parte do site. Não o adicione ao repositório, que é público.
- **Imagem de compartilhamento:** `public/og.png` é fixa; troque o arquivo se mudar nome ou título.

## Publicar na Vercel
1. Envie os arquivos para o repositório `portfolio` no GitHub.
2. Em vercel.com, entre com o GitHub e use "Add New > Project" para importar o repositório.
3. A Vercel lê o `vercel.json` (Vite, `npm run build`, pasta `dist`). Clique em "Deploy".

## Domínio próprio
1. No projeto da Vercel, abra "Settings > Domains" e adicione o domínio.
2. No provedor do domínio, crie os registros DNS que a Vercel mostrar (normalmente A para o domínio raiz e CNAME para `www`).
3. Coloque o endereço em `meta.url` (campo "Endereço do site") e publique de novo.
