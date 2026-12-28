<p align="center">
  <img src="imagens/capa.png" alt="Beholder: guia dos Atos, guia de build e preço dos itens em cima do Path of Exile 2, em português" width="900">
</p>

<p align="center">
  Um olho que fica em cima do <b>Path of Exile 2</b> e separa o que importa do que não importa:<br>
  o que fazer em cada área, o que pegar em cada nível da sua build e quanto vale o seu item.<br>
  Em português, de graça, sem cadastro e sem pedir senha.
</p>

<p align="center">
  <a href="https://github.com/arturwesley-jpg/olho-de-gato/releases"><b>Baixar o Beholder</b></a>
</p>

## De onde ele vem

O Beholder é um fork do [Olho de Gato](https://github.com/lbfpalmieri/olho-de-gato), do **Buzi**. A base inteira é dele, e o crédito por ela também. O nosso trabalho é acrescentar coisas para a comunidade que quer aprender o jogo seguindo uma build.

| Quem fez | O quê |
|---|---|
| **Buzi** (Olho de Gato 1.4.0) | Guia dos Atos, preço dos itens e busca na loja, preços na tela, DPS e comparação, buscas salvas, leitura da tela e das missões, visual e o olho |
| **Artur e Sairon** (Beholder) | Aba Build com o guia por nível, seletor de builds, qual gema pegar, passivas marcadas sozinhas e suporte a Linux |

As builds são dos seus criadores, citados em [CREDITOS.md](CREDITOS.md). O que vem pela frente está no [roadmap](#roadmap).

## Como instalar

1. Clique em **Baixar o Beholder**, aqui em cima, e escolha o **Instalador**.
2. Abra o arquivo `Beholder-Instalador.exe` que caiu na pasta Downloads.
3. Se o Windows mostrar uma tela azul dizendo que protegeu o computador, clique em **Mais informações** e depois em **Executar assim mesmo**. [Por que isso aparece?](#o-windows-avisou-que-o-programa-é-desconhecido)
4. Pronto: ele instala sozinho, cria o ícone na área de trabalho e abre. Na primeira vez, leia os [termos de uso](TERMOS.md) e clique em **Li e aceito**.
5. No jogo, deixe a tela em **Windowed Fullscreen** (Options › Graphics › Display Mode). Em tela cheia comum, nada consegue aparecer por cima do jogo.

**Versão portátil:** é um arquivo só. Coloque numa pasta e abra com dois cliques, sem instalar nada. Ela guarda as suas marcações numa pasta ao lado do arquivo.

## Como atualizar

Quando sai uma versão nova, aparece um aviso com o botão **Atualizar agora**. Clicou, ele baixa daqui, confere se o arquivo é o original, instala e abre de novo sozinho. As suas configurações e marcações continuam.

Para ninguém ficar numa versão antiga sem saber, o programa só volta a funcionar depois de atualizar. Se a versão sair enquanto você joga, ele só avisa e deixa para pedir quando o jogo fechar ou abrir de novo.

**Vem do Olho de Gato?** Instale o Beholder: na primeira vez ele copia as suas configurações e marcações. Os dois ficam instalados lado a lado, então feche e desinstale o Olho de Gato para as teclas não brigarem.

## O que ele faz

### Aba Build

Escolha uma das 12 builds e o painel mostra, para o seu nível: a próxima passiva, as gemas, o que procurar em cada equipamento e, quando há, como jogar. As passivas são marcadas sozinhas, lidas do `Client.txt`. Gemas e equipamentos você marca com um clique, porque o jogo não registra isso. Os autores das builds estão nos [créditos](CREDITOS.md).

### Preço do item com Ctrl+C

Passe o mouse em cima do item, no jogo, e aperte **Ctrl+C**. O preço aparece do lado do olho e em cima do item no inventário. A busca procura itens com pelo menos 90% do valor de cada mod do seu. O botãozinho ao lado do preço abre a busca detalhada: você escolhe quais mods contam e muda a porcentagem na barrinha.

- **Só conta quem vende com compra automática** (o "Instant Buyout" do site de trade). Se não tiver nenhum, ele busca também quem vende pessoalmente e avisa.
- **O preço sai de um grupo de vendedores**, não de um anúncio sozinho. Quando tem pouca coisa parecida ou cada um pede um valor, ele avisa e mostra a faixa (por exemplo, "25 a 180 ex") em vez de cravar um número.
- **Base branca e Wombgift** são buscados com o nível do item igual ou maior que o do seu.

<p align="center">
  <img src="imagens/aviso-preco.png" alt="Aviso de preço ao lado do olho" width="380">
</p>
<p align="center">
  <img src="imagens/inventario.png" alt="Preços em cima dos itens do inventário e a busca detalhada" width="800">
</p>

### Preços na tela com Ctrl+Shift+E

Na lista de recompensas da **Expedição**, aperte **Ctrl+Shift+E** e cada linha ganha o preço do lado. A que vale mais fica dourada. Com o inventário aberto, o mesmo atalho mostra o preço das moedas, runas e outros itens de pilha.

Na janela de recompensas do **Ritual**, ele mostra o preço dos ômens e das moedas em cima de cada um. Arma, armadura e anel não têm preço pelo desenho: nesses, use o Ctrl+C. O Ritual foi testado em telas 16:9 (1920x1080 e parecidas); em tela ultrawide ele tenta achar a janela, mas eu não tive como conferir.

Cada aperto lê a tela uma vez. Rolou a lista ou mudou alguma coisa na janela? Aperte de novo. Fechou a janela e voltou a jogar? Os preços saem sozinhos assim que o mouse volta a andar pelo jogo, ou em poucos segundos com ele parado.

<p align="center">
  <img src="imagens/expedicao.png" alt="Preço ao lado de cada linha da Expedição" width="470">
</p>

### Guia dos Atos

Ele percebe em que área você entrou e mostra as tarefas na ordem, o caminho, como o chefe ataca e as recompensas que são permanentes. Clique numa tarefa para marcar como feita, ou aperte **Ctrl+Shift+Q** com a lista de missões à vista para ele marcar as que já foram.

<p align="center">
  <img src="imagens/atos.png" alt="Guia da área com tarefas, caminho e chefe" width="400">
</p>

### Buscas salvas (regex) no clique do olho

Clique no olho: abre um menu pequeno do lado dele. Guarde ali os textos que você usa na caixa de procurar do baú e da loja, cada um com um nome. Com a loja ou o baú aberto, clique no olho e na busca: ela entra na caixa de procurar na hora.

O próprio jogo faz a busca. O Beholder só cola o texto: **um clique seu, uma vez**. Se preferir, o texto fica copiado e você cola com Ctrl+V.

### Moeda e base do jeito que você quiser

- **Moeda dos preços:** botão direito no olho perto do relógio › **Moeda dos preços**. Escolha Divine, Chaos, Exalted ou deixe na automática.
- **Arma e armadura:** a busca compara com todas as bases do mesmo tipo, pelo DPS, pela defesa e pelos mods. Quer só a base do seu item? Ligue **Só a base** na busca detalhada.

### DPS e comparação com o que você usa

No Ctrl+C de uma arma, o DPS aparece junto do preço. Clique em **uso este** no item que você tem equipado: os próximos do mesmo tipo mostram o que melhora e o que piora.

## Atalhos

Quer outras teclas? Clique no botão do teclado, no alto do painel, ou com o botão direito no olho perto do relógio › **Trocar as teclas de atalho**. Só o Ctrl+C não muda, porque é do próprio jogo.

| Atalho | O que faz |
|---|---|
| **Ctrl+C** em cima do item | Mostra o preço |
| **Ctrl+Shift+E** | Preços na lista da Expedição, na janela do Ritual ou no inventário aberto |
| **Ctrl+Shift+Q** | Lê as missões na tela e atualiza o guia |
| **Ctrl+Shift+O** | Esconde ou mostra |
| **Ctrl+Shift+M** | Solta para mover e trava de novo |
| **Ctrl+Shift+C** | Modo compacto |
| **Ctrl+Shift+←** e **→** | Área anterior e próxima do guia |

O resto fica no menu: botão direito no olho, perto do relógio do Windows. Lá você muda o tamanho, a liga e fecha o programa.

## O que precisa

- Windows 10 ou 11, de 64 bits.
- Path of Exile 2 em **Windowed Fullscreen** ou em janela.
- Jogo em **inglês** ou **português**. A leitura das missões na tela (Ctrl+Shift+Q) só funciona com o jogo em inglês; em português, marque as tarefas com um clique.
- Internet, para buscar os preços.

## No Linux

Não tem instalador: rode pelo código, com o jogo na Steam (Proton).

1. Instale `python3`, `tesseract` (com o idioma inglês), `ImageMagick` e `xdotool`. Pra ler a tela: `spectacle` no KDE, ou `gpu-screen-recorder` no GNOME.
2. Na pasta do projeto: `npm install` e depois `npx electron --ozone-platform=x11 .`
3. No KDE, se o painel ficar atrás do jogo, importe `linux/beholder.kwinrules` em Configurações › Regras de janela.

O `--ozone-platform=x11` é preciso no Wayland: sem ele o painel não fica por cima do jogo nem recebe os atalhos.

### No Bazzite

O sistema é protegido e não aceita `dnf install`. Use o `brew`, que já vem nele. No **modo desktop**, abra o terminal:

```bash
brew install node tesseract imagemagick xdotool
git clone https://github.com/arturwesley-jpg/olho-de-gato.git
cd olho-de-gato
npm install
npx electron --ozone-platform=x11 .
```

- **Próximas vezes:** entre na pasta `olho-de-gato` e rode só a última linha. Deixe o terminal aberto enquanto joga.
- **Atualizar:** feche o Beholder e, na pasta dele, rode `git pull` e `npm install`.
- **Leitura da tela:** no KDE, confira se o Spectacle está instalado (`which spectacle`). No GNOME, confira o `gpu-screen-recorder`.
- **Modo de jogo** (tela do Steam Deck): o painel não foi feito pra ele. Jogue pelo modo desktop.

Este passo a passo ainda não foi testado num Bazzite. Algo falhou? Veja [Achei um erro](#achei-um-erro).

## É seguro?

O código inteiro está nesta página, para quem quiser conferir.

**Ele usa:** o arquivo de registro do jogo (`Client.txt`, para saber em que área você está), o texto do item que você copia com Ctrl+C e a imagem da tela do jogo, lida pelo próprio Windows, no seu computador.

**Ele não faz:** não altera o jogo nem os arquivos dele, não lê a memória do jogo, não clica por você, não faz nada sozinho, não pede login, senha ou cookie, e não manda nada sobre você para o autor. Pela internet, só conversa com o site oficial do Path of Exile, com o poe.ninja (preços) e com o GitHub (para saber se saiu versão nova e baixá-la quando você clica em Atualizar agora).

**A única hora em que ele aperta tecla** é na busca salva: quando você clica numa delas, ele abre a caixa de procurar do jogo (Ctrl+F), cola o texto (Ctrl+V) e confirma (Enter). Uma vez por clique, só com o jogo na frente. Não quer? É só não usar as buscas salvas.

### E a regra da GGG?

A [política da GGG para programas de terceiros](https://www.pathofexile.com/developer/docs) diz que a tela e a área de transferência só podem ser lidas **uma vez por tecla apertada**. É assim que o Beholder funciona: Ctrl+C, Ctrl+Shift+E e Ctrl+Shift+Q fazem uma leitura cada, segurar a tecla conta como um aperto só, e ele não lê a tela sozinho em nenhum momento.

A mesma política diz que um macro tem que ser acionado por você, ter uma função só e fazer uma ação só no jogo. As buscas salvas foram feitas assim: um clique seu cola um texto na caixa de procurar, que só destaca itens na sua tela. Outros programas conhecidos do jogo fazem do mesmo jeito, mas a GGG não publicou uma resposta sobre este caso. O programa vem sem nenhuma busca salva: só usa quem quiser.

A GGG não aprova nem recomenda nenhum programa de terceiros, e este não tem ligação com ela. Por isso ninguém pode prometer risco zero: o que dá para fazer é seguir a regra publicada sobre leitura, e é o que esta versão faz. Usar é por sua conta e risco, e o autor não se responsabiliza por nenhum tipo de banimento: está nos [termos de uso](TERMOS.md). A busca de preço usa os mesmos endereços do site de trade que os outros programas de preço usam; a GGG não oferece um endereço oficial para isso no PoE 2.

Os preços são uma estimativa pelo que está à venda, e em item raro ela erra mais. Antes de vender algo caro, confira no site de trade.

## Dúvidas

### O Windows avisou que o programa é desconhecido

O Windows mostra esse aviso para programas novos que não têm uma assinatura digital, que é paga. O navegador também pode dizer que o arquivo não é baixado com frequência: escolha **Manter**. Baixe sempre por esta página. Para conferir se o seu arquivo é igual ao original, compare o código SHA-256 que está na [página da versão](https://github.com/arturwesley-jpg/olho-de-gato/releases).

Em alguns computadores com Windows 11, o **Controle Inteligente de Aplicativos** bloqueia sem dar a opção de continuar. Nesse caso o Beholder não abre, e eu não recomendo desligar a proteção só por causa dele.

### Abri e não apareceu nada

Ele se esconde quando o jogo está fechado e volta sozinho quando o jogo abre. Se o jogo já está aberto, confira se está em Windowed Fullscreen e aperte **Ctrl+Shift+O**.

### Ele não percebe em que área eu estou

Clique com o botão direito no olho perto do relógio, escolha **Escolher o Client.txt do jogo** e abra o arquivo que fica na pasta `logs`, dentro da pasta do jogo.

### O preço demora ou não vem

O site de trade limita quantas buscas cada pessoa pode fazer. O Beholder espera a vez dele para você não ser bloqueado. Se nada parecido estiver à venda, abra a busca detalhada e desligue alguns mods.

### Como desinstalar

Configurações do Windows › Aplicativos › **Beholder** › Desinstalar. As suas marcações ficam guardadas para o caso de você voltar; para apagar tudo, exclua também a pasta `%APPDATA%\Beholder`. Na versão portátil, é só apagar o arquivo e a pasta que ele criou ao lado.

### Achei um erro

Conte em [Issues](https://github.com/arturwesley-jpg/olho-de-gato/issues), com o que você estava fazendo. Se mandar print, tape o nome do seu personagem e o chat.

## Roadmap

A ideia é virar um guia completo: quem nunca jogou abre o Beholder e sabe para onde ir, o que pegar e o que não perder.

**Já funciona**

- [x] Guia dos Atos, preços e busca na loja (do Olho de Gato, do Buzi)
- [x] 12 builds com guia por nível: passivas, gemas, equipamento e como jogar
- [x] Linux, no KDE e no GNOME

**Planejado** (sem data, e a ordem pode mudar)

- [ ] **Importar builds novas** dentro do programa, sem esperar uma versão nova
- [ ] **Setinhas** mostrando para onde ir em cada área
- [ ] **O que não perder:** aviso de bônus permanente, missão e chefe que valem o desvio, antes de você sair da área
- [ ] **Equipamento pela build:** dizer se o item copiado serve para a sua build e o que procurar no lugar
- [ ] **Guia do endgame:** mapas, chefes e o que melhorar primeiro
- [ ] Mais builds e mais dicas nas que já existem

Tudo dentro da [regra da GGG](#e-a-regra-da-ggg): ele mostra o caminho, quem joga é você.

## Créditos e licença

A base é o [Olho de Gato](https://github.com/lbfpalmieri/olho-de-gato), do Buzi. A aba Build e o suporte a Linux são do Artur (arturwesley-jpg) e do Sairon (saironbusatto). Fontes dos guias, dos preços e das bibliotecas em [CREDITOS.md](CREDITOS.md). Pode baixar e usar de graça, dentro dos [termos de uso](TERMOS.md); para vender ou republicar, veja [LICENCA.md](LICENCA.md).

This product isn't affiliated with or endorsed by Grinding Gear Games in any way.
