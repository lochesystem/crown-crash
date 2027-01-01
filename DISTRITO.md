# Distrito Zero • Arena 02

[Entrar na cidade](https://lochesystem.github.io/crown-crash/?arena=2) · [Voltar ao cânion](https://lochesystem.github.io/crown-crash/?arena=1)

No menu inicial, escolha **Arena** para alternar entre Cânion e Distrito Zero. Treino livre usa a escolha atual. Em Jogar e Multiplayer, a arena também aparece nas regras. A sala usa a escolha do anfitrião. Cada cliente muda as colisões e o cenário antes da largada, sem encerrar a sessão VR.

O centro das avenidas segue uma grade de 64 metros. São 23 quadras, 9 elevações de asfalto, 28 pontos de coleta e 6 largadas no domo original. Os prédios já começam em ruínas. Não desabam durante a partida. Os volumes de colisão representam os blocos principais. Vergalhões e pedras pequenas são decorativos. As setas amarelas marcam as subidas mais longas. Para evitar os saltos, use uma avenida paralela.

## Geração e testes

Na raiz do repositório, use Python 3 com NumPy, SciPy, Pillow e a fonte DejaVu Sans Condensed Bold. O gerador lê a planta de colisão em distrito.json e reutiliza o asfalto de distrito.webp.

1. `python tools/distrito/build.py` gera a geometria e o arquivo compacto distrito.bin. A versão para a física permanece livre de imagens.
2. `python tools/distrito/atlas.py` gera os mapas de cor (2048²), normal tangente e oclusão/rugosidade/metal (1024²). O navegador compartilha os três mapas entre as 23 quadras.
3. `python tools/distrito/pack.py` cria Distrito-Zero-PBR.glb com todas as texturas embutidas.
4. `blender -b -t 4 -P tools/distrito/blender.py` cria o projeto editável. A fumaça e a luz do jogo pertencem ao navegador.
5. `node district-test.mjs` valida a planta, rampas, largadas, itens e coordenadas das texturas.

A malha tem 185.214 triângulos em 26 nós. No mesmo percurso de quatro vistas da avenida norte, a cena passou de 101–104 para 103–106 chamadas de desenho e de 250.911–271.251 para 262.212–293.866 triângulos. O teste usou Chromium por software em 960 × 540, sem sombras dinâmicas. A medição de FPS no Quest 3 continua pendente.

## Prompt reutilizável para fachadas Wasteland

> Modele uma cidade destruída para dirigir em primeira pessoa no Quest 3. Preserve a planta, as largadas, os itens e a faixa livre das avenidas. Crie marcos reconhecíveis pela silhueta a 80 metros. Diferencie a marquise curva do cinema, as chaminés e sheds da fundição, a torre escalonada do banco e as sacadas do hotel. Dê espessura às lajes, recue as janelas e apoie cada caixa-d’água. Varie os danos conforme a estrutura. Mostre aço exposto nas fraturas de concreto, fuligem nas aberturas, oxidação nas juntas e manchas de água sob peitoris. Reserve mais detalhe para o térreo. Monte um atlas compartilhado com cor em sRGB, normal tangente +Y e canais de oclusão, rugosidade e metal em dados lineares. Confira os mapas no jogo e depois de reabrir o GLB. Compare as mesmas câmeras em velocidade, na esquina e no cockpit. Valide colisões, legibilidade de rotas e custo antes de publicar.
