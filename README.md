# FocusFlow

Terceiro projeto do portfolio: um app autoral de produtividade com HUD propria e foco em UX.

## Direcao

- layout mais proximo de produto do que de landing
- navegaÃ§Ã£o lateral em formato HUD
- animaÃ§Ãµes em CSS com intenÃ§Ã£o visual
- componentes e templates reutilizÃ¡veis
- identidade visual distinta dos projetos anteriores

## Rotas

- `/` command center
- `/planner`
- `/rituals`
- `/insights`
- `/review`

## Como rodar

1. `npm install`
2. `npm run dev`
## Publicar no GitHub Pages

Este projeto esta preparado para GitHub Pages com export estatico do Next.js.

`ash
npm install
npm run build:static
`

Para publicar:

1. Envie o projeto para um repositorio no GitHub.
2. Garanta que a branch principal se chama main.
3. Em Settings > Pages, selecione GitHub Actions em Build and deployment.
4. Faca push para main.

O workflow .github/workflows/deploy.yml gera a pasta out/ e publica automaticamente.