// Gestión del Modal
const modal = document.getElementById("demoModal");

function openModal() {
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Manejo de Formulario
document.getElementById('demoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aquí se capturaría la información para clientes o leads
    const hotelName = this.querySelector('input[type="text"]').value;
    
    alert(`¡Solicitud enviada! Un asesor contactará al hotel "${hotelName}" en menos de 24 horas.`);
    closeModal();
    this.reset();
});

// Efecto simple de scroll para el Header
window.onscroll = function() {
    const header = document.querySelector('header');
    if (window.pageYOffset > 50) {
        header.style.padding = "0.5rem 10%";
    } else {
        header.style.padding = "1rem 10%";
    }
};