'use strict'

const switcher = document.querySelector('.btn');

// O evento de clique
switcher.addEventListener('click', function() {
    // Alterna a classe dark-theme no body
    document.body.classList.toggle('dark-theme');

    // Verifica se o modo dark está ativo agora
    const isDark = document.body.classList.contains('dark-theme');

    if (isDark) {
        this.textContent = 'Light☀️'; // Se está escuro, botão oferece o claro
    } else {
        this.textContent = 'Dark🌙';  // Se está claro, botão oferece o escuro
    }

    console.log('Modo escuro ativo: ' + isDark);
});
