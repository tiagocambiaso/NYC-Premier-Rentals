// 1. Buscamos los elementos en el HTML y los guardamos en "variables"
const modal = document.getElementById("propertyModal");
const closeBtn = document.querySelector(".close-btn");

// 2. Esta función "despierta" al modal
function openModal(titulo, imagen) {
    // Buscamos el h2 del modal y le cambiamos el texto por el que recibimos
    document.getElementById("modalTitle").innerText = titulo;
    
    // Buscamos la imagen del modal y le cambiamos la ruta (src)
    document.getElementById("modalImg").src = imagen;
    
    // Cambiamos el CSS de "none" a "block" para que aparezca
    modal.style.display = "block";
}

// 3. Cuando el usuario hace clic en la X, escondemos el modal
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// 4. Si el usuario hace clic fuera de la cajita blanca (en el fondo oscuro), se cierra
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}