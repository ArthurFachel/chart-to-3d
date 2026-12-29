# Gráficos 2D em 3D: projeto

Data: 2026-12-29. Status: aprovado por Arthur, com três mudanças: visual feito pelo agente designer, repositório publicado no GitHub e gráficos de linhas na primeira versão.

"Arthur" indica o que ele disse ou aprovou. "Proposta" indica escolha minha, que ele pode mudar.

## Intenção

Arthur quer apontar o programa para uma pasta de imagens de gráficos (barras, matrizes e linhas), ver cada um em 3D e analisar melhor: passar feature por feature, ocultar barras e desenhar por cima. Ele usa sozinho e compartilha com amigos.

Uma leitura errada que parece certa é o pior resultado possível, porque a análise é feita em cima dela.

## Objetivos

1. Abrir uma pasta e listar as imagens. (Arthur)
2. Ler nomes e valores da própria imagem, no PC, sem internet nem serviço pago. (Arthur, opção 1)
3. Mostrar a leitura sobre a imagem original e permitir correção antes do 3D. (Arthur, mockup aprovado)
4. Mostrar em 3D no layout B, com textos pequenos e nomes longos encurtados. (Arthur, mockup aprovado)
5. Isolar ou ocultar features, ocultar uma barra, desenhar. (Arthur)
6. Compartilhar com amigos (Arthur) por um arquivo HTML interativo ou uma imagem PNG (Proposta apresentada, sem objeção).

## Fora do escopo

- Pontos (PCA, t-SNE, resíduos, SHAP) e distribuição (boxplot, violino): ficam para as próximas versões, nessa ordem. (Arthur)
- Pizza, árvores de decisão, diagramas de redes e imagens que já são 3D.
- Em todos esses casos, o programa avisa que não lê o tipo.
- Calcular loss landscape: exige os pesos do modelo. A imagem de referência vale só pelo visual.
- Abrir CSV como fonte, usar IA paga, hospedar na internet, contas de usuário, versão para celular do programa.

## O que seria um fracasso

- Mostrar valor duvidoso sem avisar.
- Alterar, mover ou criar arquivos na pasta de imagens.
- Uma superfície ligar barras de categorias ou curvas diferentes, sugerindo valores que não existem.
- O amigo precisar instalar algo ou ter internet para abrir o arquivo.
- Texto grande cobrindo o gráfico.

## Restrições

- Windows 11, navegador atual. O servidor atende só em 127.0.0.1.
- Python 3.11 ou mais novo.
- Imagens de entrada: PNG e JPG. (Proposta)
- Arthur não tem exemplos da pasta real. A primeira versão mira figuras nítidas geradas por programa, com fundo claro ou escuro, e prints de tela delas. Foto de tela ou de papel fica fora: o programa abre na marcação manual. (Proposta)
- Matrizes de até 50 x 50. Acima de 20 linhas ou colunas, o 3D mostra só parte dos nomes, e a lista rola. (Proposta)

## Abordagens consideradas

1. **Medição de pixels + leitura de texto local. Escolhida por Arthur.** Grátis, offline e rastreável. Exige mais correção em imagens ruins ou barras empilhadas.
2. **Modelo de IA com visão.** Lida melhor com imagens bagunçadas, mas pode errar com cara de certo, tem custo e envia a imagem para fora.
3. **Marcação manual.** Funciona com quase tudo, mas cansa em uma pasta cheia. Entra como saída quando a leitura automática falha.

## Como funciona

### 1. Pasta
- A pasta é escolhida na primeira abertura e pode ser trocada na tela. O programa lembra a última. Lê só o primeiro nível, sem subpastas. (Proposta)
- Miniaturas embaixo, como no mockup, com o estado: não lido, conferir, conferido, não suportado.
- Imagem com vários gráficos: o programa sugere os recortes e Arthur escolhe qual abrir. Ele pode desenhar o recorte se a sugestão falhar. Cada recorte guarda a própria leitura.

### 2. Leitura
Barras:
- Verticais e horizontais; simples, agrupadas e sobrepostas a partir da mesma base (`growth.png`). Cada cor da legenda é uma série.
- Uma cor clara no último período pode ser a mesma série com destaque (2026 em `growth.png`). Na dúvida, marca para conferir em vez de criar outra série em silêncio.
- Uma linha por cima das barras é ignorada, com aviso, e não conta como borda da barra.
- Valor pelo eixo. Sem eixo, pelo número escrito na barra (`overview.png`). Com os dois, compara; se discordarem, marca para conferir.
- Sobrepostas e empilhadas podem ser idênticas na imagem. Quando há cores encostadas na mesma barra, o programa pergunta uma vez por gráfico qual é o caso, mostrando o valor que cada opção daria, e só abre o 3D depois da resposta. (Proposta)
- Barras de erro e barras negativas: não lidas na primeira versão; se detectadas, avisa. (Proposta)

Matriz:
- O número escrito na célula vale e aparece com a precisão da imagem (47%, não 46,8%). Se houver escala, a cor serve de conferência: discordância marca para conferir. É o caso de `benchmarks.png`, painel esquerdo.
- Sem número, lê pela cor comparada com a escala ao lado.
- Escala que não começa em zero (70 a 95, por exemplo): a base do 3D é o mínimo da escala, com esse valor escrito no eixo. Com negativos (-1 a 1), a base é o zero e os valores negativos descem. (Proposta)
- Sem número e sem escala, Arthur informa o mínimo e o máximo.
- Célula vazia ou mascarada fica sem valor, nunca zero. No 3D, vira um buraco.

Linhas: (Proposta, exceto onde indicado)
- Cada cor da legenda é uma curva. Também lê linha tracejada. Até 12 curvas.
- Com marcadores, os valores são os dos marcadores. Sem marcadores, a curva é medida ao longo do eixo e guardada com até 200 pontos; a tabela mostra os valores nas marcas do eixo x, o mínimo, o máximo e o último.
- Cada curva tem os próprios valores de x, porque em ROC e precisão-recall eles não são iguais.
- Eixos lineares ou logarítmicos nos dois sentidos, comuns em loss e learning rate. O 3D mantém a escala da imagem.
- Trecho coberto por outra curva: marca para conferir. Trecho sem linha fica vazio e não é ligado.
- Curvas da mesma cor que se cruzam: marca todas para conferir.
- Faixa sombreada em volta da curva e segundo eixo y: não lidos na primeira versão; se detectados, avisa.

Dúvida: cada valor guarda de onde veio (eixo, número escrito, cor ou manual) e por que está em dúvida. Marca quando a leitura de texto é fraca, as marcas do eixo não são regulares, a borda está encoberta, a barra tem menos de 3 pixels de altura, a cor está longe da escala ou duas fontes discordam. Eixo logarítmico em barras é tratado como não regular e pede conferência. (Proposta)

### 3. Conferência
Fluxo aprovado em mockup. O visual final está em `docs/design/`.
- Valores sobre a imagem, tabela ao lado e ligação entre os dois por clique. Dúvidas em amarelo, com botão que leva à próxima.
- "Ajustar eixo": duas linhas arrastáveis, com o número de cada uma editável; os valores não editados à mão são recalculados.
- Também dá para corrigir nomes, séries e tipo do gráfico, e adicionar ou apagar uma barra, célula, curva ou ponto. (Proposta)
- Se nada for reconhecido, abre na marcação manual: dois pontos do eixo e o topo de cada barra, os cantos e o número de linhas e colunas da matriz, ou dois pontos de cada eixo e os pontos de cada curva.
- Dá para ir ao 3D com dúvidas pendentes; elas continuam marcadas lá e no arquivo exportado. (Proposta)

### 4. Visualização 3D
Layout B aprovado em mockup. O visual final está em `docs/design/`.

```
+--------------------------------------------------------------+
| Título        [blocos][desenhar][original][centralizar] valor|
| Anterior Próxima Todas                                       |
| CN   Ocultar              gráfico 3D                 escala  |
| US   Ocultar                                                 |
|--------------------------------------------------------------|
| [miniatura] [miniatura] [miniatura]                          |
+--------------------------------------------------------------+
```

- Fundo preto, grade branca fina, cores do azul ao quase branco pelo valor e escala ao lado. Cores e medidas em `docs/design/tokens.css`.
- Barras: categoria em um eixo, série em outro, valor na altura. Nunca viram superfície.
- Matriz: abre em superfície e alterna para blocos. A superfície passa exatamente pelos valores das células, interpola só entre vizinhas visíveis e não atravessa linha oculta nem célula vazia.
- Linhas: uma fita por curva, uma atrás da outra, com x em um eixo e o valor na altura. Um ponto marca cada valor lido de marcador. As fitas nunca são ligadas entre si. (Proposta aceita por Arthur: "uma fita por curva")
- "Feature" é a categoria nas barras, a linha na matriz e a curva nas linhas. Séries (nas barras) e colunas (na matriz) também podem ser ocultadas. (Proposta)
- Clicar no nome isola; Anterior e Próxima percorrem; Todas restaura tudo.
- Clicar em um ponto mostra o valor exato, a origem e permite ocultar aquela barra ou bloco.
- A escala de altura não muda ao ocultar itens, para a comparação continuar válida. (Proposta)
- Nomes com mais de 13 caracteres são encurtados no 3D; o nome completo aparece na lista ao passar o mouse e no quadro do valor.
- "Ver original" mostra o recorte 2D ao lado.

### 5. Desenho
- O traço gruda no gráfico e gira junto. Uma cor (laranja com contorno preto), desfazer e limpar. (Proposta)
- O laranja não existe na escala de cores e aparece sobre qualquer valor. Como a matriz com traço pode lembrar uma trajetória de treino, título e eixos ficam sempre visíveis, inclusive no PNG. (Proposta)
- Desenhar e girar são modos separados, como no mockup.
- Superfície e blocos guardam desenhos separados, porque as alturas são diferentes. O traço some enquanto a parte em que foi feito está oculta e volta com ela. (Proposta)
- Se um valor for corrigido depois, o desenho daquele gráfico é mantido, com aviso de que pode estar fora do lugar. (Proposta)

### 6. Salvar
- Leituras, correções, itens ocultos e desenhos são salvos sozinhos na pasta de dados do programa, fora da pasta de imagens.
- O vínculo é pelo conteúdo da imagem: renomear mantém o trabalho; uma imagem alterada é lida de novo e a versão anterior não é apagada. (Proposta)

### 7. Compartilhar
- **HTML:** para PC (Arthur). Um arquivo por gráfico, com tudo embutido, que abre sem internet. O amigo gira, isola, oculta, clica nos valores e vê os desenhos. Não edita valores nem salva.
- Abre no ponto de vista e com os itens ocultos do momento da exportação; "Todas" mostra o resto. Os dados ocultos vão no arquivo, e a tela de exportação avisa disso. (Proposta)
- O recorte original vai junto por padrão, com opção de tirar. (Proposta)
- **PNG:** a vista atual, sem os botões. Serve para quem estiver no celular.
- A exportação é um download comum. O programa não envia nada a ninguém.

## Como será feito (Proposta)

- Python 3.11, FastAPI, OpenCV e RapidOCR na leitura; Three.js no 3D, servido localmente, sem CDN.
- RapidOCR precisa funcionar com a rede desligada depois da instalação. Verificar primeiro; a alternativa é o OCR do Windows, já presente em pt-BR.
- Leitura, armazenamento, servidor e visualizador separados. O HTML exportado usa o mesmo visualizador do programa, sem segunda implementação.
- Configuração fora do código, testes com pytest, lint com ruff, versões fixadas.
- Repositório `chart-to-3d`, público no GitHub. (Arthur pediu para criar e publicar; o nome é proposta)
- O visual de todas as telas é do agente designer (Arthur). A implementação segue `docs/design/` e não redesenha.
- Abre com um comando ou atalho, que inicia o servidor e o navegador.

## Como saber que está pronto

Figuras do repositório público `ArthurFachel/cl-bibliometrics` (`figures/`), comparadas com as tabelas em `results/`. As tabelas servem só de gabarito nos testes; o programa não as lê.

| Figura | O que precisa acontecer |
|---|---|
| `countries.png`, esquerda | 24 barras em 3 séries |
| `growth.png` | pergunta se é sobreposta ou empilhada; duas séries, linha ignorada |
| `overview.png`, esquerda | 9 barras lidas pelos números escritos |
| `benchmarks.png`, esquerda | matriz 8 x 9 lida pelos números, conferida pela cor |
| `drivers.png`, esquerda | barras lidas ou marcadas para conferir |
| `subareas.png`, dois painéis | 6 curvas de 12 pontos em cada um |
| `countries.png`, direita | 4 curvas de 9 pontos |
| `drivers.png`, direita | 3 curvas de 6 pontos |

- Metas: erro de até 1% da faixa do eixo nas barras e linhas, até 3% da escala na matriz por cor, e número escrito lido igual. (Proposta)
- Todo valor fora da meta precisa estar marcado para conferir. Este é o critério mais importante.
- Marcar tudo não vale como acerto: no máximo 10% dos valores marcados em `countries.png`, `overview.png` e `benchmarks.png`, e 30% em `growth.png`, `drivers.png` e `subareas.png`, onde várias curvas coincidem. (Proposta)
- Em barras pequenas, erro acima de 20% do próprio valor também fica fora da meta, mesmo dentro de 1% do eixo. (Proposta)
- Também testar figuras geradas com valores conhecidos: matriz sem números (leitura pela cor), matriz de -1 a 1, matriz triangular com células vazias, matriz 50 x 50, barras verticais agrupadas, curva de loss com ruído e sem marcadores, eixo logarítmico, ROC, linha tracejada, dispersão (deve avisar que não lê), fundo escuro, print reduzido, JPG comprimido. Assim o programa não fica ajustado só a estas seis figuras.
- O HTML exportado abre por duplo clique com a rede desligada.
- A pasta de imagens fica idêntica depois do uso.

Já medido: em `countries.png`, medindo os pixels com cores, posições das barras e números do eixo informados à mão, o maior erro nas 24 barras foi de 0,03 ponto percentual. Isso mostra que a medição é viável; não testa a detecção automática nem a leitura de texto. Do mesmo modo, nas quatro linhas do painel direito (36 pontos), o maior erro foi de 0,19 ponto percentual.

## Riscos

- Sem exemplos da pasta real, a leitura pode falhar em estilos não previstos.
- A detecção automática é a parte mais incerta. Conferência e marcação manual garantem que o gráfico ainda possa ser aberto.
- Perspectiva 3D distorce alturas e uma barra pode esconder outra. Valor exato ao clicar, isolar e ver o original reduzem isso.

## Fica com quem construir

Algoritmos de detecção, formato dos dados salvos, nomes internos, e o nome do programa. As telas menores (escolha de pasta, recorte, exportação) ficam com o designer.
