let listaPublicaciones = [];
const modal = document.getElementById('modal-publicacion');

async function cargarPortfolio() {
    try {
        const respuesta = await fetch('./publicaciones.json');
        listaPublicaciones = await respuesta.json();

        const contenedor = document.getElementById('contenedor-dibujos');

        // Agregamos el evento onclick pasando el índice (posición) del dibujo
        contenedor.innerHTML = listaPublicaciones.map((publi, index) => `
            <article class="tarjeta" onclick="abrirModal(${index})">
                <img src="${publi.imagen}" alt="${publi.titulo}">
                <h3>${publi.titulo}</h3>
            </article>
        `).join('');

    } catch (error) {
        console.error("Error al cargar las publicaciones:", error);
    }
}

// Función para rellenar y abrir el modal
function abrirModal(index) {
    const publi = listaPublicaciones[index];
    
    document.getElementById('modal-img').src = publi.imagen;
    document.getElementById('modal-img').alt = publi.titulo;
    document.getElementById('modal-titulo').textContent = publi.titulo;
    document.getElementById('modal-descripcion').textContent = publi.descripcion;
    
    modal.showModal(); // Método nativo de <dialog> para abrir centrado y con fondo oscuro
}

// Cerrar con el botón X
document.getElementById('cerrar-modal').addEventListener('click', () => {
    modal.close();
});

// Cerrar si el usuario hace clic fuera de la caja blanca (en el fondo oscuro)
modal.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        modal.close();
    }
});

cargarPortfolio();
