# chart-to-3d: design

Abra `prototype.html` no navegador. A barra marrom no topo troca de tela e não faz parte do produto; `prototype.html?clean#matriz` abre sem ela e sem animação. O protótipo busca o Three.js 0.170 por CDN. O programa e o arquivo exportado devem levar tudo embutido. Valores de cor, tipo, espaço e movimento ficam em `tokens.css`.

Onde este documento e o projeto aprovado divergem em aparência, vale este. Muda: escala roxo-amarelo, traço rosa e ponto branco.

## Ideia central

O programa é um instrumento de leitura. Uma cor, um significado:

| Cor | Significa | Onde |
|---|---|---|
| Azul frio a quase branco | dado | só no 3D e na escala |
| Laranja `--hand` | o que a mão da pessoa fez | traço, linhas do eixo, recorte desenhado, marcas, valor editado |
| Amarelo `--doubt` | conferir | sempre com triângulo ou tracejado, nunca só a cor |
| Gelo `--accent` | ação principal ou item isolado | um botão cheio por tela |

**Régua.** Ao escolher um valor, linhas claras saem dele até as duas paredes, o número aparece no eixo e um entalhe marca a escala de cores. Substitui o ponto branco e ajuda a ler a altura apesar da perspectiva.

**Superfície honesta.** As linhas passam só pelas linhas e colunas reais da matriz, com um ponto em cada valor. O que está entre os pontos é interpolação. Nada de malha fina decorativa.

## Escala de cores do 3D

17 paradas, `--ramp-00` a `--ramp-16`, interpoladas em sRGB. Medido com CIEDE2000 e simulação de daltonismo (Machado 2009, severidade total):

| Visão | Passo entre paradas | Menor distância até o traço |
|---|---|---|
| Normal | 3,7 a 4,3 | 46 |
| Protanopia | 2,7 a 4,2 | 40 |
| Deuteranopia | 3,0 a 4,3 | 36 |
| Tritanopia | 2,6 a 4,4 | 55 |

- A luminosidade sempre cresce, nas quatro visões. A parada mais escura tem 3,0:1 sobre preto.
- Traço: núcleo `--hand` e contorno preto. Em qualquer ponto da escala, o núcleo ou o contorno tem pelo menos 3,0:1.
- Material sem luz. O topo da barra e a superfície têm a cor exata do valor. Laterais têm sombra fixa (84% e 66%), que não muda ao girar.
- A mesma escala vale com negativos, do mínimo ao máximo. O sinal aparece na posição, acima ou abaixo do plano do zero. Desenhe esse plano com a opacidade `--grid-wall`.
- Célula vazia é buraco, nunca a cor mais escura.

## Tipografia e ícones

- **B612** (400 e 700), criada para telas de cabine de avião: algarismos difíceis de confundir em tamanho pequeno. Licença SIL OFL 1.1, que permite embutir. Dois WOFF2 em `assets/fonts/`, 34 KB no total. No HTML exportado, embuta em base64 junto com o aviso da licença.
- O subconjunto é latino. Para nomes com outros alfabetos entra a fonte do sistema.
- 11 px para eixo e estado, 12 px para a interface, 13 px para título do gráfico, 16 px para valor escolhido, 21 px só em telas sem gráfico.
- No 3D, o texto tem 11 px fixos e não cresce ao aproximar. Desenhe os nomes depois que a fonte carregar.
- Ícones **Lucide** 1.96, licença ISC, em SVG no próprio arquivo: 16 px, traço 1,75.
- Three.js: licença MIT.
- Figuras de `assets/`: repositório público `cl-bibliometrics`, licença MIT.

## Medidas

| Componente | Medida |
|---|---|
| Botão e campo | 32 px de altura, raio 5 |
| Linha de lista e célula | 28 px |
| Com tela de toque | 44 px (`pointer: coarse`) |
| Barra superior | 56 px |
| Lista de itens | 216 px, a 16 px da borda |
| Cartão do valor | 208 px, no alto à direita |
| Escala de cores | 12 x 224 px, embaixo à direita |
| Original ao lado do 3D | 380 px |
| Faixa de imagens | 112 px; recolhida, 32 px |
| Miniatura | 148 px |
| Painel da conferência | 380 px em barras, 600 px em matriz |
| Diálogo | 560 px |

Abaixo de 1180 px, os botões da barra superior mostram só o ícone, com dica e nome acessível.

**Câmera.** Campo de visão de 30°. "Centralizar" enquadra a caixa dos eixos no espaço livre entre lista, cartão e faixa. Ela começa à esquerda; se a primeira metade das colunas for em média 25% mais alta que a segunda, começa à direita, para as barras altas não taparem o resto. Ocultar itens não move a câmera nem muda a escala.

**Nomes no 3D.** Mais de 13 caracteres: 12 e reticências. Se os nomes colarem, mostre um a cada dois, três e assim por diante. É o que resolve matrizes grandes.

## Estados

| Item | Estados |
|---|---|
| Botão | normal, hover `--raised-hover`, pressionado (desce 1 px), ligado `--pressed` com borda gelo, desabilitado só com contorno |
| Foco | contorno branco de 2 px, afastado 2 px |
| Miniatura | Não lido (círculo tracejado), N para conferir (triângulo e número), Conferido (visto), Sem suporte (proibido), atual (borda gelo) |
| Valor na tabela | normal, foco, conferir (tracejado amarelo), editado (laranja), inválido (borda vermelha), vazio |
| Barra na imagem | hover (contorno preto), conferir (tracejado), escolhida (contorno grosso e etiqueta), editada (contorno laranja) |
| Item da lista | visível, oculto (apagado e olho riscado), isolado (fundo gelo) |
| Barra em dúvida no 3D | arestas amarelas e triângulo acima, sempre visível |

- Na imagem, a etiqueta só aparece se não cobrir outra. A ordem é: escolhida, dúvida, resto. O valor segue na tabela.
- Quando o número já está impresso na imagem, só valores escolhidos, editados ou em dúvida ganham etiqueta, acima do número.
- Na superfície, um trecho sem vizinhos vira fita estreita. Um ponto sozinho vira um quadrado pequeno.
- O traço se divide ao passar por um vão entre barras. Nunca liga duas barras pelo ar.
- "Ver em 3D" fica desabilitado durante a marcação manual.

## Movimento

- Ao abrir o 3D, o gráfico sobe do plano em 700 ms. É a única animação sem clique. Régua, dúvidas e traços aparecem no fim.
- Câmera ao centralizar: 320 ms. Diálogo: 220 ms. Hover: 120 ms.
- Com `prefers-reduced-motion`, tudo é imediato.

## Textos exatos

Botões, dicas e nomes acessíveis estão em `prototype.html`. Mensagens:

| Situação | Texto |
|---|---|
| Primeira abertura | Veja seus gráficos de barras e matrizes em 3D / Escolha a pasta onde estão as imagens. O programa lê PNG e JPG do primeiro nível, sem entrar em subpastas. |
| Garantia | As imagens não são alteradas e nada sai deste computador. |
| Pasta vazia | Esta pasta não tem PNG nem JPG / A pasta “{nome}” foi aberta, mas não há imagens no primeiro nível. Subpastas não são lidas. Escolha a pasta em que as imagens estão. |
| Caminho errado | Esta pasta não existe. Confira o caminho ou use “Escolher pasta”. |
| Recorte | Clique no gráfico que você quer abrir. Se o contorno estiver errado, desenhe o seu. |
| Desenhar recorte | Arraste sobre a imagem para marcar um gráfico. Puxe os cantos para ajustar. |
| Recorte sem suporte | Este gráfico é de linhas. O programa lê barras e matrizes. |
| Lendo barras | Achar as barras / Ler nomes e números / Medir pelo eixo |
| Lendo matriz | Achar as células / Ler nomes e números / Comparar com a escala de cores |
| Falha na leitura | Não deu para ler este gráfico / O programa não achou as marcas do eixo, então não sabe quanto vale cada barra. |
| Falha, saída | Você pode marcar dois pontos do eixo e o topo de cada barra. Leva cerca de um clique por barra. |
| Sem suporte | Este é um gráfico de linhas / O programa lê barras e matrizes. Linhas, pizza, dispersão e imagens que já são 3D ficam de fora. |
| Pergunta | As cores da mesma barra se somam? / Não, estão sobrepostas / Sim, estão empilhadas |
| Dúvidas | {n} valores para conferir / 1 valor para conferir / Nada para conferir |
| Ajustar eixo | Arraste cada linha até um número do eixo e escreva esse número aqui. Os valores que você editou à mão não mudam. |
| Desenhar | Arraste sobre o gráfico. Segure Espaço para girar. |
| Exportar, ocultos | {n} itens estão ocultos, mas vão no arquivo. Quem abrir pode mostrar tudo em “Todas”. |
| Exportar, dúvidas | {n} valores ainda não foram conferidos e vão marcados no arquivo. |
| Visualizador | Arraste para girar, role para aproximar e clique em um valor para ver o número. |
| Sem 3D | Este navegador não conseguiu abrir o 3D. Atualize o navegador ou ative a aceleração de vídeo. |

Motivos de dúvida:
- O nome da barra foi lido com pouca certeza.
- O número foi lido com pouca certeza.
- As marcas do eixo não são regulares.
- A borda da barra está encoberta.
- A barra tem menos de 3 pixels de altura na imagem.
- A cor é diferente da cor da legenda.
- A cor está longe da escala.
- O número escrito e o eixo não batem.
- O número escrito e a cor não batem.

Traço depois de correção: "Este valor mudou depois do desenho. O traço pode estar fora do lugar." Use a faixa de aviso do diálogo de exportar, no lugar da barra de desenho.

Barras de erro ou negativas: "Este gráfico tem {barras de erro / barras negativas}, que o programa ainda não lê. Confira os valores." Use a mesma faixa, acima da tabela.

Números em português: vírgula decimal e ponto de milhar. Título e nomes do gráfico ficam como estão na imagem.

## Atalhos

| Tecla | Ação | Tecla | Ação |
|---|---|---|---|
| J, K | Anterior, próxima | N | Próxima dúvida |
| T | Mostrar todas | Enter | Confirmar valor |
| Setas | Mudar o valor escolhido | X | Ajustar eixo |
| Shift + setas | Girar | M | Marcar à mão |
| + e - | Aproximar, afastar | PgUp, PgDn | Trocar de imagem |
| H | Ocultar barra ou bloco | G | Recolher imagens |
| V | Superfície ou blocos | E | Exportar |
| D | Desenhar ou girar | O | Ver original |
| Ctrl + Z | Desfazer traço | C | Centralizar |
| Espaço (segurar) | Girar durante o desenho | Esc | Sair do desenho, desmarcar, fechar |
| ? | Lista de atalhos | | |

Atalhos de uma letra não funcionam dentro de campos. As linhas do eixo aceitam setas: 0,5 px, ou 5 px com Shift. No visualizador do amigo não existem D, E, G, M, N, X nem PgUp e PgDn, e a lista de atalhos deve omiti-los.

## Suposições

- "Escolher pasta" abre a janela do Windows pelo servidor local. O campo de caminho é a alternativa.
- Sem símbolo de marca: o nome do programa ainda não está decidido. A primeira tela usa só o texto.
- Só tema escuro. A imagem original fica no fundo dela.
- O máximo do eixo no 3D é escolhido pelo programa, logo acima do maior valor, e não muda ao ocultar.
- A dúvida em SG 2023-2026 (`countries.png`) é ilustrativa. As de `growth.png` seguem as regras do projeto.

## Limites do protótipo

- Não lê imagem, não abre pasta, não salva e não gera o HTML. O PNG é gerado de verdade.
- Trocar o tipo só tem efeito entre sobrepostas e empilhadas. "Concluir" e "Ler a matriz" usam os valores de exemplo.
- Valores negativos, matriz 50 x 50, aviso de traço fora do lugar e aviso de barras de erro estão descritos aqui, mas não desenhados.
