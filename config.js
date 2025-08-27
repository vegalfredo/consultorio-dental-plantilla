// 🦷 Clínica Dental Sonrisa Perfecta - Archivo de Configuración
// Modifica estos valores para personalizar tu web dental

const CONFIG = {
    // ===== INFORMACIÓN DE LA CLÍNICA =====
    CLINICA: {
        NOMBRE: "Clínica Dental Sonrisa Perfecta",
        NOMBRE_CORTO: "Sonrisa Perfecta",
        SLOGAN: "Tu Sonrisa, Nuestra Pasión",
        DESCRIPCION: "Clínica dental de vanguardia en Madrid. Especialistas en ortodoncia, implantes y estética dental. Citas online disponibles.",
        AÑOS_EXPERIENCIA: 15,
        PACIENTES_SATISFECHOS: 5000,
        TECNOLOGIA_AVANZADA: "100%"
    },

    // ===== INFORMACIÓN DEL DOCTOR =====
    DOCTOR: {
        NOMBRE: "Dr. Carlos Mendoza",
        ESPECIALIDAD: "Odontólogo Especialista",
        DESCRIPCION: "Con más de 15 años de experiencia en odontología, el Dr. Mendoza se ha especializado en ortodoncia e implantes dentales. Graduado de la Universidad Complutense de Madrid y con formación continua en las mejores clínicas de Europa.",
        UNIVERSIDAD: "Universidad Complutense de Madrid",
        ESPECIALIZACION: "Especialista en Ortodoncia",
        MEMBRESIA: "Miembro de la Sociedad Española de Ortodoncia",
        CASOS_ORTODONCIA: 2000,
        IMPLANTES_EXITOSOS: 500
    },

    // ===== SERVICIOS OFRECIDOS =====
    SERVICIOS: [
        {
            ID: "ortodoncia",
            NOMBRE: "Ortodoncia",
            DESCRIPCION: "Brackets metálicos, cerámicos e invisibles para alinear tu sonrisa perfectamente.",
            ICONO: "fas fa-tooth",
            IMAGEN: "images/ortodoncia.jpg"
        },
        {
            ID: "implantes",
            NOMBRE: "Implantes Dentales",
            DESCRIPCION: "Reemplaza dientes perdidos con implantes de titanio de alta calidad.",
            ICONO: "fas fa-crown",
            IMAGEN: "images/implantes.jpg"
        },
        {
            ID: "blanqueamiento",
            NOMBRE: "Blanqueamiento",
            DESCRIPCION: "Aclara el color de tus dientes de forma segura y efectiva.",
            ICONO: "fas fa-sparkles",
            IMAGEN: "images/blanqueamiento.jpg"
        },
        {
            ID: "endodoncia",
            NOMBRE: "Endodoncia",
            DESCRIPCION: "Tratamiento de conductos para salvar dientes dañados.",
            ICONO: "fas fa-tools",
            IMAGEN: "images/endodoncia.jpg"
        },
        {
            ID: "odontopediatria",
            NOMBRE: "Odontopediatría",
            DESCRIPCION: "Cuidado dental especializado para niños y adolescentes.",
            ICONO: "fas fa-baby",
            IMAGEN: "images/odontopediatria.jpg"
        },
        {
            ID: "periodoncia",
            NOMBRE: "Periodoncia",
            DESCRIPCION: "Tratamiento de encías y enfermedades periodontales.",
            ICONO: "fas fa-microscope",
            IMAGEN: "images/periodoncia.jpg"
        }
    ],

    // ===== TECNOLOGÍA =====
    TECNOLOGIA: [
        {
            NOMBRE: "Cámara Intraoral",
            DESCRIPCION: "Visualización detallada de tu boca",
            ICONO: "fas fa-camera"
        },
        {
            NOMBRE: "Impresora 3D",
            DESCRIPCION: "Modelos y guías quirúrgicas personalizadas",
            ICONO: "fas fa-print"
        },
        {
            NOMBRE: "Software CAD/CAM",
            DESCRIPCION: "Diseño digital de restauraciones",
            ICONO: "fas fa-computer"
        },
        {
            NOMBRE: "Radiografía Digital",
            DESCRIPCION: "Imágenes de alta resolución con menor radiación",
            ICONO: "fas fa-x-ray"
        }
    ],

    // ===== INSTALACIONES =====
    INSTALACIONES: [
        {
            NOMBRE: "Consultorio Principal",
            DESCRIPCION: "Equipado con la última tecnología dental y mobiliario ergonómico para tu comodidad.",
            IMAGEN: "images/consultorio-1.jpg"
        },
        {
            NOMBRE: "Consultorio de Ortodoncia",
            DESCRIPCION: "Especializado en tratamientos de ortodoncia con tecnología 3D para planificación.",
            IMAGEN: "images/consultorio-2.jpg"
        },
        {
            NOMBRE: "Sala de Espera",
            DESCRIPCION: "Ambiente relajante con WiFi gratuito y bebidas para tu comodidad.",
            IMAGEN: "images/sala-espera.jpg"
        },
        {
            NOMBRE: "Sala de Radiología",
            DESCRIPCION: "Equipamiento digital de última generación para diagnósticos precisos.",
            IMAGEN: "images/radiologia.jpg"
        }
    ],

    // ===== TESTIMONIOS =====
    TESTIMONIOS: [
        {
            NOMBRE: "María González",
            TRATAMIENTO: "Tratamiento de Ortodoncia",
            TEXTO: "El Dr. Mendoza transformó mi sonrisa completamente. El tratamiento de ortodoncia fue más cómodo de lo que esperaba y los resultados son increíbles. ¡Altamente recomendado!",
            IMAGEN: "images/paciente-1.jpg",
            ESTRELLAS: 5
        },
        {
            NOMBRE: "Carlos Ruiz",
            TRATAMIENTO: "Implantes Dentales",
            TEXTO: "Excelente atención y profesionalismo. Los implantes dentales se ven y se sienten completamente naturales. El proceso fue muy suave y sin dolor.",
            IMAGEN: "images/paciente-2.jpg",
            ESTRELLAS: 5
        },
        {
            NOMBRE: "Ana López",
            TRATAMIENTO: "Odontopediatría",
            TEXTO: "Llevo a mis hijos desde que eran pequeños y siempre han tenido una experiencia positiva. El Dr. Mendoza es muy paciente con los niños.",
            IMAGEN: "images/paciente-3.jpg",
            ESTRELLAS: 5
        }
    ],

    // ===== INFORMACIÓN DE CONTACTO =====
    CONTACTO: {
        DIRECCION: {
            CALLE: "Calle Gran Vía, 123",
            CIUDAD: "28013 Madrid, España"
        },
        TELEFONOS: [
            "+34 912 345 678",
            "+34 912 345 679"
        ],
        EMAILS: [
            "info@sonrisaperfecta.com",
            "citas@sonrisaperfecta.com"
        ],
        HORARIOS: {
            SEMANA: "Lunes - Viernes: 9:00 - 19:00",
            SABADO: "Sábados: 9:00 - 14:00"
        },
        WHATSAPP: "+34912345678"
    },

    // ===== REDES SOCIALES =====
    REDES_SOCIALES: [
        {
            NOMBRE: "Facebook",
            URL: "#",
            ICONO: "fab fa-facebook"
        },
        {
            NOMBRE: "Instagram",
            URL: "#",
            ICONO: "fab fa-instagram"
        },
        {
            NOMBRE: "Twitter",
            URL: "#",
            ICONO: "fab fa-twitter"
        },
        {
            NOMBRE: "LinkedIn",
            URL: "#",
            ICONO: "fab fa-linkedin"
        }
    ],

    // ===== CONFIGURACIÓN DE ANIMACIONES =====
    ANIMACIONES: {
        DURACION_SLIDER: 5000, // 5 segundos
        DURACION_ANIMACION: 300,
        DURACION_NOTIFICACION: 5000
    },

    // ===== CONFIGURACIÓN DE COLORES =====
    COLORES: {
        PRIMARIO: "#00b4d8",
        SECUNDARIO: "#0077b6",
        ACENTO: "#90e0ef",
        TEXTO_OSCURO: "#1d3557",
        TEXTO_CLARO: "#6c757d",
        BLANCO: "#ffffff",
        GRIS_CLARO: "#f8f9fa",
        BORDE: "#e9ecef"
    },

    // ===== CONFIGURACIÓN SEO =====
    SEO: {
        TITULO: "Clínica Dental Sonrisa Perfecta - Dr. Carlos Mendoza",
        DESCRIPCION: "Clínica dental de vanguardia en Madrid. Especialistas en ortodoncia, implantes y estética dental. Citas online disponibles.",
        PALABRAS_CLAVE: "clínica dental, ortodoncia, implantes, blanqueamiento, Madrid, Dr. Carlos Mendoza",
        AUTOR: "Clínica Dental Sonrisa Perfecta",
        IDIOMA: "es"
    }
};

// ===== FUNCIONES DE CONFIGURACIÓN =====

// Función para obtener configuración
function getConfig(key) {
    return key.split('.').reduce((obj, k) => obj && obj[k], CONFIG);
}

// Función para actualizar configuración
function updateConfig(key, value) {
    const keys = key.split('.');
    const lastKey = keys.pop();
    const obj = keys.reduce((o, k) => o[k], CONFIG);
    obj[lastKey] = value;
}

// Función para aplicar configuración a la página
function applyConfig() {
    // Aplicar título y meta tags
    document.title = CONFIG.SEO.TITULO;
    document.querySelector('meta[name="description"]').setAttribute('content', CONFIG.SEO.DESCRIPCION);
    
    // Aplicar información de la clínica
    document.querySelector('.logo-text').textContent = CONFIG.CLINICA.NOMBRE_CORTO;
    document.querySelector('.hero-title').textContent = CONFIG.CLINICA.SLOGAN;
    
    // Aplicar estadísticas
    document.querySelector('.stat-number').textContent = CONFIG.CLINICA.AÑOS_EXPERIENCIA + '+';
    document.querySelectorAll('.stat-number')[1].textContent = CONFIG.CLINICA.PACIENTES_SATISFECHOS + '+';
    document.querySelectorAll('.stat-number')[2].textContent = CONFIG.CLINICA.TECNOLOGIA_AVANZADA;
    
    // Aplicar información del doctor
    document.querySelector('.section-title').textContent = CONFIG.DOCTOR.NOMBRE;
    document.querySelector('.doctor-specialty').textContent = CONFIG.DOCTOR.ESPECIALIDAD;
    
    // Aplicar información de contacto
    document.querySelector('.contact-details h3').textContent = 'Dirección';
    document.querySelector('.contact-details p').innerHTML = CONFIG.CONTACTO.DIRECCION.CALLE + '<br>' + CONFIG.CONTACTO.DIRECCION.CIUDAD;
    
    // Aplicar WhatsApp
    document.querySelector('.whatsapp-link').href = `https://wa.me/${CONFIG.CONTACTO.WHATSAPP}`;
}

// Función para generar servicios dinámicamente
function generateServices() {
    const servicesGrid = document.querySelector('.services-grid');
    if (!servicesGrid) return;
    
    servicesGrid.innerHTML = '';
    
    CONFIG.SERVICIOS.forEach(servicio => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i class="${servicio.ICONO}"></i>
            </div>
            <h3 class="service-title">${servicio.NOMBRE}</h3>
            <p class="service-description">${servicio.DESCRIPCION}</p>
            <div class="service-image">
                <img src="${servicio.IMAGEN}" alt="${servicio.NOMBRE}">
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// Función para generar testimonios dinámicamente
function generateTestimonials() {
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    if (!testimonialsSlider) return;
    
    testimonialsSlider.innerHTML = '';
    
    CONFIG.TESTIMONIOS.forEach((testimonio, index) => {
        const testimonialItem = document.createElement('div');
        testimonialItem.className = `testimonial-item ${index === 0 ? 'active' : ''}`;
        
        const stars = '★'.repeat(testimonio.ESTRELLAS);
        
        testimonialItem.innerHTML = `
            <div class="testimonial-content">
                <div class="testimonial-stars">
                    ${Array(testimonio.ESTRELLAS).fill('<i class="fas fa-star"></i>').join('')}
                </div>
                <p class="testimonial-text">${testimonio.TEXTO}</p>
                <div class="testimonial-author">
                    <img src="${testimonio.IMAGEN}" alt="${testimonio.NOMBRE}" class="author-img">
                    <div class="author-info">
                        <h4 class="author-name">${testimonio.NOMBRE}</h4>
                        <p class="author-treatment">${testimonio.TRATAMIENTO}</p>
                    </div>
                </div>
            </div>
        `;
        testimonialsSlider.appendChild(testimonialItem);
    });
}

// Función para inicializar la configuración
function initConfig() {
    // Aplicar configuración cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyConfig);
    } else {
        applyConfig();
    }
    
    // Generar contenido dinámico
    generateServices();
    generateTestimonials();
}

// Inicializar configuración
initConfig();

// Exportar configuración para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
    window.getConfig = getConfig;
    window.updateConfig = updateConfig;
}

console.log('⚙️ Configuración de Clínica Dental Sonrisa Perfecta cargada');
