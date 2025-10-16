# Projeto Interativo com JavaScript, Flexbox e Box Model

## Descrição do Projeto

Este é um projeto de front-end abrangente criado para demonstrar a integração de HTML5, CSS3 e JavaScript moderno. O projeto parte de uma base sólida que explora conceitos avançados de layout com **Flexbox** e o **Box Model**, e a expande com dez funcionalidades interativas implementadas em JavaScript.

O objetivo é fornecer um exemplo prático e bem documentado de como construir uma página web dinâmica, responsiva e com boa experiência de usuário, seguindo as melhores práticas de desenvolvimento.

---

## Estrutura do Projeto

O projeto é composto pelos seguintes arquivos:

-   `index.html`: A estrutura principal da página, contendo todos os elementos visíveis. É semanticamente organizado com `header`, `main`, `section`, `footer`, e inclui elementos específicos para as interações de JavaScript.
-   `style.css`: O arquivo de estilização. Ele contém um reset básico, variáveis de CSS para theming (modo claro/escuro), estilos para layout com Flexbox, regras para todos os componentes interativos e media queries para garantir a responsividade em dispositivos móveis.
-   `script.js`: O cérebro do projeto. Contém todo o código JavaScript para as dez funcionalidades, devidamente organizado em funções e com comentários detalhados.
-   `Readme.md`: Este arquivo, que serve como documentação completa.

---

## Funcionalidades JavaScript Implementadas

Aqui está a lista completa das 10 funcionalidades adicionadas ao projeto.

### 1. Mudar Texto do Cabeçalho
-   **Descrição**: Ao clicar no botão "Mudar Texto do Cabeçalho", o título principal (`<h1>`) da página é alterado dinamicamente para "JavaScript em Ação!".
-   **Objetivo Didático**: Demonstrar a manipulação mais básica do DOM: selecionar um elemento e alterar seu conteúdo de texto (`textContent`).
-   **Trecho de Código**:
    ```javascript
    const btnMudarTexto = document.getElementById('btnMudarTexto');
    const h1 = document.querySelector('.cabecalho h1');
    btnMudarTexto.addEventListener('click', () => {
        h1.textContent = 'JavaScript em Ação!';
    });
    ```

### 2. Destaque de Item com Mouseover
-   **Descrição**: Ao passar o mouse sobre qualquer um dos 20 itens no container Flexbox, uma classe CSS (`.highlight`) é adicionada, aplicando um efeito visual de destaque (como uma borda ou sombra colorida). O efeito é removido quando o mouse sai do item.
-   **Objetivo Didático**: Ensinar o uso de `querySelectorAll` para selecionar múltiplos elementos e adicionar `event listeners` (`mouseover` e `mouseout`) a cada um deles.

### 3. Alternar Visibilidade de uma Seção (Toggle)
-   **Descrição**: O botão "Mostrar/Ocultar Seção Conceitos" permite ao usuário exibir ou esconder a seção de conteúdo sobre conceitos fundamentais. O texto do botão também é atualizado para refletir a ação disponível.
-   **Objetivo Didático**: Manipular a propriedade `style.display` para controlar a visibilidade de elementos.

### 4. Exibir Coordenadas do Clique do Mouse
-   **Descrição**: A cada clique em qualquer lugar da página, as coordenadas X e Y do cursor são capturadas e exibidas em uma barra de status no rodapé.
-   **Objetivo Didático**: Introduzir o objeto `event` que é passado para os `event listeners`, permitindo o acesso a informações detalhadas sobre a interação do usuário.

### 5. Adicionar um Novo Elemento Dinamicamente
-   **Descrição**: Clicar no botão "Adicionar Novo Item ao Flexbox" cria um novo elemento `<div>` com as classes `.item` e `.item-novo`, adiciona um texto a ele e o insere no final do container Flexbox.
-   **Objetivo Didático**: Ensinar a criação (`document.createElement`), estilização (`classList.add`) e inserção (`appendChild`) de elementos no DOM em tempo real.

### 6. Toggle de Modo Escuro (Dark Mode)
-   **Descrição**: Um interruptor (toggle switch) permite alternar entre um tema claro (padrão) e um tema escuro. A mudança é aplicada a toda a página através da adição de uma classe `.dark-mode` ao `<body>`.
-   **Objetivo Didático**: Utilização de variáveis CSS para theming e manipulação de classes no elemento `body` para uma mudança de estilo global.

### 7. Validação de Formulário
-   **Descrição**: O formulário de contato possui validação no lado do cliente. Ele impede o envio se os campos de nome, e-mail ou mensagem estiverem vazios, ou se o e-mail não tiver um formato válido. Mensagens de erro são exibidas abaixo dos campos inválidos.
-   **Objetivo Didático**: Prevenir a ação padrão de um evento (`event.preventDefault()`) e implementar lógica de validação para melhorar a usabilidade e a integridade dos dados.

### 8. Contador de Caracteres em Textarea
-   **Descrição**: Abaixo do campo de mensagem no formulário, um contador exibe em tempo real o número de caracteres restantes (de um máximo de 150).
-   **Objetivo Didático**: Usar o evento `input` para responder imediatamente à digitação do usuário e fornecer feedback em tempo real.

### 9. Botão "Voltar ao Topo"
-   **Descrição**: Um botão com uma seta para cima aparece no canto inferior direito da tela quando o usuário rola a página para baixo. Clicar neste botão leva o usuário de volta ao topo da página com uma animação de rolagem suave.
-   **Objetivo Didático**: Trabalhar com o evento `scroll` da janela (`window`) e usar o método `window.scrollTo()` com a opção `behavior: 'smooth'` para criar uma navegação mais fluida.

### 10. Salvar Preferência de Tema no `localStorage`
-   **Descrição**: A escolha do usuário entre o modo claro e escuro é salva no `localStorage` do navegador. Isso significa que, se o usuário fechar e reabrir a página, o tema selecionado anteriormente será carregado automaticamente.
-   **Objetivo Didático**: Introduzir o conceito de persistência de dados no lado do cliente com a Web Storage API (`localStorage.setItem()` e `localStorage.getItem()`).

---

## Guia de Versionamento: Git e GitHub no VS Code

Siga estes passos para inicializar o versionamento do projeto e publicá-lo em um repositório no GitHub.

1.  **Abra o Terminal no VS Code**:
    -   Vá para `Terminal` > `New Terminal` (ou use o atalho `Ctrl+` \`).

2.  **Inicialize o Repositório Git Local**:
    -   Execute o comando abaixo. Isso criará uma pasta oculta `.git` no seu projeto, que rastreará todas as mudanças.
    ```bash
    git init
    ```

3.  **Adicione os Arquivos ao "Stage"**:
    -   Este comando prepara todos os arquivos do projeto (`index.html`, `style.css`, `script.js`, `Readme.md`) para serem incluídos no primeiro "commit" (uma fotografia do estado atual do código).
    ```bash
    git add .
    ```

4.  **Realize o Primeiro Commit**:
    -   Salve as mudanças no histórico do Git com uma mensagem descritiva.
    ```bash
    git commit -m "Commit inicial: Estrutura do projeto com HTML, CSS e 10 funcionalidades JS"
    ```

5.  **Crie um Repositório Remoto no GitHub**:
    -   Acesse sua conta no [GitHub](https://github.com).
    -   Clique em "New" para criar um novo repositório.
    -   Dê um nome ao repositório (ex: `projeto-flexbox-javascript`), mantenha-o público e **não** inicialize com um README, .gitignore ou licença (pois você já tem esses arquivos localmente).
    -   Clique em "Create repository".

6.  **Conecte seu Repositório Local ao Remoto**:
    -   O GitHub fornecerá um link. Copie o comando que começa com `git remote add origin...` e cole-o no seu terminal. Ele se parecerá com isto (substitua `SEU_USUARIO` e `NOME_REPO`):
    ```bash
    git remote add origin [https://github.com/SEU_USUARIO/NOME_REPO.git](https://github.com/SEU_USUARIO/NOME_REPO.git)
    ```

7.  **Renomeie a Branch Principal (Boa Prática)**:
    -   É uma convenção moderna usar `main` como o nome da branch principal em vez de `master`.
    ```bash
    git branch -M main
    ```

8.  **Publique seu Código no GitHub**:
    -   Finalmente, envie seu commit para o repositório no GitHub. O `-u` define o `origin main` como o destino padrão para futuros `git push`.
    ```bash
    git push -u origin main
    ```

Pronto! Seu projeto agora está versionado localmente e publicado no GitHub.