# chart-to-3d

Transforma imagens de gráficos (barras, matrizes e linhas) em gráficos 3D para girar, filtrar e desenhar por cima. Tudo roda no seu PC, sem internet.

![Matriz aberta em 3D](docs/images/matrix.png)

## O que ele faz

1. Abre uma pasta de imagens PNG e JPG e acha os gráficos de cada uma.
2. Lê nomes e valores da própria imagem.
3. Mostra a leitura sobre o gráfico original, para você corrigir. O que ele não leu com certeza fica em amarelo.
4. Abre em 3D com as cores do gráfico original, e avisa quando elas são difíceis de distinguir. Dá para passar item por item, isolar, ocultar e desenhar por cima.
5. Exporta um HTML interativo, que abre em outro PC sem instalar nada, ou uma imagem PNG.

As imagens da pasta nunca são alteradas. Correções e desenhos ficam em `%LOCALAPPDATA%\chart-to-3d`.

## Instalar

Precisa de Windows e de Python 3.11, 3.12 ou 3.13.

```powershell
git clone https://github.com/ArthurFachel/chart-to-3d
cd chart-to-3d
powershell -ExecutionPolicy Bypass -File scripts\install.ps1
```

O instalador cria um atalho na área de trabalho. Só a instalação usa a internet.

## Usar

Abra pelo atalho ou com `.venv\Scripts\python -m chart_to_3d`. O programa abre no navegador e se fecha sozinho uns 30 segundos depois que você fecha a aba. Aperte `?` para ver os atalhos de teclado.

Para não conferir imagem por imagem, use **Validar todas**: o programa lê a pasta inteira e aceita tudo, inclusive o que não leu com certeza. Nesse caso pode haver número errado sem aviso. Suas correções são mantidas, e **Valores > Rever** traz as dúvidas de volta.

Se a leitura falhar, use **Marcar à mão**: dois pontos do eixo e um clique por valor.

## O que ele lê

| Lê | Não lê |
|---|---|
| Barras verticais e horizontais, simples, agrupadas, sobrepostas e empilhadas | Barras de erro e barras negativas (avisa) |
| Matrizes até 50 x 50, com números escritos ou escala de cores | Dispersão, boxplot, violino, pizza |
| Até 12 curvas, com ou sem marcador, tracejadas, em eixo linear ou log | Faixa sombreada e segundo eixo y (avisa) |
| Figuras nítidas e prints, com fundo claro ou escuro | Foto de tela ou papel (marque à mão) |

## Quanto ele acerta

Medido em 9 gráficos reais do repositório [cl-bibliometrics](https://github.com/ArthurFachel/cl-bibliometrics) e em 44 variações de gráficos gerados com valores conhecidos: fundo claro, fundo escuro, metade do tamanho e JPG comprimido. **Em nenhum deles um valor saiu errado sem aviso.** A tabela completa está em [docs/results.md](docs/results.md).

"Errado" é passar de 1% da faixa do eixo em barras e linhas, de 3% da escala em matrizes lidas pela cor, ou qualquer diferença em número escrito.

Isso não garante o mesmo em outros estilos de gráfico. Limites conhecidos:

- Em curvas de cores claras, fundo escuro e JPG comprimido, cerca de 0,3% dos pontos podem sair até 6% errados sem aviso.
- Duas curvas da mesma cor que se cruzam ficam inteiras marcadas para conferir.
- Barras sobrepostas e empilhadas são iguais na imagem, então o programa pergunta qual é o caso.
- Matriz sem números e sem barra de cores é só uma estimativa pela claridade: tudo fica marcado para conferir.
- Se a escala de cores passa pela cor do fundo, uma célula vazia é igual a uma com aquele valor. Ela fica marcada para conferir.

## Desenvolver

```powershell
.venv\Scripts\python -m pip install -e .[dev]
cd web; npm ci; npm run build; npm test; cd ..
.venv\Scripts\python -m pytest
.venv\Scripts\python -m pytest tests/test_acceptance.py --results docs/results.md
```

Os testes de tela usam o Microsoft Edge, invisível. O resultado de `npm run build` fica no repositório, para quem usa não precisar de Node. Ajustes de leitura ficam em `configs/default.yaml`.

Projeto em [docs/superpowers/specs](docs/superpowers/specs/2026-12-29-chart-to-3d-design.md) e visual em [docs/design](docs/design/DESIGN.md).

## Licenças de terceiros

Three.js (MIT), Lucide (ISC) e a fonte B612 (SIL OFL 1.1). Os textos estão em `src/chart_to_3d/static/LICENSES.txt` e dentro de cada arquivo exportado.
