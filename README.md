# Hasura Tattoo

Site de uma página para a Hasura Tattoo, estúdio de tatuagem autoral em Itatiba, SP. A pessoa lê o estúdio, os estilos e os cuidados, e envia a ideia pelo formulário. O envio abre o WhatsApp com o texto pronto. Não marca sessão nem calcula preço.

Contato, endereço e relatos em `src/data/studio.js` são fictícios. Troque esses dados antes de publicar.

## Como rodar

Requer Node.js 18 ou mais recente.

```bash
npm install
npm run dev
```

O Vite sobe em `http://localhost:5173/`.

```bash
npm run build
npm run preview
```

`build` gera a pasta `dist/`. `preview` serve essa pasta.

## Onde editar

Textos, horários, contato, estilos, cuidados, perguntas e relatos ficam em `src/data/studio.js`. A página lê esse arquivo.

As fotos ficam em `public/photos/`. São referências em domínio público, não trabalhos do estúdio. O site diz isso na seção de estilos.

## Página

A página é uma só, com âncoras:

- Estúdio
- Estilos
- Artista
- Orçamento
- Cuidados
- Visita
- Perguntas

O formulário valida nome, WhatsApp e ideia no navegador. Com os campos válidos, abre `wa.me` com a mensagem preenchida.

Na entrada, o nome e o arco animam no carregamento. Títulos e fotos animam uma vez, quando entram na tela. Se o sistema pedir menos movimento, a página aparece já no estado final.

## Stack

React 19 e Vite 6. Sem roteador e sem biblioteca de animação. O movimento está em CSS.
