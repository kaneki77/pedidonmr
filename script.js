const btnSim = document.getElementById('sim');
const btnNao = document.getElementById('nao');
const respostaSim = document.getElementById('resposta-sim');

// Função para calcular a nova posição do botão "Não"
const moveNaoButton = (e) => {
    const btnRect = btnNao.getBoundingClientRect();
    const cursorX = e.clientX;
    const cursorY = e.clientY;

    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    const deltaX = cursorX - btnCenterX;
    const deltaY = cursorY - btnCenterY;

    // Define uma área de "fuga" ao redor do botão
    const escapeDistance = 100;

    // Se o mouse estiver perto, move o botão
    if (Math.abs(deltaX) < escapeDistance && Math.abs(deltaY) < escapeDistance) {
        const newX = btnRect.left + (deltaX > 0 ? -15 : 15);
        const newY = btnRect.top + (deltaY > 0 ? -15 : 15);

        // Garante que o botão não saia da tela
        const newLeft = Math.min(Math.max(0, newX), window.innerWidth - btnRect.width);
        const newTop = Math.min(Math.max(0, newY), window.innerHeight - btnRect.height);
        
        btnNao.style.left = `${newLeft}px`;
        btnNao.style.top = `${newTop}px`;
    }
};

btnNao.addEventListener('mouseover', () => {
    btnNao.style.position = 'absolute';
    document.body.addEventListener('mousemove', moveNaoButton);
});

btnSim.addEventListener('click', () => {
    // Remove o ouvinte de evento de movimento do mouse para parar a fuga
    document.body.removeEventListener('mousemove', moveNaoButton);
    
    // Esconde o botão de Não com uma animação
    btnNao.classList.add('nao-desaparece');

    // Faz o botão de Sim crescer e sumir com as animações
    btnSim.classList.add('sim-grow');

    setTimeout(() => {
        // Remove os botões
        btnSim.style.display = 'none';
        btnNao.style.display = 'none';

        // Mostra a resposta "Sim"
        respostaSim.classList.remove('hidden');
        setTimeout(() => {
            respostaSim.classList.add('visible');
        }, 50);
    }, 1000); // Aguarda a animação do botão Sim terminar
});