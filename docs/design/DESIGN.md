# chart-to-3d: design

Abra `prototype.html` no navegador. A barra marrom no topo troca de tela e não faz parte do produto; `prototype.html?clean#matriz` abre sem ela e sem animação. O protótipo busca o Three.js 0.170 por CDN. O programa e o arquivo exportado devem levar tudo embutido. Valores de cor, tipo, espaço e movimento ficam em `tokens.css`.

Onde este documento e o projeto aprovado divergem em aparência, vale este. Muda: escala roxo-amarelo, traço rosa e ponto branco.

**Atualização: linhas.** Gráficos de linhas entraram na primeira versão. As telas de barras e matriz não mudaram; veja a seção Linhas.

**Atualização: cores do gráfico e Validar todas.** Pedidos do Arthur depois do design. Valem sobre o resto deste documento.

- O 3D abre com as cores da imagem: a da série em barras e curvas, a escala original em matrizes. O botão "Cores do gráfico" (P) alterna com a escala azul por valor. Com cor de série, a barra da escala fica cinza e só marca a altura.
- Aviso quando duas séries têm cores parecidas (distância Oklab abaixo de 0,06), quando uma cor some no preto (contraste abaixo de 1,8; 1,2 em matriz) ou quando a escala repete cores. Traz o botão "Usar cores por valor". Não simula daltonismo.
- "Validar todas", na faixa de imagens, lê e aceita tudo sem mostrar. A miniatura diz "Aceito sem conferir", o cartão do valor diz a origem e "aceito sem conferir", e a conferência tem "Rever".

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

## Linhas

**Fita.** Uma por curva, com x em um eixo, a curva em outro e o valor na altura. Nada liga uma fita a outra.

| Medida | Valor |
|---|---|
| Caixa | 13 unidades em x, qualquer que seja o número de pontos |
| Distância entre curvas | 9 / número de curvas, entre 0,9 e 1,6 |
| Meia largura da fita | distância x 0,28 (`--ribbon-half`), até 0,42 |
| Meia largura, curva longa sem marcador | distância x 0,15 (`--ribbon-half-long`) |
| Espessura | 0,1, para baixo. O topo é o valor exato |

- Cor pela altura, com a mesma escala. Topo com a cor exata, frente a 84%, embaixo a 66%.
- Contorno preto de 0,035 em volta, porque fitas próximas têm cores parecidas. Em curva longa, só dos lados.
- Um ponto branco e preto marca cada valor lido de marcador. Curva sem marcador não tem pontos.
- Entre dois valores, a fita vai reta na altura, como a linha da imagem. Em eixo log, isso é reto no log, não no valor.
- Valor vazio corta a fita. Um ponto sozinho vira um pedaço curto.
- O piso fica 0,12 abaixo do zero, para a grade não riscar fitas de valor zero.

**Ordem.** A curva mais alta em média fica atrás e a mais baixa na frente, para nenhuma esconder a outra. A lista e as teclas J e K seguem essa ordem. A tabela segue a legenda da imagem. Corrigir um valor não muda a ordem.

**Quem é quem.** A cor da fita é o valor, então a cor da legenda aparece só como um quadrado de 8 px ao lado do nome, na lista e na tabela. O nome fica no começo da fita.

**Régua.** Além do valor no eixo, uma linha desce até o piso e escreve o x na borda da frente. O número do eixo que ficaria embaixo dela some.

**Eixo log.** O 3D mantém a escala da imagem. As paredes têm uma linha por década e linhas fracas (`--grid-minor`) de 2 a 9. "escala log" aparece acima da escala de cores, também no PNG. A caixa começa na menor década, não no zero. A cor segue a altura, ou seja, o log do valor.

**Muitas curvas.** Até 12, todas aparecem com nome. Isolar é o caminho para ler uma só. Na tabela, a partir de 7 curvas as colunas têm 72 px, rolam para o lado e o x fica fixo.

**Conferência**
- Escolher um valor destaca a curva inteira: a leitura aparece em preto fino sobre a imagem, com os números dessa curva. Se o preto sair da linha original, a leitura está errada.
- Um valor editado aparece na altura nova, então o erro de digitação fica visível.
- Pontos de várias curvas no mesmo lugar: cada clique passa para a curva seguinte.
- Curva longa: a tabela mostra os valores nas marcas do eixo x, o mínimo, o máximo e o último, com o x de cada um. Os três últimos são botões que levam ao ponto. Ao reduzir para 200 pontos, guarde sempre o mínimo e o máximo.
- Curva longa coberta por outra: o trecho inteiro é uma dúvida só, com uma faixa amarela na imagem. "Confirmar" e "Apagar trecho" valem para ele todo.
- Curvas com x diferentes (ROC, precisão-recall): a tabela mostra uma curva por vez, com colunas x e valor, e um campo "Curva" acima dela.
- "Ajustar eixo" mostra duas linhas em cada eixo e a escala de cada um: Linear ou Logarítmica.

**Marcação manual.** Dois pontos de cada eixo, depois os pontos da curva escolhida na lista. A ordem dos cliques não importa; os pontos são ligados pelo x. "Concluir" libera com uma curva de dois pontos.

**x.** Escrito sem ponto de milhar, porque pode ser ano. O nome do eixo, quando existe, vem antes: "step 6000".

## Tipografia e ícones

- **B612** (400 e 700), criada para telas de cabine de avião: algarismos difíceis de confundir em tamanho pequeno. Licença SIL OFL 1.1, que permite embutir. Dois WOFF2 em `assets/fonts/`, 34 KB no total. No HTML exportado, embuta em base64 junto com o aviso da licença.
- O subconjunto é latino. Para nomes com outros alfabetos entra a fonte do sistema.
- 11 px para eixo e estado, 12 px para a interface, 13 px para título do gráfico, 16 px para valor escolhido, 21 px só em telas sem gráfico.
- No 3D, o texto tem 11 px fixos e não cresce ao aproximar. Desenhe os nomes depois que a fonte carregar.
- Ícones **Lucide** 1.96, licença ISC, em SVG no próprio arquivo: 16 px, traço 1,75.
- Three.js: licença MIT.
- Figuras de `assets/`: repositório público `cl-bibliometrics`, licença MIT. **`loss.png` e `scatter.png` são sintéticas**, feitas para este protótipo: os números não vêm de nenhum treino ou modelo.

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
| Miniatura | 148 px; encolhe até 132 antes de a faixa rolar |
| Painel da conferência | 380 px em barras e até 3 curvas, 520 px com 4 curvas ou mais, 600 px em matriz |
| Diálogo | 560 px |

Abaixo de 1180 px, os botões da barra superior mostram só o ícone, com dica e nome acessível.

**Câmera.** Campo de visão de 30°. "Centralizar" enquadra a caixa dos eixos no espaço livre entre lista, cartão e faixa. Só a faixa de imagens rola para o lado; a página nunca alarga, mesmo com muitas miniaturas. A câmera começa à esquerda; se a primeira metade das colunas for em média 25% mais alta que a segunda, começa à direita, para as barras altas não taparem o resto. Ocultar itens não move a câmera nem muda a escala.

**Nomes no 3D.** Mais de 13 caracteres: 12 e reticências. Se dois nomes ficarem iguais, guarde o fim: "model…riant 1". Se os nomes colarem, mostre um a cada dois, três e assim por diante. É o que resolve matrizes grandes.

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
| Ponto na imagem | hover (anel preto), conferir (anel tracejado), escolhido (anel grosso e etiqueta), editado (anel laranja) |
| Ponto ou trecho em dúvida no 3D | bordas da fita em amarelo até o meio do caminho para o vizinho, e um triângulo |

- Na imagem, a etiqueta só aparece se não cobrir outra. A ordem é: escolhida, dúvida, resto. O valor segue na tabela.
- Quando o número já está impresso na imagem, só valores escolhidos, editados ou em dúvida ganham etiqueta, acima do número.
- Na superfície, um trecho sem vizinhos vira fita estreita. Um ponto sozinho vira um quadrado pequeno.
- O traço se divide ao passar por um vão entre barras ou de uma curva para outra. Nunca liga duas partes pelo ar.
- Número digitado vale inteiro ou não vale: "12,57,1" fica com borda vermelha e o valor anterior continua.
- "Ver em 3D" fica desabilitado durante a marcação manual.

## Movimento

- Ao abrir o 3D, o gráfico sobe do plano em 700 ms. É a única animação sem clique. Régua, dúvidas e traços aparecem no fim.
- Câmera ao centralizar: 320 ms. Diálogo: 220 ms. Hover: 120 ms.
- Com `prefers-reduced-motion`, tudo é imediato.

## Textos exatos

Botões, dicas e nomes acessíveis estão em `prototype.html`. Mensagens:

| Situação | Texto |
|---|---|
| Primeira abertura | Veja seus gráficos de barras, linhas e matrizes em 3D / Escolha a pasta onde estão as imagens. O programa lê PNG e JPG do primeiro nível, sem entrar em subpastas. |
| Garantia | As imagens não são alteradas e nada sai deste computador. |
| Pasta vazia | Esta pasta não tem PNG nem JPG / A pasta “{nome}” foi aberta, mas não há imagens no primeiro nível. Subpastas não são lidas. Escolha a pasta em que as imagens estão. |
| Caminho errado | Esta pasta não existe. Confira o caminho ou use “Escolher pasta”. |
| Recorte | Clique no gráfico que você quer abrir. Se o contorno estiver errado, desenhe o seu. |
| Desenhar recorte | Arraste sobre a imagem para marcar um gráfico. Puxe os cantos para ajustar. |
| Recorte sem suporte | Este gráfico é de dispersão. O programa lê barras, linhas e matrizes. |
| Lendo barras | Achar as barras / Ler nomes e números / Medir pelo eixo |
| Lendo matriz | Achar as células / Ler nomes e números / Comparar com a escala de cores |
| Lendo linhas | Achar as curvas / Ler nomes e números / Medir pelos dois eixos |
| Falha na leitura | Não deu para ler este gráfico / O programa não achou as marcas do eixo, então não sabe quanto vale cada barra. (Em linhas: "cada ponto".) |
| Falha, saída | Você pode marcar dois pontos do eixo e o topo de cada barra. Leva cerca de um clique por barra. |
| Falha em linhas, saída | Você pode marcar dois pontos de cada eixo e os pontos de cada curva. |
| Sem suporte | Este é um gráfico de dispersão / O programa lê barras, linhas e matrizes. Dispersão, boxplot, pizza e imagens que já são 3D ficam de fora. / Se houver barras, linhas ou uma matriz nesta imagem, desenhe um recorte em volta. |
| Pergunta | As cores da mesma barra se somam? / Não, estão sobrepostas / Sim, estão empilhadas |
| Dúvidas | {n} valores para conferir / 1 valor para conferir / Nada para conferir. Em curva longa: {n} trechos, 1 trecho |
| Ajustar eixo | Arraste cada linha até um número do eixo e escreva esse número aqui. Os valores que você editou à mão não mudam. |
| Eixo log inválido | Eixo logarítmico não pode ter zero nem número negativo. Troque o número da linha 1. |
| Manual, linhas | Arraste as linhas até dois números de cada eixo. / Clique nos pontos de {curva}, em qualquer ordem. O programa liga os pontos pelo x. |
| Escala log | escala log |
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
- O ponto está coberto pela curva “{curva}”.
- A curva está coberta por “{curva}” de {x} a {x}.
- Duas curvas da mesma cor se cruzam.

Traço depois de correção: "Este valor mudou depois do desenho. O traço pode estar fora do lugar." Use a faixa de aviso do diálogo de exportar, no lugar da barra de desenho.

Barras de erro ou negativas: "Este gráfico tem {barras de erro / barras negativas}, que o programa ainda não lê. Confira os valores." Use a mesma faixa, acima da tabela.

Faixa sombreada ou segundo eixo y: "Este gráfico tem {faixa sombreada / segundo eixo y}, que o programa ainda não lê. Confira os valores." Mesma faixa.

Números em português: vírgula decimal e ponto de milhar. Título e nomes do gráfico ficam como estão na imagem.

## Atalhos

| Tecla | Ação | Tecla | Ação |
|---|---|---|---|
| J, K | Anterior, próxima | N | Próxima dúvida |
| T | Mostrar todas | Enter | Confirmar valor |
| Setas | Mudar o valor escolhido; em linhas, cima e baixo trocam de curva | X | Ajustar eixo |
| Shift + setas | Girar | M | Marcar à mão |
| + e - | Aproximar, afastar | PgUp, PgDn | Trocar de imagem |
| H | Ocultar barra, bloco ou curva | G | Recolher imagens |
| V | Superfície ou blocos | E | Exportar |
| D | Desenhar ou girar | O | Ver original |
| Ctrl + Z | Desfazer traço | C | Centralizar |
| Espaço (segurar) | Girar durante o desenho | Esc | Sair do desenho, desmarcar, fechar |
| ? | Lista de atalhos | Home, End | Primeiro, último ponto da curva |

Atalhos de uma letra não funcionam dentro de campos. As linhas do eixo aceitam setas: 0,5 px, ou 5 px com Shift. No visualizador do amigo não existem D, E, G, M, N, X nem PgUp e PgDn, e a lista de atalhos deve omiti-los.

## Suposições

- "Escolher pasta" abre a janela do Windows pelo servidor local. O campo de caminho é a alternativa.
- Sem símbolo de marca: o nome do programa ainda não está decidido. A primeira tela usa só o texto.
- Só tema escuro. A imagem original fica no fundo dela.
- O máximo do eixo no 3D é escolhido pelo programa, logo acima do maior valor, e não muda ao ocultar.
- A dúvida em SG 2023-2026 (`countries.png`) é ilustrativa. As de `growth.png` seguem as regras do projeto. As 9 de `subareas.png` são os pontos totalmente cobertos por outra curva na imagem, 12,5% dos 72.
- Ponto parcialmente coberto não é dúvida se o centro ainda dá para medir. Quem implementa define o limite com os testes.

## Limites do protótipo

- Não lê imagem, não abre pasta, não salva e não gera o HTML. O PNG é gerado de verdade.
- Trocar o tipo só tem efeito entre sobrepostas e empilhadas. "Concluir" e "Ler a matriz" usam os valores de exemplo.
- Valores negativos, matriz 50 x 50, aviso de traço fora do lugar e aviso de barras de erro estão descritos aqui, mas não desenhados. O mesmo vale para a tabela de curvas com x diferentes, eixo x log no 3D, e avisos de faixa sombreada e segundo eixo y.
- Os outros painéis de linhas (`countries.png`, `drivers.png`, `overview.png`, `benchmarks.png` e o direito de `subareas.png`) aparecem no recorte, mas o protótipo não tem os valores deles.
- Corrigir o eixo recalcula a tabela, mas a caixa do 3D do protótipo continua com os limites originais.
