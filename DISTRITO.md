# Distrito Zero • Arena 02

[Entrar na cidade](https://lochesystem.github.io/crown-crash/?arena=2) · [Voltar ao cânion](https://lochesystem.github.io/crown-crash/?arena=1)

No menu inicial, escolha **Arena** para alternar entre Cânion e Distrito Zero. Treino livre usa a escolha atual. Em Jogar e Multiplayer, a arena também aparece nas regras. A sala usa a escolha do anfitrião. Cada cliente muda as colisões e o cenário antes da largada, sem encerrar a sessão VR.

O centro das avenidas segue uma grade de 64 metros. São 23 quadras, 9 elevações de asfalto, 28 pontos de coleta e 6 largadas no domo original. Os prédios já começam em ruínas. Não desabam durante a partida. Os volumes de colisão representam os blocos principais. Vergalhões e pedras pequenas são decorativos. As setas amarelas marcam as subidas mais longas. Para evitar os saltos, use uma avenida paralela.

## Geração e testes

Na raiz do repositório, com Python 3, NumPy e Pillow, execute `python tools/distrito/build.py`. O gerador cria o GLB de trabalho, o GLB compactado com gzip em distrito.bin, o mapa de asfalto distrito.webp e os volumes de colisão distrito.json. O navegador e o servidor usam a mesma malha. `blender -b -t 4 -P tools/distrito/blender.py` monta o arquivo editável com a textura empacotada. A iluminação do jogo é aplicada no navegador.

Execute `node district-test.mjs` com as dependências do projeto. Na malha de produção, a auditoria encontrou 162.260 triângulos em 26 nós. No navegador de teste, em quatro posições ao longo da avenida norte, a vista principal da cidade registrou 101 a 104 chamadas e 250.911 a 271.251 triângulos. O cânion registrou 140 chamadas e 244.292 triângulos. Teste em Chromium por software, 960 × 540, sem sombras dinâmicas. Esses dados não medem FPS em VR. Os dois mapas permanecem carregados para permitir a troca durante a sessão.
