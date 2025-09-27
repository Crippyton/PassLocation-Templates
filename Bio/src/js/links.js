document.addEventListener("DOMContentLoaded", function() {
    // Função do relógio digital
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const currentTime = `${hours}:${minutes}:${seconds}`;
        
        // Verifique se o elemento 'clock' existe antes de atualizá-lo
        const clock = document.getElementById('clock');
        if (clock) clock.textContent = currentTime;
    }

    // Atualiza o relógio a cada segundo
    setInterval(updateClock, 1000);
    updateClock(); // Inicializa o relógio imediatamente

    // Ações para os links
    const links = document.querySelectorAll('.link-btn');
    links.forEach(link => {
        link.addEventListener('click', function() {
            console.log(`Clicou no link: ${this.textContent}`);
        });
    });
});