---
font: Calibri
headingFont: Arial
fontSize: 12
headingSize: 16
lineSpacing: 1.5
paragraphSpacing: 12
align: justify
titleAlign: center
---

# PetShop Amigo Fiel - Fase 2

Sistema web desenvolvido para a disciplina **Fundamentos de Sistemas Web**, do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)**.

## Resumo da Solução

O projeto consiste em um site estático para o PetShop Amigo Fiel, composto por cinco páginas HTML interligadas. Na Fase 2, o sistema recebeu melhorias visuais com CSS e Bootstrap, interatividade com JavaScript, carrossel de imagens, formulário de cadastro de cliente e pet, agendamento de serviços e recursos de acessibilidade.

## Decisões Técnicas

- **HTML5 semântico**: uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<fieldset>` e `<legend>`.
- **Bootstrap 5.3 via CDN**: utilizado para responsividade, menu colapsável, carrossel, cards e formulários.
- **CSS personalizado**: arquivo `css/style.css` com ajustes de cores, foco visível, skip link e responsividade.
- **JavaScript externo**: arquivo `js/script.js` com relógio ao vivo, cálculo de valor estimado, validação de data e feedback de formulários.
- **Separação de responsabilidades**: HTML, CSS e JavaScript em arquivos distintos.
- **Imagens via placeholder**: serviço `placehold.co` para ilustrar produtos e carrossel sem dependência de arquivos locais.
- **Acessibilidade**: skip link, textos alternativos descritivos, labels associados, foco visível e mensagens com `aria-live`.

## Estrutura do Projeto

```
fase-1-faculdade/
├── ajuda.txt
├── cadastro-agendamento.html
├── contato.html
├── index.html
├── produtos.html
├── README.md
├── routes.js
├── serviços.htl
└── styles.css
```

## Instruções de Execução

1. Faça o download de todos os arquivos e pastas do projeto.
2. Mantenha a estrutura de pastas original.
3. Abra o arquivo `index.html` em um navegador web (Google Chrome, Firefox, Edge etc.).
4. Utilize o menu de navegação para acessar as demais páginas.

> **Nota:** é necessária conexão com a internet para o carregamento do Bootstrap e das imagens placeholder.

## Requisitos da Fase 2 Atendidos

| Requisito | Status |
|-----------|--------|
| Integração com CSS/Bootstrap e JavaScript | ✅ Atendido |
| Carrossel de imagens com Bootstrap | ✅ Atendido |
| Função temporal JavaScript (relógio) | ✅ Atendido |
| Formulário de cadastro de cliente e pet | ✅ Atendido |
| Agendamento com escolha de serviço e modalidade | ✅ Atendido |
| Uso de calendário e horário para agendamento | ✅ Atendido |
| Acessibilidade (alt, labels, foco, skip link) | ✅ Atendido |
| Ajuda e README atualizados | ✅ Atendido |