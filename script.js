function explorar() {
    const sobreSection = document.getElementById('sobre');
    sobreSection.scrollIntoView({ behavior: 'smooth' });
}

// Feedback do formulário
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    form.reset();
});
