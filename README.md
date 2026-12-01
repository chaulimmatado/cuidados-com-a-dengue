# Comunidade sem Mosquito

Apresentação educativa em português brasileiro sobre prevenção da dengue e da chikungunya.

## Arquivos

- `index.html`: apresentação interativa, com exatamente 10 slides principais.
- `styles.css`: identidade visual, diagramação 16:9 e animações.
- `app.js`: navegação, checklist, menu, referências e notas do apresentador.
- `output/Comunidade_Sem_Mosquito_v5.pptx`: versão PowerPoint editável.
- `REFERENCIAS.md`: fontes oficiais usadas no conteúdo.

A apresentação usa SVG embutido no HTML e formas nativas no PowerPoint. Não depende de bibliotecas ou arquivos externos para abrir.

## Abrir no Windows 11

1. Abra a pasta do projeto.
2. Dê um clique duplo em `index.html` para iniciar no Edge, Chrome ou outro navegador atualizado.
3. Selecione **Iniciar apresentação** na tela inicial. O site solicitará tela cheia; se o navegador bloquear a solicitação, use `F` ou o botão de tela cheia.

Todo o conteúdo e os controles funcionam sem internet. Os links para as fontes oficiais precisam de conexão para abrir as páginas externas.

## Controles

| Tecla | Ação |
| --- | --- |
| `→`, `Espaço` ou `Page Down` | Revela o próximo item e, quando não houver mais, avança o slide |
| `←` ou `Page Up` | Oculta a última revelação e, depois, volta o slide |
| `M` | Abre o menu de slides |
| `R` | Abre as referências |
| `P` | Abre as notas do apresentador |
| `F` | Alterna tela cheia |
| `Home` | Reinicia a apresentação |
| `Esc` | Fecha menus ou painéis |

Em tela cheia, pressione `F` para sair. O navegador também permite sair com `Esc`.

Os botões de navegação também funcionam com o mouse. O checklist do slide 8 é interativo e a marcação vale durante a sessão atual.

## Editar a identificação

Na apresentação HTML, clique nos campos sublinhados de **Escola**, **Estudantes** e **Município** da capa e do encerramento e digite por cima do texto. Os valores ficam salvos neste dispositivo e aparecem nos dois slides correspondentes.

No PowerPoint, edite os campos entre colchetes nos slides 1 e 10. Todo o texto e os diagramas foram montados com caixas de texto e formas editáveis. A apresentação PowerPoint é estática, sem animações nativas; as transições, revelações progressivas e demais animações funcionam na versão HTML.

Para trocar cores, consulte as variáveis no início de `styles.css`. Para editar a lista de slides, altere as seções em `index.html` e os títulos/notas correspondentes no início de `app.js`.

## Acessibilidade e apresentação

- Layout principal em proporção 16:9.
- Navegação por teclado e menu com acesso direto aos slides.
- Movimento reduzido respeita `prefers-reduced-motion` do sistema.
- As ilustrações são esquemáticas e educativas, não representam dados locais ou diagnóstico.
- O painel de notas e o painel de referências não contam como slides adicionais.

## Conteúdo de saúde

Os sinais de alerta da dengue pedem atendimento médico imediato. A apresentação orienta a não se automedicar e não substitui a avaliação de um profissional de saúde. As metas do slide 9 são objetivos propostos, não resultados alcançados.

Confira as fontes em [REFERENCIAS.md](REFERENCIAS.md).

## GitHub Pages

Publique `index.html`, `styles.css`, `app.js` e a pasta `assets` juntos na mesma pasta do site. No GitHub, configure Pages para usar essa pasta como origem. O site é estático e não precisa de servidor ou dependências externas.
