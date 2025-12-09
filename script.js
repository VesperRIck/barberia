// ============ CONFIGURACIÓN INICIAL ============
document.addEventListener('DOMContentLoaded', function() {
    // Establecer fecha mínima (hoy) en el selector de fecha
    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.setAttribute('min', hoy);
    }

    // Inicializar preview de barbero
    initBarberPreview();
    
    // Inicializar formulario
    initBookingForm();
    
    // Animaciones de scroll
    initScrollAnimations();
});

// ============ PREVIEW DEL BARBERO ============
function initBarberPreview() {
    const barberoSelect = document.getElementById('barbero');
    if (!barberoSelect) return;

    barberoSelect.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        const barberInfo = document.getElementById('barberInfo');
        
        if (this.value === '') {
            // Mostrar placeholder
            barberInfo.innerHTML = `
                <div class="placeholder-content">
                    <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=400&fit=crop" alt="Barbería">
                    <h3>Selecciona un Barbero</h3>
                    <p>Elige a tu barbero de confianza y conoce su especialidad</p>
                </div>
            `;
            barberInfo.classList.remove('barber-selected');
        } else {
            // Mostrar información del barbero seleccionado
            const imgUrl = selectedOption.getAttribute('data-img');
            const specialty = selectedOption.getAttribute('data-specialty');
            const name = selectedOption.text;
            
            barberInfo.innerHTML = `
                <div class="barber-selected">
                    <img src="${imgUrl}" alt="${name}">
                    <h3>${name}</h3>
                    <p class="specialty">${specialty}</p>
                    <p class="description">Experto certificado con años de experiencia. Reserva tu cita y experimenta un servicio de calidad superior.</p>
                </div>
            `;
            barberInfo.classList.add('barber-selected');
        }
    });
}

// ============ MANEJO DEL FORMULARIO ============
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            nombre: document.getElementById('nombre').value,
            telefono: document.getElementById('telefono').value,
            email: document.getElementById('email').value,
            servicio: document.getElementById('servicio'),
            barbero: document.getElementById('barbero'),
            fecha: document.getElementById('fecha').value,
            hora: document.getElementById('hora').value,
            comentarios: document.getElementById('comentarios').value
        };

        // Textos seleccionados
        const servicioTexto = formData.servicio.options[formData.servicio.selectedIndex].text;
        const barberoTexto = formData.barbero.options[formData.barbero.selectedIndex].text;
        const barberoImg = formData.barbero.options[formData.barbero.selectedIndex].getAttribute('data-img');
        
        // Formatear fecha
        const fechaObj = new Date(formData.fecha + 'T00:00:00');
        const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const fechaFormateada = fechaObj.toLocaleDateString('es-ES', opciones);
        
        // Crear mensaje de confirmación
        const detallesCita = document.getElementById('detallesCita');
        detallesCita.innerHTML = `
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <img src="${barberoImg}" alt="${barberoTexto}" style="width: 150px; height: 150px; border-radius: 50%; border: 3px solid #ff0000; object-fit: cover;">
            </div>
            <p><strong>👤 Cliente:</strong> ${formData.nombre}</p>
            <p><strong>📞 Teléfono:</strong> ${formData.telefono}</p>
            <p><strong>✉️ Email:</strong> ${formData.email}</p>
            <p><strong>✂️ Servicio:</strong> ${servicioTexto}</p>
            <p><strong>💈 Barbero:</strong> ${barberoTexto}</p>
            <p><strong>📅 Fecha:</strong> ${fechaFormateada}</p>
            <p><strong>🕐 Hora:</strong> ${formData.hora}</p>
            ${formData.comentarios ? `<p><strong>💬 Comentarios:</strong> ${formData.comentarios}</p>` : ''}
        `;
        
        // Mostrar confirmación
        document.getElementById('confirmacion').style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Guardar datos (simulación)
        console.log('Cita agendada:', formData);
    });
}

// ============ NUEVA CITA ============
function nuevaCita() {
    const bookingForm = document.getElementById('bookingForm');
    const confirmacion = document.getElementById('confirmacion');
    
    confirmacion.style.display = 'none';
    document.body.style.overflow = 'auto';
    bookingForm.reset();
    
    // Resetear preview del barbero
    const barberInfo = document.getElementById('barberInfo');
    if (barberInfo) {
        barberInfo.innerHTML = `
            <div class="placeholder-content">
                <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=400&fit=crop" alt="Barbería">
                <h3>Selecciona un Barbero</h3>
                <p>Elige a tu barbero de confianza y conoce su especialidad</p>
            </div>
        `;
        barberInfo.classList.remove('barber-selected');
    }
    
    // Scroll hacia el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============ ANIMACIONES DE SCROLL ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos con animación
    const animatedElements = document.querySelectorAll('.feature-card, .service-card-large, .team-card, .additional-card');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// ============ RESALTAR NAVEGACIÓN ACTIVA ============
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ VALIDACIÓN DE FORMULARIO MEJORADA ============
const form = document.getElementById('bookingForm');
if (form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.style.borderColor = '#ff0000';
            } else {
                this.style.borderColor = '#333';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ff0000';
        });
    });
}

// ============ FORMATO DE TELÉFONO ============
const telefonoInput = document.getElementById('telefono');
if (telefonoInput) {
    telefonoInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.slice(0, 10);
        
        if (value.length >= 6) {
            value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
        } else if (value.length >= 3) {
            value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        }
        
        e.target.value = value;
    });
}