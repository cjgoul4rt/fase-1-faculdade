// Atualiza a data e a hora em todas as páginas que possuem o elemento #relogio
function atualizarRelogio() {
    const relogio = document.getElementById('relogio');
    if (!relogio) return;

    const agora = new Date();
    const data = agora.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    relogio.textContent = `${data} - ${hora}`;
}

// Configura o campo de data para não permitir datas anteriores a hoje
function configurarDataMinima() {
    const campoData = document.getElementById('dataAgendamento');
    if (!campoData) return;

    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');

    campoData.min = `${ano}-${mes}-${dia}`;
}

// Calcula o valor estimado do agendamento conforme serviço e modalidade escolhidos
function calcularValorEstimado() {
    const servico = document.querySelector('input[name="servico"]:checked');
    const modalidade = document.querySelector('input[name="modalidade"]:checked');
    const spanValor = document.getElementById('valorEstimado');

    if (!servico || !modalidade || !spanValor) return;

    let valor = 0;

    if (servico.value === 'banho') {
        valor = modalidade.value === 'tele-busca' ? 75 : 50;
    } else if (servico.value === 'banho-tosa') {
        valor = modalidade.value === 'tele-busca' ? 120 : 90;
    }

    spanValor.textContent = `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

// Valida o formulário de agendamento antes de exibir a confirmação
function validarFormularioAgendamento(evento) {
    evento.preventDefault();

    const campoData = document.getElementById('dataAgendamento');
    const erroData = document.getElementById('erroData');
    const mensagem = document.getElementById('mensagemConfirmacao');

    const dataSelecionada = new Date(campoData.value + 'T00:00:00');
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataSelecionada < hoje) {
        erroData.classList.remove('d-none');
        campoData.focus();
        return;
    } else {
        erroData.classList.add('d-none');
    }

    const nomeCliente = document.getElementById('nomeCliente').value.trim();

    mensagem.className = 'mt-4 alert alert-success';
    mensagem.textContent = `Obrigado, ${nomeCliente}! Seu agendamento foi simulado com sucesso. Lembre-se: este formulário é demonstrativo e não armazena dados reais.`;
    mensagem.classList.remove('d-none');
    mensagem.focus();
}

// Simula o envio do formulário de contato
function validarFormularioContato(evento) {
    evento.preventDefault();

    const mensagem = document.getElementById('mensagemContato');
    if (!mensagem) return;

    mensagem.className = 'alert alert-success';
    mensagem.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    mensagem.classList.remove('d-none');
}

// Associa os eventos após o carregamento completo da página
document.addEventListener('DOMContentLoaded', function () {
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);

    configurarDataMinima();

    const inputsServico = document.querySelectorAll('input[name="servico"]');
    const inputsModalidade = document.querySelectorAll('input[name="modalidade"]');

    inputsServico.forEach(input => input.addEventListener('change', calcularValorEstimado));
    inputsModalidade.forEach(input => input.addEventListener('change', calcularValorEstimado));

    const formAgendamento = document.getElementById('formAgendamento');
    if (formAgendamento) {
        formAgendamento.addEventListener('submit', validarFormularioAgendamento);
    }

    const formContato = document.getElementById('formContato');
    if (formContato) {
        formContato.addEventListener('submit', validarFormularioContato);
    }
});
