# Vozes da Terra — Observatório de Racismo Ambiental

## Sobre
- Tema: Racismo Ambiental e Justiça Climática no Brasil
- Público: Estudantes, educadores, pesquisadores, lideranças comunitárias e cidadãos interessados em compreender a desigualdade socioambiental brasileira
- Objetivo: Explicar o conceito e a origem do racismo ambiental, apresentar seis frentes reais de impacto em territórios urbanos e rurais do Brasil com recursos interativos de consulta e oferecer um canal de participação e envio de relatos comunitários.

## Planejamento
- Esboço do layout: docs/esboco.jpg
- Paleta: #1E4D3B (principal), #B84A27 (secundária), #F7F4EE (fundo), #1F2421 (texto)
- Tipografia: títulos em Merriweather (fallback Georgia, serif); textos em Plus Jakarta Sans (fallback system-ui, sans-serif)
- Visual: CSS puro, porque permite construir uma identidade editorial própria com CSS Grid e Flexbox, mantendo o site leve e 100% funcional mesmo sem acesso à internet.

## Tecnologias
HTML5 semântico, CSS3 puro (Grid, Flexbox e media queries mobile-first) e JavaScript (ES6+ com manipulação do DOM).

## Funcionalidades em JavaScript (e onde testar)
1. Validação do formulário: seção Participar (`#participar`), clique em "Enviar relato" com campos vazios, só espaços ou e-mail inválido (ex.: `texto-sem-arroba`) para ver as mensagens amigáveis ao lado de cada campo, sem uso de `alert()`.
2. Mensagem de agradecimento com o nome: seção Participar (`#participar`), preencha todos os campos obrigatórios corretamente e envie para visualizar a confirmação personalizada com o nome digitado e a limpeza automática do formulário.
3. Busca em tempo real e filtro por categoria: seção Territórios e Impactos (`#casos`), digite termos no campo de busca (ex.: `água`, `mineração`, `calor`) ou clique nos botões de categoria (`Todos`, `Urbano`, `Clima`, `Indústria`, `Território`) para filtrar os cards e acompanhar o contador dinâmico.
4. Botões "Ver mais / Ver menos" nos cards: seção Territórios e Impactos (`#casos`), clique em "Ver mais" em qualquer card para revelar o contexto complementar e em "Ver menos" para recolher.
5. Contador de caracteres no campo de mensagem: seção Participar (`#participar`), digite no campo "Mensagem ou relato" para ver a contagem atualizada em tempo real até 500 caracteres.
6. Acordeão de conceitos-chave: seção O que é (`#conceito`), clique nas perguntas para expandir e recolher as definições de zonas de sacrifício, justiça climática e Convenção 169 da OIT.
7. Botão "Voltar ao topo" e menu mobile responsivo: role a página para baixo (mais de 350px) para fazer aparecer o botão flutuante "↑ Topo" no canto inferior direito; em telas estreitas (375px), use o botão de menu no cabeçalho para abrir e fechar a navegação.

## Como abrir
Descompacte o arquivo `.zip` em uma pasta local e abra o arquivo `index.html` diretamente no navegador (Chrome, Edge ou Firefox).

## Créditos e apoio
- Imagens: ilustrações documentais originais geradas com apoio de IA especificamente para este projeto e otimizadas localmente em formato JPG (`1200px` para o banner principal e `600px` para os cards, todas abaixo de 300 KB):
  - `img/hero-territorio.jpg` (banner principal — contraste socioambiental e resistência comunitária)
  - `img/conceito-cidade.jpg` (desigualdade urbana entre avenida arborizada e bairro periférico)
  - `img/caso-saneamento.jpg` (córrego urbano e falta de saneamento em periferia)
  - `img/caso-enchentes.jpg` (encosta vulnerável sob nuvens de chuva intensa)
  - `img/caso-mineracao.jpg` (rio afetado por rejeitos de mineração)
  - `img/caso-quilombola.jpg` (território quilombola com agrofloresta preservada)
  - `img/caso-calor.jpg` (ilha de calor em rua de concreto com pouca arborização)
  - `img/caso-residuos.jpg` (poluição industrial e descarte irregular próximo a bairro periférico)
  - `docs/esboco.jpg` (wireframe desktop e mobile produzido para o planejamento do layout)
- Fontes: Google Fonts — Merriweather e Plus Jakarta Sans (com fallback para fontes do sistema em uso offline).
- Referências conceituais e de dados: Dr. Benjamin Chavis (1981), Tania Pacheco, Selene Herculano, IBGE, Cemaden, ONU e Instituto Trata Brasil.
- Apoio usado: documentação MDN Web Docs (HTML semântico, CSS Grid/Flexbox, validação com Constraint Validation API) e assistente de IA utilizado para apoio na estruturação inicial do código, revisão de acessibilidade e geração das imagens temáticas, com todo o código revisado e compreendido integralmente.

## Links
- Perfil no GitHub: https://github.com/IllanSpala
