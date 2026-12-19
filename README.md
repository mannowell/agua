# Água Mineral Oliveira — Distribuidor Oliveira

Landing page (web + PWA instalável) para garrafão de água mineral de 20 litros,
originalmente pensada para a Cidade Operária, São Luís — MA, Brasil.

> **Versão demonstrativa / peça de portfólio.** O repositório não regista preço
> nem contacto atual confirmados, por isso esta versão **não apresenta preço,
> telefone/WhatsApp, endereço exato, horário nem mapa**, e **não envia pedidos**.
> As marcas citadas (Água Cocais e Lençóis Maranhenses) são as que já constavam
> no repositório e estão assinaladas como **por confirmar**. Nada aqui é dado
> inventado apresentado como real.

## Funcionalidades

- **Slider de 5 slides** (início, produto, cobertura, como pedir, preparar
  pedido): setas, indicadores, teclado (←/→), swipe e hash na URL
  (`#produto`, `#cobertura`, `#como-pedir`, `#pedido`).
- **Preparar pedido:** quantidade de garrafões (1–99) e resumo para copiar,
  com aviso explícito de que nenhum pedido é enviado.
- **PWA instalável e offline:** manifest, service worker e ícones gerados por
  código (`scripts/generate-icons.py`, só biblioteca padrão do Python).
- **Sem dependências externas:** sem CDN, sem fontes remotas, sem hotlinks de
  imagens de terceiros — funciona offline depois da primeira visita.
- **Acessibilidade:** botões reais com `aria-label`, foco visível, zoom livre,
  `prefers-reduced-motion`, slides inativos fora da navegação (`inert`).

## Estrutura

```
agua/
  index.html              # página (5 slides)
  styles.css
  js/utils.js             # lógica pura do slider/resumo (testável)
  js/app.js               # DOM: slider, quantidade, copiar, service worker
  icon.svg                # ilustração própria (gota)
  manifest.webmanifest
  sw.js
  scripts/generate-icons.py
  tests/utils.test.mjs
  vercel.json             # build gratuito: gera os ícones PNG
  LICENSE                 # MIT
```

## Como visualizar

Sirva a pasta com qualquer servidor estático (o service worker e os módulos
ES exigem `http://`, não `file://`):

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Testes

```bash
node --test tests/utils.test.mjs
```

## Por confirmar antes de usar como loja real

1. Preço atual do garrafão de 20L e condições de entrega.
2. Contacto real (telefone/WhatsApp) e horário de atendimento.
3. Endereço, área de cobertura e marcas efetivamente vendidas.
4. Foto real do produto (hoje é uma ilustração própria).
5. Só depois ligar o envio de pedidos ao canal confirmado.

## Autor

**Wellison Oliveira** ([@mannowell](https://github.com/mannowell)) — licença [MIT](LICENSE).
