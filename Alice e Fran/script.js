// Função principal para mostrar uma seção e esconder as outras
function showSection(sectionId) {
    const screens = document.querySelectorAll('.screen, .content-section');
    screens.forEach(screen => {
        // Esconde todas as telas
        screen.classList.add('hidden');
        screen.style.opacity = '0';
    });

    // Mostra a tela desejada com um pequeno delay para a transição
    const targetScreen = document.getElementById(sectionId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        setTimeout(() => {
            targetScreen.style.opacity = '1';
        }, 50);
    }
}

// Lógica de navegação

// Botão "YES PLEASE" (Boas-Vindas -> Menu Principal)
document.getElementById('yes-button').addEventListener('click', () => {
    showSection('main-menu-screen');
});

// Botão "NO THANKS" (Boas-Vindas -> Tela de Rejeição)
document.getElementById('no-button').addEventListener('click', () => {
    showSection('rejection-screen');
});

// Botão "TRY AGAIN" (Tela de Rejeição -> Menu Principal)
document.getElementById('try-again-button').addEventListener('click', () => {
    showSection('main-menu-screen');
});


// Inicialização: Garante que apenas a tela de boas-vindas esteja visível ao carregar
document.addEventListener('DOMContentLoaded', () => {
    showSection('welcome-screen');
});