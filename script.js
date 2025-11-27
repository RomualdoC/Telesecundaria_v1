// Animación de carga
document.addEventListener('DOMContentLoaded', function() {
     // Elementos del DOM
            const carrusel = document.querySelector('.carrusel');
            const slides = document.querySelectorAll('.slide');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            const indicadores = document.querySelectorAll('.indicador');
            // Variables de estado
            let indiceActual = 0;
            const totalSlides = slides.length;
            let intervalo;
            
            // Función para actualizar el carrusel
            function actualizarCarrusel() {
                carrusel.style.transform = `translateX(-${indiceActual * 100}%)`;
            // Actualizar indicadores
                indicadores.forEach((indicador, index) => {
                    if (index === indiceActual) {
                        indicador.classList.add('activo');
                    } else {
                        indicador.classList.remove('activo');
                    }
                });
            }
            // Navegación: Siguiente
            function siguienteSlide() {
                indiceActual = (indiceActual + 1) % totalSlides;
                actualizarCarrusel();
                reiniciarIntervalo();
            }
            // Navegación: Anterior
            function anteriorSlide() {
                indiceActual = (indiceActual - 1 + totalSlides) % totalSlides;
                actualizarCarrusel();
                reiniciarIntervalo();
            }
            
            // Event listeners para botones
            nextBtn.addEventListener('click', siguienteSlide);
            prevBtn.addEventListener('click', anteriorSlide);
            // Navegación por indicadores
            indicadores.forEach((indicador, index) => {
                indicador.addEventListener('click', () => {
                    indiceActual = index;
                    actualizarCarrusel();
                    reiniciarIntervalo();
                });
            });
            
            // Función para reiniciar el intervalo automático
            function reiniciarIntervalo() {
                clearInterval(intervalo);
                intervalo = setInterval(siguienteSlide, 5000);
            }
        // Iniciar cambio automático
            reiniciarIntervalo();
            
            // Pausar carrusel al hacer hover
            carrusel.addEventListener('mouseenter', () => {
                clearInterval(intervalo);
            });
            
            carrusel.addEventListener('mouseleave', () => {
                reiniciarIntervalo();
            });

    setTimeout(function() {
        document.body.classList.remove('preload');
        document.body.classList.add('loaded');
    }, 100);

    // Inicializar el contenido por defecto
    showDefaultContent();
});

// Botón de registro
document.querySelector('.btn-registro')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Próximamente estará disponible el registro. Por favor visita nuestras noticias para más información.');
});

// Menú desplegable en móviles
document.querySelector('.dropbtn')?.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        e.preventDefault();
        const dropdown = this.parentElement;
        dropdown.classList.toggle('active');
    }
});

// Manejo del menú desplegable
document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.getAttribute('data-section');
        showSection(section);
    });
});

// Mostrar sección por defecto
function showDefaultContent() {
    document.getElementById('default-content').style.display = 'block';
    document.querySelectorAll('.menu-content').forEach(section => {
        section.style.display = 'none';
    });
}

// Mostrar sección específica
function showSection(sectionId) {
    // Ocultar todo el contenido por defecto
    document.getElementById('default-content').style.display = 'none';
    
    // Ocultar todas las secciones del menú
    document.querySelectorAll('.menu-content').forEach(section => {
        section.style.display = 'none';
    });
    
    // Mostrar la sección seleccionada
    const sectionToShow = document.getElementById(`${sectionId}-content`);
    if (sectionToShow) {
        sectionToShow.style.display = 'block';
        // Desplazarse suavemente a la sección
        sectionToShow.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Opcional: Botón para volver al contenido principal
document.addEventListener('DOMContentLoaded', function() {
    // Crear botón de regreso si no existe
    if (!document.getElementById('back-button')) {
        const backButton = document.createElement('a');
        backButton.id = 'back-button';
        backButton.href = '#';
        backButton.className = 'btn-registro';
        backButton.style.margin = '20px auto';
        backButton.style.display = 'none';
        backButton.textContent = 'Volver al inicio';
        backButton.addEventListener('click', function(e) {
            e.preventDefault();
            showDefaultContent();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        document.getElementById('content-sections').insertBefore(backButton, document.getElementById('content-sections').firstChild);
    }
    
    // Mostrar/ocultar botón según la sección
    const observer = new MutationObserver(function(mutations) {
        const defaultContent = document.getElementById('default-content');
        const backButton = document.getElementById('back-button');
        if (defaultContent && backButton) {
            backButton.style.display = defaultContent.style.display === 'none' ? 'block' : 'none';
        }
    });
    
    observer.observe(document.getElementById('default-content'), { attributes: true });
});