# Crown Crash

[**Arena 02 · Distrito Zero**](https://lochesystem.github.io/crown-crash/?arena=2) · [Mapa, controles e geração](DISTRITO.md)

## Manete esquerda no Quest

Solte o volante com a mão esquerda. Aproxime o Touch da empunhadura e segure o botão lateral. Empurre para a frente (F) ou puxe para dar ré (R). Quanto mais longe do centro, maior a aceleração. Solte para manter a posição e voltar a dirigir com as duas mãos. O painel mostra a direção e a porcentagem de aceleração.

No centro (P), o controle vibra e o carro freia até parar. A ou B cancela a retenção e devolve o comando aos botões. A alavanca direita continua sendo o freio de mão. Execute `node manete-test.mjs` para testar o encaixe, a retenção e a parada.

## Garagem e cabine

A garagem apoia os quatro pneus na plataforma usando os vértices de cada roda. Só a cópia de exposição recebe o ajuste. A vista do piloto tem mais espaço lateral e altura livre. A posição neutra do banco recuou 10,5 cm. Os ajustes salvos continuam relativos a essa posição. No Quest, use o painel de ajuste do banco para aproximar o volante, se necessário.

Os ombros seguem o deslocamento da cabeça e o ajuste do banco. A rotação da cabeça é independente. O jogo estima a posição dos cotovelos a partir dos pulsos e dos ombros. Não é preciso rastrear o corpo inteiro.

Para verificar os braços, as mãos, os retrovisores e o apoio dos pneus, execute `node arms-test.mjs`, `node fit-test.mjs`, `node mirrors-test.mjs` e `node grasp-test.mjs`.

## Partidas e bots • 0.7.0

Em **Jogar** ou **Multiplayer**, escolha o modo e selecione **Bots** para alternar entre Fácil, Normal e Difícil. Confirme em **Escolher carro** para salvar neste navegador. Nas salas, valem as regras do anfitrião. A opção **Sem CPU** deixa as vagas livres. Treino livre continua individual.

- Fácil dá mais tempo para escapar e atira de perto. Normal é o padrão. Difícil antecipa a trajetória, atira de mais longe e persegue com mais velocidade. Vida, escudo e dano por acerto seguem as mesmas regras.
- Coroa exige 90 segundos acumulados de posse.
- Mata-mata começa com meta de 10 pontos ou 5 minutos. Em empate, vence quem morreu menos, depois quem causou mais dano.
- Mata-mata em equipe começa com meta de 25 pontos ou 7 minutos. As vagas alternam entre azul e vermelho. Com seis carros, são três por equipe. Fogo amigo começa desligado.

Nos dois mata-matas, tempo e meta são ajustáveis. Uma eliminação vale um ponto. Autodestruição ou eliminação de aliado custa um ponto. Assistências exigem pelo menos 100 de dano nos últimos 10 segundos. O retorno leva 4 segundos e a proteção dura até 3 segundos ou até atacar. Caixas de cruz verde recuperam até 100 HP. Se o empate persistir, a morte súbita decide a partida sem novos retornos.
## Last Laugh • 0.5.5

[Selecionar o Last Laugh](https://lochesystem.github.io/crown-crash/?car=laugh&v=0550). O sétimo carro da garagem combina um V8 com compressor e tração integral. Nos testes em piso plano, o carro de 1.780 kg chegou a 334 km/h sem nitro e acelerou de 0 a 100 em 1,25 s.

Empurre o analógico direito para baixo para usar Gargalhada. Os três projéteis se abrem em leque, com 25 de dano base cada e 17 segundos de recarga. A munição equipada fica intacta. Cada partida da Coroa mantém seis pilotos e o treino continua individual.

## Last Verdict • 0.5.4

[Selecionar a Unidade 13](https://lochesystem.github.io/crown-crash/?car=verdict&v=0540). A viatura ocupa a vaga do Nomad Sol. Os seis carros são selecionáveis. O V8 de 2.110 kg atingiu 328 km/h sem nitro e chegou a 100 km/h em 1,50 s na pista de teste. Defesa de 12% contra armas e 20% contra impactos.

O cockpit central tem volante com encaixe de mãos, ajuste de banco por veículo, acabamento bronze e rádio cenográfico. Empurre o analógico direito para baixo para usar Sentença. Os dois canhões disparam juntos sem gastar a munição da caixa.

## Decks de largada e física • 0.5.3

Cada piloto começa e reaparece no próprio deck a 206 m da coroa inicial. A abertura mantém a demonstração no centro. O domo devolve o veículo à arena, preserva a velocidade lateral e limita o impulso de retorno. Tocar na barreira não consome os 500 HP nem os 100 pontos de escudo e não derruba a coroa.

Velocidades medidas em reta plana sem nitro por 15 s, em km/h.

| Carro | Antes | Agora |
|---|---:|---:|
| Nomad | 183 | 321 |
| Titan | 188 | 330 |
| Maré Alta | 195 | 336 |
| Brasa | 190 | 333 |
| Vespa | 198 | 342 |

## Minimapa no Quest • 0.5.2

Na disputa da Coroa, a seta azul no centro indica seu carro. O topo aponta para onde o carro vai, mesmo quando você olha para o lado. Os pontos vermelhos mostram os rivais. A coroa amarela fica sobre o portador com um contorno vermelho ou aparece sozinha quando está livre. Quando a coroa é sua, o centro ganha um aro dourado. A escala reserva mais espaço aos carros próximos.

No Quest, dê um toque curto no analógico direito (R3) ou use a última opção da pausa para ocultar ou mostrar o mapa. A preferência fica salva no navegador. A textura de 256 × 256 é atualizada até 15 vezes por segundo, sem câmera extra.

### Retrovisores e visão traseira

As sete cabines têm duas câmeras traseiras com imagem espelhada. Em VR, cada lado atualiza até 20 vezes por segundo. O jogo alterna os lados e reduz a resolução de 256 × 128 até 144 × 72 conforme o nível de qualidade.

No Quest, mantenha R3 pressionado por 0,18 s para olhar para trás. Solte para voltar à frente. O clique esquerdo continua acionando o freio de mão. No GameSir, segure R3. No teclado, segure Q.

Execute `node mirrors-test.mjs` após instalar as dependências para testar os gestos, o giro da câmera e a atualização dos retrovisores.

## Menu ao vivo e ajuste de cabine • 0.5.1

[Iniciar Crown Crash](https://lochesystem.github.io/crown-crash/?v=0540)

No Quest, selecione Entrar em VR. Seis carros controlados pela CPU disputam a coroa em tempo real. A vista elevada é fixa no VR. Fora do VR a câmera acompanha a coroa. Selecione Jogar ou Treino livre para entrar na garagem. O combate da abertura é independente da sua partida.

Escolha o carro e a arma. Em VR, selecione Cabine e ajuste altura, distância e lateral pelo painel esquerdo. Cada toque move 1 cm até o limite de 14 cm em cada direção. O navegador guarda as medidas por veículo. Use o gatilho ou o analógico esquerdo e A. B volta à garagem. Confirmar e pilotar libera a simulação. A revanche reaproveita o ajuste.

O menu toca Largada, a garagem e o ajuste tocam Oficina e a partida toca Ferro e Fúria. O navegador pode exigir um toque para liberar o áudio. A opção Música alterna o volume e o silêncio.

## Seis carros • 0.5.0

Uma coroa, você e cinco rivais da CPU. Vence quem acumular 90 segundos de posse. Os bots disputam a coroa entre si, podem trocar de alvo e reaparecem depois de destruídos. O treino continua solo.

A garagem tem seis modelos. Carros distantes usam malhas simplificadas. O placar aéreo ordena os seis tempos de posse.

## Coroa, blindagem e vista aérea • 0.4.4

No Quest, a seta amarela mostra a distância em metros até a coroa livre ou o rival que a carrega. A seta permanece na borda quando o objetivo sai do campo de visão. Ao tomar a coroa, consulte o instrumento esquerdo para acompanhar o perseguidor.

Os seis pilotos têm 500 de vida e 100 de blindagem. A defesa própria de cada carro reduz o dano antes de descontar da blindagem. O excedente atinge a vida. A blindagem volta ao reaparecer ou começar outra partida. A oficina da Maré Alta recupera vida. O domo não causa dano.

Aos 90 segundos de posse, a classificação final fica fixa. Os seis carros continuam rodando sob controle da CPU, sem novos pontos. Da vista aérea, use o gatilho nos botões Repetir e Garagem ou selecione com o analógico horizontal e confirme com A. B volta à garagem. Solte os botões da corrida antes de confirmar.

## Arena no Quest • 0.4.3

As caixas, barreiras e barris distantes usam a mesma folha de texturas dos modelos detalhados. O ícone da arma e a faixa luminosa aparecem a cerca de 140 m. A garagem prepara as texturas da pista aos poucos. O jogo limita a vegetação rasteira e as pedrinhas decorativas a cerca de 105 m no VR. Os obstáculos com colisão permanecem visíveis.

A transmissão do drone pausa fora do campo de visão dos dois olhos, exceto durante uma gravação. Os rastros atualizam só os trechos novos no buffer. Os mostradores da cabine reaproveitam a textura quando a indicação se mantém.

No teste xr-cost43.mjs, com Brasa parado no treino, a passagem estéreo sem atualização de sombras caiu de 574.864 para 508.864 triângulos. Com sombras caiu de 630.394 para 564.394. A medição conta geometria com comandos de desenho WebGL suprimidos no simulador IWER. Não mede FPS nem tempo de GPU no Quest físico.

## Pilotagem e combate no Quest • 0.4.2

A acelera e B freia. Continue segurando B para dar ré. X ativa o nitro. Clique no analógico esquerdo ou puxe a alavanca da cabine para derrapar. O gatilho direito mantém a metralhadora disparando.

Aperte o gatilho esquerdo até a metade para mirar sem mudar a direção. A moldura verde e o aviso **ALVO TRAVADO** indicam um rival visível à frente, até 135 m. Aperte até o fim para disparar uma carga. Solte antes de disparar novamente. Sem trava, o disparo segue à frente. Minas sempre caem atrás. O analógico direito para cima continua alternando a perseguição assistida e para baixo ativa o especial.

## Menus fixos no Quest • 0.4.1

A frente escolhida ao iniciar o VR vale para a garagem e o cockpit. A pausa e o guia ficam a 1,64 m, nivelados. Virar a cabeça ou voltar à garagem mantém a referência. Para recentralizar, use a função do próprio Quest.

Toque em Y ou use o botão Menu quando disponível. Aponte com qualquer Touch e confirme com o gatilho. O raio esquerdo é ciano e o direito é dourado. O ponto fica branco sobre um botão. Também é possível navegar com o analógico e A. Segure Y para consultar o guia e toque em Y para fechar.

## Estabilidade das mãos no Quest • 0.3.9

A cabine aplica a pose livre depois da simulação, usando a mesma orientação do chassi que a câmera. Em VR, luvas e mangas mantêm luz direta e ambiente sem as sombras da arena atualizadas a cada dois ou três quadros.

O encaixe mantém o ponto do aro durante falhas de rastreamento de até 350 ms. Depois disso a mão perde o comando e pode repousar no colo. Soltar a lateral por 55 ms libera o volante. O freio de mão continua soltando imediatamente.

## Pausa e direção no Quest • 0.3.8

[Entrar na garagem](https://lochesystem.github.io/crown-crash/?v=0540)

Na cabine, pressione ☰ no Touch esquerdo se o navegador repassar esse botão ao jogo. Um toque curto em Y também abre a pausa. Use o analógico e A ou aponte e aperte o gatilho. **Voltar à garagem** mantém a sessão imersiva. **Sair do VR** retorna ao navegador. O menu também permite continuar, abrir os controles e repor o carro. Segurar Y por 0,6 s continua abrindo o guia. Solte os gatilhos antes de voltar à pista.

A mão livre usa a posição e a rotação da empunhadura e a direção do apontador. O volante filtra pequenas oscilações e preserva o encaixe durante perdas breves do rastreamento. Solte a lateral direita para trocar do volante para o freio de mão. Segure a lateral perto da alavanca e puxe em direção ao banco. A mão esquerda pode continuar dirigindo.

O placar da Coroa fica na cabine à esquerda. O treino deixa o centro livre. A arma e o especial aparecem no painel da direita.

## Garagem imersiva • 0.3.7

[Entrar no jogo](https://lochesystem.github.io/crown-crash/?v=0540)

No navegador do Quest, toque em Entrar em VR e escolha o modo no menu inicial. O painel fica à esquerda da plataforma. Aponte um controle e aperte o gatilho para usar os botões. As setas ou o analógico esquerdo trocam o carro. Gire com o analógico direito ou segure o gatilho sobre a base e arraste. Escolha a arma e o modo no painel. Cabine ou A abre o ajuste do banco.

Em **Explorar garagem**, o painel some e o carro para de girar. O analógico esquerdo desloca você em relação à direção do olhar. O direito ajusta a altura e gira em passos de 30°. B ou Y retorna ao painel.


## Garagem 3D • 0.3.6

[Entrar na garagem](https://lochesystem.github.io/crown-crash/?v=0540)

Escolha um dos seis carros, confira o especial e selecione a arma inicial. Pilotar inicia a Coroa contra cinco bots. Vence quem acumular 90 segundos de posse. Para explorar sozinho, mude o modo para Treino. 

- Controle padrão / GameSir — direcional ou analógico esquerdo para escolher, analógico direito para girar, X para mudar o modo, Y para alternar o armamento e A para pilotar.
- Teclado — setas para escolher, T para o modo, E para a arma e Enter para pilotar.
- Mouse ou toque — selecione pelo nome ou pelas setas, arraste o modelo e use Giro 360° para pausar ou retomar o giro automático.

Velocidade é a leitura após 15 segundos em reta plana sem nitro. A aceleração indica o tempo até 100 km/h. Quanto menor o tempo, maior a barra. Aderência multiplica o atrito lateral dos pneus. Defesa e resistência indicam redução de dano por armas e por colisão entre carros, respectivamente. Todos partem com 100 de integridade. O domo continua letal.

## HUD de tela • 0.3.5

O placar compara os segundos de posse. A integridade fica à esquerda, junto aos alvos. A arma mostra as cargas restantes e a barra ao lado dos projéteis indica o calor da metralhadora. A escala do velocímetro acompanha a velocidade e a barra azul mostra o nitro. Com toque, os instrumentos mudam de lugar para liberar os pedais. Para abrir os controles, ajustar a música, repor o carro ou voltar à garagem, abra o menu de três linhas no alto à direita.

## Freio de mão e arsenal • 0.3.4

[Entrar na arena](https://lochesystem.github.io/crown-crash/?v=0540)

No Quest, solte a lateral direita do volante. Aproxime a mão da alavanca à direita, aperte a lateral e puxe em direção ao banco. Solte para recuperar a aderência. Também funcionam B, Espaço e Drift no celular. Em alta velocidade, inicie a curva antes de puxar e alivie o freio ao alinhar a saída. Acionar o freio cancela a perseguição.

O painel indica arma, munição, aquecimento da metralhadora e especial. Passe pelas caixas flutuantes para trocar a arma. As caixas se quebram e voltam após 12 segundos.

## Guia de controles na cabine • 0.3.3

Abra **Controles** na garagem ou **?** na partida em tela. H ou Select/View abre e fecha a consulta. Navegue com as setas, LB/RB ou pelas abas. Esc ou B volta. O relógio da partida fica pausado durante a consulta. No Quest 3, segure Y por 0,6 s para abrir o guia na cabine. Solte Y e teste os botões. Solte os comandos de teste e toque em Y para voltar. Na pista, toque em Y para pausar e escolha Repor carro se precisar. Com GameSir em VR, Select também alterna o guia do Quest.

## Pursuit • 0.3.1

No modo Coroa, deixe a direção neutra e avance a pelo menos 9 km/h. Com o rival visível à frente entre 6 e 135 m, acione **Seguir**. No PC use **T**, no GameSir pressione **↓ no direcional**, no Quest empurre o **analógico direito para cima**. No celular toque no botão **Seguir**. Repita para desligar.

A direção acompanha o alvo gradualmente. Continue acelerando e dispare quando quiser. A moldura âmbar indica perseguição. Verde indica que o alvo está no cone de mira da metralhadora e ao alcance estimado. O losango antecipa o movimento do oponente. Mudanças de velocidade, obstáculos e desníveis ainda podem fazer o tiro errar.

Esterçar, usar o freio de mão, engatar ré ou acionar a esquiva da Vespa devolve o controle manual. A assistência também desliga quando o rival passa, desaparece atrás de cobertura, fica perto demais ou se afasta além de 165 m. Ela verifica a proximidade do domo e obstáculos sólidos no caminho, sem executar desvios. Caixas e barris continuam destrutíveis. A câmera externa acompanha parcialmente a curva e o olhar em VR permanece livre.


[Entrar no Cânion da Ferrugem](https://lochesystem.github.io/crown-crash/)

## Coroa • 0.3.0

[Iniciar a disputa](https://lochesystem.github.io/crown-crash/?v=0540)

No Cânion da Ferrugem, passe pela coroa dourada sob o feixe de luz. Vence quem acumular 90 segundos de posse. A seta indica onde está a coroa. Quando você lidera a disputa com a coroa, ela aponta para o adversário. O placar mostra seus segundos à esquerda e os da IA à direita. Alvos destruídos contam à parte.

Destruir o portador faz a coroa cair no último chão seguro. Ser destruído além do raio de 200 metros devolve a coroa ao centro. O piloto reaparece em dois segundos e mantém o tempo acumulado. Repor o carro também solta a coroa. Treino permite explorar sem adversário nem limite de tempo.

### Arsenal

Todos levam a arma básica e um espaço de munição. Escolha a carga na garagem. Passar por uma caixa azul substitui a carga restante. Cada caixa volta em 12 segundos.

| Carga | Quantidade | Dano por acerto | Uso |
| --- | --- | --- | --- |
| Mísseis | 3 | 42 | Alinhe a frente para obter perseguição |
| Minas | 4 | 42 | Deixe no caminho de quem vem atrás |
| Canhão | 5 | 32 | Disparo rápido em linha reta |

O especial começa pronto, tem recarga própria e nunca consome a carga da caixa.

| Veículo | Especial | Ataque | Recarga |
| --- | --- | --- | --- |
| Nomad | Estilhaço | Nove projéteis em leque de 10 de dano cada | 12 s |
| Titan | Terremoto | Impacto de 55 de dano em até 16 m sem cobertura sólida | 17 s |
| Maré Alta | Campo Minado | Três minas atrás do carro, 33 de dano por explosão | 15 s |
| Brasa | Barragem | Três mísseis de 23 de dano cada | 18 s |
| Vespa | Relâmpago | Descarga de 44 de dano em até 42 m. Exige alvo livre | 14 s |
| Last Verdict | Sentença | Dois tiros simultâneos de 32 de dano base cada | 16 s |

A oficina automática da Maré Alta, a aceleração no vácuo do Brasa e a esquiva da Vespa continuam disponíveis separadamente.

| Ação | PC | GameSir | Quest Touch |
| --- | --- | --- | --- |
| Modo na garagem | T | X | Selecione na garagem em VR |
| Carga na garagem | E | Y | Selecione na garagem em VR |
| Arma básica | F ou clique esquerdo | RB | Gatilho direito |
| Arma equipada | E ou clique direito | LB | Gatilho esquerdo |
| Especial | V ou botão central | X | Analógico direito para baixo |
| Revanche | Enter | A | A |

No celular, toque nos controles equivalentes. No Quest, o placar também aparece acima do painel.

### Direção

- GameSir em modo padrão de navegador. Analógico esquerdo dirige, RT acelera, LT freia e engata a ré, B aciona o freio de mão, A usa nitro, Y alterna a câmera, L3 repõe e Start volta à garagem.
- Quest 3. No navegador do headset, entre sentado em VR. A acelera, B freia e engata a ré. O analógico esquerdo dirige e o clique aciona o freio de mão. X ativa o nitro. Y abre a pausa. A faixa amarela do painel mostra o nitro e a verde indica integridade.
- Celular em paisagem. Quando o controle é detectado, os botões virtuais somem. Pressione um botão no controle se o navegador ainda não o reconheceu.
- PC. WASD, Shift, Espaço, C, Q, R e Esc. Arraste para girar a câmera.

Protótipo local em Three.js e JoltPhysics.js. Modelos do Blender com materiais metálicos e texturas WebP. Peças soltas são visuais. O modo de disputa online pela coroa ainda não faz parte desta versão.

## 0.2.0 · Arena ao vivo

A metralhadora é permanente. Atire com RB, F, clique esquerdo, TIRO ou o gatilho direito do Touch. A caixa azul substitui a carga especial por três mísseis ou quatro minas. Dispare com LB, E, clique direito, o botão do item ou o gatilho esquerdo do Touch. Os mísseis perseguem o rival se ele estiver à frente. As minas ficam atrás do veículo.

Os dois telões mostram a mesma câmera aérea, sem interface. No modo tela, pressione G ou Drone para gravar sem áudio, depois Parar e Salvar vídeo. O arquivo é gerado localmente pelo navegador, sem usar câmera ou microfone. O botão depende de MediaRecorder e captureStream. Guarde o vídeo antes de fazer outra gravação.

## 0.2.2 · Piloto e volante

Entre sentado. Aproxime uma ou duas mãos do aro. A pulseira acende em âmbar quando você pode pegar o volante. Mantenha o botão lateral do Touch pressionado para prender a luva e gire o controle em torno do centro do volante. A pulseira fica verde. Solte para trocar a posição da mão. Soltar as duas devolve a direção ao analógico. Com o GameSir, as mãos acompanham o volante automaticamente.

As cabines compartilham a estrutura e têm acabamentos próprios. O painel mostra velocidade, marcha, rotação, arma, nitro e integridade. Em baixa velocidade, a suspensão e os limites de subida e rotação reduzem os saltos em impactos. O nitro precisa de duas rodas apoiadas.

## 0.2.6 · Estabilidade e gravação

Nomad com 1.390 kg e Titan com 3.200 kg. O colisor do Titan desce até a altura do para-choque do buggy. A suspensão, a inércia, o centro de massa e o controle de rolagem reduzem os impulsos e giros nas batidas. O nitro empurra um pouco menos e os saltos têm queda mais rápida.

No modo tela, o botão Drone ou a tecla G ativa a renderização em 1280 × 720 em dispositivos com ponteiro grosso (como celulares) e 1920 × 1080 nos demais. A meta é 30 fps, com 7,5 e 14 Mb/s respectivamente. A taxa efetiva depende do navegador e do desempenho. A gravação continua sem áudio. Fora da gravação, os telões voltam à resolução econômica.

## 0.2.7 · Materiais e luz da arena

Modelos do Blender com mapas PBR, novas sombras de contato, iluminação de ambiente do deserto e qualidade dinâmica. Use F3 ou abra [o jogo com medidor](https://lochesystem.github.io/crown-crash/?v=027&stats) em tela. Consulte a [auditoria de renderização](RENDER.md) para as medições e os limites dos testes.

## 0.2.8 · Cânion da Ferrugem

480 m de diâmetro. O domo hexagonal fica alaranjado ao se aproximar, com aviso de distância no cockpit e na tela. O contato rebate o carro para dentro da arena. Há seis rampas com corredor de pouso, 28 caixas de armas, 17 formações de arenito e oito depósitos de combustível. O modo atual continua sendo o laboratório com rival local. Veja o [plano de carros e fases](GARAGEM.md).

## 0.2.9 · Maré Alta

[Selecionar a Kombi na garagem](https://lochesystem.github.io/crown-crash/?car=mare). A oficina móvel recupera até 22 pontos após três segundos a até 9 km/h com pelo menos três rodas no chão. Tomar dano ou acelerar interrompe o reparo. Recarga de 26 segundos. A habilidade é automática e funciona com todos os controles.

A primeira versão deste repositório corresponde ao [Crown Crash 0.2.8 do Hub Lab](https://github.com/lochesystem/hub-lab/tree/4ff9ef2080118313d65ff26164225af141931038/crown-crash).

## 0.2.10 · Brasa

[Selecionar o Brasa](https://lochesystem.github.io/crown-crash/?car=brasa&v=0213). Hot rod V8 de 1.680 kg com rajadas de três tiros. Siga um rival em movimento por um segundo, acelerando na mesma direção, entre 5 e 30 m atrás. A barra de texto do painel indica o progresso do Vácuo. O impulso automático dura 1,5 s e recarrega em 16 s. Frear, soltar o acelerador ou entrar no alerta do domo corta o impulso. Não acumula força com o nitro.

## 0.2.11 · Vespa

[Selecionar a Vespa](https://lochesystem.github.io/crown-crash/?v=0212&car=vespa). Interceptor elétrico de 1.530 kg com metralhadoras rápidas. O painel indica o calor das armas. Solte o gatilho para resfriar antes de atingir o limite de bloqueio automático.

Desvie cerca de três metros para o lado com Z ou X, esquerda ou direita no direcional digital do GameSir, analógico direito dos Touch ou os botões « e » na tela. A manobra exige pelo menos três rodas no chão na ativação, não gasta nitro e recarrega em 13 segundos. Colisões e dano continuam ativos.

## 0.2.12 · A forma da Vespa

[Entrar com a Vespa](https://lochesystem.github.io/crown-crash/?v=0212&car=vespa) para testar a nova cabine em gota, as armas embutidas e as carenagens amarelas. Os dois instrumentos laterais indicam calor da arma e disponibilidade do Desvio. Os anéis traseiros reagem ao nitro e à esquiva. A direção e a suspensão mantêm o acerto anterior.

[Como trabalhamos silhueta, materiais, reflexos e sombras](RENDER.md)

## 0.2.13 · Brasa 21

[Entrar com o Brasa](https://lochesystem.github.io/crown-crash/?car=brasa&v=0213). O V8 exposto, a grade vertical e as rodas dianteiras livres identificam o hot rod. Na perseguição, procure a janela bipartida, as seis luzes de freio e as duas saídas de escape. As armas ficam sob os faróis. No painel, acompanhe a recarga do Vácuo em segundos. O conta-giros continua no instrumento lateral.

## 0.2.14 · Titan 12

[Entrar com o Titan](https://lochesystem.github.io/crown-crash/?car=titan&v=0214). O monster truck ganhou uma caçamba com minério, lâmina de onze dentes, faróis de serviço, duas chaminés e sinalizadores âmbar. A posição de tiro acompanha os canos integrados. As 3,2 toneladas, o comportamento da suspensão e os comandos continuam iguais. A lâmina e a carga fazem parte da carroceria. O especial Aríete segue como proposta.
