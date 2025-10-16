/**
 * @file script.js
 * @description Script principal para todas as funcionalidades interativas da página.
 * O código é executado após o carregamento completo do DOM para garantir que todos os
 * elementos HTML estejam disponíveis para manipulação.
 */

document.addEventListener('DOMContentLoaded', () => {

    // Contador para novos itens, para garantir que tenham um número único.
    let novoItemContador = 21;

    // ===================================================================================
    // FUNÇÃO 1: Mudar o Texto do Cabeçalho ao Clicar em um Botão
    // Objetivo: Demonstrar manipulação básica do DOM (conteúdo de um elemento).
    // ===================================================================================
    function configurarBotaoMudarTexto() {
        const btnMudarTexto = document.getElementById('btnMudarTexto');
        const h1 = document.querySelector('.cabecalho h1');
        
        if (btnMudarTexto && h1) {
            btnMudarTexto.addEventListener('click', () => {
                h1.textContent = 'JavaScript em Ação!';
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 2: Destaque de Item com Mouseover/Mouseout
    // Objetivo: Demonstrar como adicionar e remover classes CSS em resposta a eventos do mouse.
    // ===================================================================================
    function configurarDestaqueItens() {
        const itens = document.querySelectorAll('.item');
        itens.forEach(item => {
            item.addEventListener('mouseover', () => {
                item.classList.add('highlight');
            });
            item.addEventListener('mouseout', () => {
                item.classList.remove('highlight');
            });
        });
    }
    
    // ===================================================================================
    // FUNÇÃO 3: Alternar a Visibilidade de uma Seção (Toggle)
    // Objetivo: Mostrar como manipular a propriedade 'display' de um elemento.
    // ===================================================================================
    function configurarToggleVisibilidade() {
        const btnToggle = document.getElementById('btnToggleConceitos');
        const secaoConceitos = document.getElementById('conceitos');
        
        if (btnToggle && secaoConceitos) {
            btnToggle.addEventListener('click', () => {
                if (secaoConceitos.style.display === 'none') {
                    secaoConceitos.style.display = 'block';
                    btnToggle.textContent = 'Ocultar Seção Conceitos';
                } else {
                    secaoConceitos.style.display = 'none';
                    btnToggle.textContent = 'Mostrar Seção Conceitos';
                }
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 4: Exibir Coordenadas do Clique do Mouse
    // Objetivo: Trabalhar com o objeto 'event' para capturar informações do usuário.
    // ===================================================================================
    function configurarExibicaoCoordenadas() {
        const display = document.getElementById('coords-display');
        if(display) {
            document.body.addEventListener('click', (event) => {
                const x = event.clientX;
                const y = event.clientY;
                display.textContent = `X: ${x}, Y: ${y}`;
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 5: Adicionar um Novo Elemento Dinamicamente
    // Objetivo: Demonstrar a criação e inserção de novos elementos no DOM.
    // ===================================================================================
    function configurarAdicaoDeItem() {
        const btnAdicionar = document.getElementById('btnAdicionarItem');
        const container = document.querySelector('.container-flex');
        
        if (btnAdicionar && container) {
            btnAdicionar.addEventListener('click', () => {
                const novoItem = document.createElement('div');
                novoItem.classList.add('item', 'item-novo');
                novoItem.textContent = `Item ${novoItemContador++}: Criado via JS`;
                
                // Adiciona os mesmos eventos de mouseover/mouseout aos novos itens
                novoItem.addEventListener('mouseover', () => novoItem.classList.add('highlight'));
                novoItem.addEventListener('mouseout', () => novoItem.classList.remove('highlight'));
                
                container.appendChild(novoItem);
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 6 (EXTRA): Toggle de Modo Escuro (Dark Mode)
    // Objetivo: Manipular classes no 'body' para aplicar um tema diferente e usar localStorage.
    // ===================================================================================
    function configurarModoEscuro() {
        const toggle = document.getElementById('checkbox');
        const body = document.body;

        if (toggle && body) {
            // Verifica a preferência salva no localStorage ao carregar a página
            if (localStorage.getItem('theme') === 'dark') {
                body.classList.add('dark-mode');
                toggle.checked = true;
            }
            
            toggle.addEventListener('change', () => {
                if (toggle.checked) {
                    body.classList.add('dark-mode');
                    localStorage.setItem('theme', 'dark'); // Salva a preferência
                } else {
                    body.classList.remove('dark-mode');
                    localStorage.setItem('theme', 'light'); // Salva a preferência
                }
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 7 (EXTRA): Validação de Formulário
    // Objetivo: Impedir o envio de um formulário se os campos não forem válidos.
    // ===================================================================================
    function configurarValidacaoFormulario() {
        const form = document.getElementById('formContato');
        
        if (form) {
            form.addEventListener('submit', (event) => {
                event.preventDefault(); // Impede o envio padrão
                
                let isValid = true;
                const nome = document.getElementById('nome');
                const email = document.getElementById('email');
                const mensagem = document.getElementById('mensagem');
                
                // Valida Nome
                if (nome.value.trim() === '') {
                    mostrarErro(nome, 'O campo nome é obrigatório.');
                    isValid = false;
                } else {
                    removerErro(nome);
                }

                // Valida E-mail
                if (email.value.trim() === '') {
                    mostrarErro(email, 'O campo e-mail é obrigatório.');
                    isValid = false;
                } else if (!validarEmail(email.value)) {
                    mostrarErro(email, 'Por favor, insira um e-mail válido.');
                    isValid = false;
                } else {
                    removerErro(email);
                }

                // Valida Mensagem
                if (mensagem.value.trim() === '') {
                    mostrarErro(mensagem, 'O campo mensagem é obrigatório.');
                    isValid = false;
                } else {
                    removerErro(mensagem);
                }
                
                if (isValid) {
                    alert('Formulário enviado com sucesso!');
                    form.reset();
                    // Atualiza o contador de caracteres para o estado inicial
                    document.getElementById('contador').textContent = '150';
                }
            });
        }
    }
    
    // Funções auxiliares para validação
    function mostrarErro(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.mensagem-erro');
        input.classList.add('error');
        errorDisplay.textContent = message;
        errorDisplay.style.display = 'block';
    }
    function removerErro(input) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.mensagem-erro');
        input.classList.remove('error');
        errorDisplay.style.display = 'none';
    }
    function validarEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // ===================================================================================
    // FUNÇÃO 8 (EXTRA): Contador de Caracteres em Textarea
    // Objetivo: Fornecer feedback em tempo real para o usuário em um campo de formulário.
    // ===================================================================================
    function configurarContadorCaracteres() {
        const mensagemTextarea = document.getElementById('mensagem');
        const contadorDisplay = document.getElementById('contador');
        const maxLength = 150;

        if (mensagemTextarea && contadorDisplay) {
            mensagemTextarea.setAttribute('maxlength', maxLength);
            mensagemTextarea.addEventListener('input', () => {
                const caracteresRestantes = maxLength - mensagemTextarea.value.length;
                contadorDisplay.textContent = caracteresRestantes;
            });
        }
    }

    // ===================================================================================
    // FUNÇÃO 9 (EXTRA): Botão "Voltar ao Topo"
    // Objetivo: Melhorar a experiência do usuário em páginas longas, usando eventos de scroll.
    // ===================================================================================
    function configurarBotaoVoltarTopo() {
        const btn = document.getElementById('btnVoltarTopo');
        if (btn) {
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) { // Mostra o botão após rolar 300px
                    btn.classList.add('show');
                } else {
                    btn.classList.remove('show');
                }
            });
            
            btn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth' // Rolagem suave
                });
            });
        }
    }
    
    // ===================================================================================
    // FUNÇÃO 10 (EXTRA): Salvar Preferência de Tema no localStorage (integrada na função 6)
    // Objetivo: Persistir dados simples no navegador do cliente.
    // Detalhe: A lógica de salvar e carregar do localStorage já foi adicionada
    // diretamente na função `configurarModoEscuro` para manter o código coeso.
    // Este comentário serve como um marcador formal para a décima funcionalidade.
    // ===================================================================================


    // ===================================================================================
    // INICIALIZAÇÃO DE TODAS AS FUNÇÕES
    // ===================================================================================
    function init() {
        configurarBotaoMudarTexto();
        configurarDestaqueItens();
        configurarToggleVisibilidade();
        configurarExibicaoCoordenadas();
        configurarAdicaoDeItem();
        configurarModoEscuro();
        configurarValidacaoFormulario();
        configurarContadorCaracteres();
        configurarBotaoVoltarTopo();
    }

    // ===================================================================================
    // FUNÇÃO 11: Implementação do Web Storage API Demo
    // Objetivo: Demonstrar o uso do localStorage para armazenamento persistente
    // ===================================================================================
    function salvarNoLocalStorage() {
        const input = document.getElementById('storageInput');
        const display = document.getElementById('storedContent');
        
        if (input && display) {
            const valor = input.value;
            localStorage.setItem('demoStorage', valor);
            display.textContent = `Valor armazenado: ${valor}`;
            input.value = '';
        }
    }

    // ===================================================================================
    // FUNÇÃO 12: Implementação da Geolocalização
    // Objetivo: Demonstrar o uso da API de Geolocalização
    // ===================================================================================
    function obterLocalizacao() {
        const display = document.getElementById('locationInfo');
        
        if (display && 'geolocation' in navigator) {
            display.textContent = 'Obtendo localização...';
            
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;
                    display.textContent = `Latitude: ${latitude}, Longitude: ${longitude}`;
                },
                (error) => {
                    display.textContent = `Erro ao obter localização: ${error.message}`;
                }
            );
        } else {
            display.textContent = 'Geolocalização não suportada';
        }
    }

    // ===================================================================================
    // FUNÇÃO 13: Demonstração do Canvas API
    // Objetivo: Criar uma animação simples usando Canvas
    // ===================================================================================
    function iniciarAnimacaoCanvas() {
        const canvas = document.getElementById('demoCanvas');
        if (canvas && canvas.getContext) {
            const ctx = canvas.getContext('2d');
            let x = 0;
            
            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.beginPath();
                ctx.arc(x, 100, 20, 0, Math.PI * 2);
                ctx.fillStyle = '#4CAF50';
                ctx.fill();
                
                x = (x + 2) % canvas.width;
                requestAnimationFrame(animate);
            }
            
            animate();
        }
    }

    // ===================================================================================
    // FUNÇÃO 14: Intersection Observer Demo
    // Objetivo: Adicionar animações quando elementos entram na viewport
    // ===================================================================================
    function configurarIntersectionObserver() {
        const options = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, options);

        document.querySelectorAll('.elemento-observado').forEach(el => observer.observe(el));
    }

    // Adiciona as novas funções à inicialização
    function initExtra() {
        iniciarAnimacaoCanvas();
        configurarIntersectionObserver();
    }

    init(); // Executa a função de inicialização principal
    initExtra(); // Executa as funções extras
});