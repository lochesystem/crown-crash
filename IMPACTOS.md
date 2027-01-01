# Crown Crash • Teste de lataria

Branch feature/impactos-vr-070. Base 0.7.0, b0bed2c5045b59345a069903ce93dcf1ebf76d74.

## Testar

Com Node.js 22 e as dependências instaladas por `npm ci`, use dois terminais na raiz. Rode `npm start` para as salas e `python -m http.server 8080` para o jogo. Abra http://localhost:8080/?car=brasa no navegador. No multiplayer, os dois clientes precisam usar a mesma versão do servidor. A URL HTTPS da versão pública continua apontando ao serviço de produção. Para testar em headset use uma origem segura, por exemplo localhost com encaminhamento USB das portas 8080 e 8787.

1. Entre em uma partida, escolha o Brasa e bata de frente e de lado. Mude a câmera para observar a carroceria. A visibilidade pelo banco depende da parte atingida.
2. Repita no mesmo lado. Os danos acumulam até o limite da região. Rodas, volante e malha de colisão ficam preservados.
3. Destrua o carro e espere o retorno. A lataria volta ao estado inicial. A recuperação manual também limpa o carro. A oficina mantém os amassados visuais.
4. Crie uma sala local e conecte um segundo navegador com outro modelo. Após uma batida, aproxime os carros para ver os detalhes. Confira também após reconectar.

## Funcionamento

O listener do Jolt usa a velocidade relativa projetada na normal do primeiro contato e a média dos pontos da colisão. O limiar é 4,5 m/s. Uma região aceita nova marca após 18 passos. Há três regiões por face vertical e duas no teto. Cada uma usa 64 níveis. O estado completo ocupa 14 caracteres por carro em cada atualização. O servidor é autoritativo. Em partida local o jogo calcula os contatos diretamente. O cliente ignora estados repetidos. O worker recalcula posições e normais a partir da geometria original, agrupa alterações pendentes e descarta respostas antigas. O caminho síncrono permanece como alternativa.

Ajustes visuais por modelo. A lataria detalhada aparece no carro do jogador e nos rivais próximos. A representação distante permanece simplificada. Não há deformação do colisor, peças destacáveis nem alterações nas regras de escudo, vida ou dano mecânico. O domo virtual não é um corpo Jolt. Os contatos usam a orientação do chassi e a velocidade linear, sem estimar a velocidade angular da ponta de cada peça.

## Publicação

Acompanham esta versão game.js, dent-worker.js, index.html e race.mjs. O cliente anterior ignora o campo dents. O novo cliente segue jogável contra o servidor antigo, mas sem amassados online. Para publicar após a avaliação, atualize o servidor das salas e o cliente, mantendo os arquivos do worker na mesma origem. Antes disso, confira o orçamento de quadro, a memória e o conforto binocular em um Quest 3 físico.
