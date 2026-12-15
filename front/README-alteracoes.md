# CUENTITOS — arquivos que o Code mexeu

Só os arquivos novos ou alterados no projeto real, com os caminhos
relativos ao projeto. Para aplicar: colar por cima da pasta do projeto
(`bibliotecadecuentos-main/`), substituindo os que já existem.

## Alterados (4)

- `front/index.html` — +2 linhas: liga `estilo/recursos.css` e `javascript/recursos.js`. Nada retirado; animação do início intacta.
- `front/biblioteca.html` — +2 linhas (liga o CSS e o JS dos recursos) e **a única retirada**: saiu o link "Añadir un cuento" do estado vazio, porque adicionar contos é só do admin.
- `front/estilo/estilo.css` — seletor morto `.bc-entrar` retirado das regras do estado vazio (o botão "Volver a intentar" ficou igual).
- `front/javascript/codigo.js` — 1 linha retirada: a que mostrava/escondia o link "Añadir un cuento" removido.

## Novos (11)

- `front/estilo/recursos.css` — estilos dos desenhos de feltro (classes `rc-*`, sombra suave, foco 3px).
- `front/javascript/recursos.js` — coloca cada imagem de feltro junto ao elemento existente, sem tocar no resto.
- `front/recursos/boton-empezar.webp` — botão ¡Empezar! de feltro, otimizado.
- `front/recursos/boton-escuchar.webp` — botão Escuchar de feltro, otimizado.
- `front/recursos/casa-inicio.webp` — casinha Inicio de feltro, otimizada.
- `front/recursos/flecha-siguiente.webp` — flecha Siguiente de feltro, otimizada.
- `front/recursos/libro-abierto.webp` — livro aberto de feltro, otimizado.
- `front/recursos/libro-cuento.webp` — capa genérica de feltro, otimizada.
- `front/recursos/login-candado.webp` — cadeado do administrador de feltro, otimizado.
- `front/recursos/lupa-buscar.webp` — lupa da busca de feltro, otimizada.
- `LEIAME-recursos.md` — nota dos recursos que já ia no zip completo.

## O que NÃO foi tocado

Admin (`admin/`), PHP (controladores), base de dados (`basededatos/`) e
todo o resto do projeto estão idênticos ao original — provado por diff
completo entre o original e a cópia: só os arquivos acima diferem.
Por isso não vão neste zip. Subir livros e gravar na base de dados
continuam exatamente como estavam.
