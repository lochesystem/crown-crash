# Crown Crash • Salas 0.7.0

## Partidas e bots • 0.7.0

Em **Jogar** ou **Multiplayer**, escolha o modo e selecione **Bots** para alternar entre Fácil, Normal e Difícil. Confirme em **Escolher carro** para salvar neste navegador. Nas salas, valem as regras do anfitrião. A opção **Sem CPU** deixa as vagas livres. Treino livre continua individual.

- Fácil dá mais tempo para escapar e atira de perto. Normal é o padrão. Difícil antecipa a trajetória, atira de mais longe e persegue com mais velocidade. Vida, escudo e dano por acerto seguem as mesmas regras.
- Coroa exige 90 segundos acumulados de posse.
- Mata-mata começa com meta de 10 pontos ou 5 minutos. Em empate, vence quem morreu menos, depois quem causou mais dano.
- Mata-mata em equipe começa com meta de 25 pontos ou 7 minutos. As vagas alternam entre azul e vermelho. Com seis carros, são três por equipe. Fogo amigo começa desligado.

Nos dois mata-matas, tempo e meta são ajustáveis. Uma eliminação vale um ponto. Autodestruição ou eliminação de aliado custa um ponto. Assistências exigem pelo menos 100 de dano nos últimos 10 segundos. O retorno leva 4 segundos e a proteção dura até 3 segundos ou até atacar. Caixas de cruz verde recuperam até 100 HP. Se o empate persistir, a morte súbita decide a partida sem novos retornos.
O servidor é independente do Coroa do Céu. O serviço usa Node, WebSocket e uma simulação Jolt por sala ativa. A arena usa os arquivos yard.glb e solid.json na raiz. Cada jogador escolhe um modelo distinto. O anfitrião pode completar as vagas com CPU ou exigir pelo menos dois jogadores. No modo Coroa, o resultado usa os 90 segundos acumulados de posse da Coroa.

## Operação

Execute `npm ci --omit=dev` e `npm start` neste diretório. O processo lê PORT ou usa 8787. O caminho /health responde para o monitor do Render. O blueprint render.yaml usa o plano gratuito. O limite inicial é de duas partidas simultâneas por processo e pode ser alterado por MAX_RACES. Cada sala reside na memória de uma instância. Reiniciar o serviço encerra as salas.

O anfitrião cria uma sala, compartilha o código numérico de quatro dígitos ou o convite e inicia a partida. O código serve para reunir amigos e não protege informações privadas. A janela de reconexão da partida dura cinco segundos. Após a janela a CPU assume o carro. A saída voluntária entrega o carro imediatamente. Na revanche participam os pilotos ainda conectados.

## Rede

O servidor simula a 60 Hz e envia até 20 estados por segundo. Calcula posse, impactos, dano, caixas e tiros. Os clientes enviam controles e números de sequência. A posição do carro local é prevista com a física do jogo. A correção reaplica o deslocamento desde a entrada confirmada. O movimento dos adversários usa uma janela de interpolação de 100 ms. A previsão é suspensa após 250 ms sem receber estados. O menu de controles não pausa a sala.
