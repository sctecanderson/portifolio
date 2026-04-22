// Inicializa os ícones do Lucide
lucide.createIcons();

// Lógica do Dark Mode
const btn = document.getElementById('dark-mode-toggle');
if (btn) {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
}

// Lógica para Transição Suave das Seções (Fade-in ao rolar)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Seleciona todas as seções para o efeito, exceto a Hero (que deve aparecer de imediato)
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});