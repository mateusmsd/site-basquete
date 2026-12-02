# CourtVision

Site sobre basquete, pensado para dar vontade de jogar e acompanhar o esporte.
É uma página só, com quatro seções que trocam sem recarregar: Início,
Benefícios, História e Aula Experimental.

## O que tem

- Curiosidades em cards: clica e o fato aparece (os 3,05 m do aro,
  por que a bola é laranja, os 100 pontos do Wilt Chamberlain).
- Quiz de regras com resposta na hora e troca automática de pergunta.
- Benefícios em físico, mental e social, com barras de impacto.
- Linha do tempo, de 1891 com James Naismith até a NBA.
- Formulário de aula grátis com validação de nome, e-mail, telefone,
  idade e nível de experiência.

## Tecnologias

HTML, CSS e JavaScript puro. Bootstrap 5.3.3 via CDN para o grid e os
componentes, imagens do Unsplash. Não precisa instalar nada.

## Como rodar

git clone https://github.com/mateusmsd/site-basquete.git
cd site-basquete

Depois é só abrir o index.html no navegador. Se preferir um servidor
local: `python -m http.server 8000`.

## Arquivos

index.html (seções e formulário), style.css (cores, animações e cards)
e script.js (navegação, quiz, curiosidades e validação).

## Detalhe importante

O formulário hoje só mostra a confirmação na tela, não envia nada.
Não existe banco de dados próprio para enviar.
