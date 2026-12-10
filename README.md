# Calistenia Militar 30 + Futebol — V2.1

PWA instalável no Android pelo Chrome. Funciona offline após o primeiro carregamento e mantém os registros no armazenamento local do aparelho.

## Publicação no GitHub Pages
1. Extraia o ZIP.
2. Envie os arquivos de dentro da pasta `cm30build` para a raiz do repositório GitHub (substituindo os arquivos antigos).
3. Aguarde o GitHub Pages publicar e abra o endereço do aplicativo.
4. No Android/Chrome, atualize a página. Se a versão antiga persistir, feche a aba, abra novamente e limpe os dados/cache do site apenas se necessário.

## O que há de novo
- Sessões de treino em casa com **mínimo de 15 minutos em todos os 30 dias programados**.
- Nos dias 7, 14, 21 e 28, a sessão de 15 minutos é de recuperação leve; não é treino de força.
- Área **Futebol** para estudo tático e etapas educativas de retorno progressivo, com registro de evolução.
- Diário de futebol salvo no aparelho.
- Migração automática dos dados locais da V1 quando disponíveis.
- Mantidos cronômetro, calendário, registros físicos e exportação JSON.

## Estrutura das sessões
- Dias de treino: aquecimento leve, circuito de membros superiores/controle confortável do tronco em três voltas, pausas e desaceleração (aproximadamente 17 minutos).
- Dias de recuperação: 15 minutos de respiração e mobilidade leve, sem carga.
- A sessão física foi mantida sem corrida, saltos, avanços ou exercícios dinâmicos de pernas nesta versão.

## Segurança
O aplicativo não substitui avaliação médica ou fisioterapêutica. Considerando o histórico informado de dor no tendão de Aquiles e dor lombar irradiada, esta versão evita impacto e carga de pernas. Faça somente movimentos confortáveis, sem dor ou piora durante/depois. Antes de retomar treino de pernas, corrida, saltos, arrancadas, cortes ou futebol, procure avaliação presencial e siga a progressão indicada pelo profissional. O checklist de retorno é educativo, não um teste médico. Interrompa a atividade diante de dor aguda, tontura ou piora dos sintomas; fraqueza progressiva, dormência na região íntima ou alterações urinárias/intestinais exigem atendimento urgente.

## Arquivos
- `index.html` — interface
- `style.css` — visual
- `app.js` — lógica e armazenamento local
- `manifest.json` — instalação PWA
- `sw.js` — cache offline
- `icon.svg` — ícone
