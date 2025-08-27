# 🎨 Guía de Personalización - Clínica Dental Sonrisa Perfecta

## 📋 Pasos para Personalizar tu Web Dental

### 1. 📝 Cambiar Información Básica

Edita el archivo `config.js` para personalizar la información de tu clínica:

```javascript
// Cambiar nombre de la clínica
CONFIG.CLINICA.NOMBRE = "Tu Nombre de Clínica";
CONFIG.CLINICA.NOMBRE_CORTO = "Nombre Corto";
CONFIG.CLINICA.SLOGAN = "Tu nuevo slogan aquí";

// Cambiar información del doctor
CONFIG.DOCTOR.NOMBRE = "Dr. Tu Nombre";
CONFIG.DOCTOR.ESPECIALIDAD = "Tu Especialidad";
CONFIG.DOCTOR.DESCRIPCION = "Tu descripción personal...";
```

### 2. 🏠 Cambiar Información de Contacto

```javascript
CONFIG.CONTACTO.DIRECCION.CALLE = "Tu Calle, Número";
CONFIG.CONTACTO.DIRECCION.CIUDAD = "Tu Ciudad, País";
CONFIG.CONTACTO.TELEFONOS = ["+34 Tu Teléfono"];
CONFIG.CONTACTO.EMAILS = ["tu@email.com"];
CONFIG.CONTACTO.WHATSAPP = "TuNumeroWhatsApp";
```

### 3. 🖼️ Colocar tus Imágenes

**IMPORTANTE**: Coloca todas las imágenes en la carpeta `images/` con estos nombres exactos:

#### Logos (Reemplaza con los tuyos)
- `logo-dental.png` - Tu logo principal
- `logo-dental-white.png` - Tu logo en blanco

#### Imagen Principal
- `hero-dentist.jpg` - Imagen de tu consultorio o doctor

#### Servicios (Fotos de tratamientos)
- `ortodoncia.jpg` - Tratamiento de ortodoncia
- `implantes.jpg` - Implantes dentales
- `blanqueamiento.jpg` - Blanqueamiento
- `endodoncia.jpg` - Endodoncia
- `odontopediatria.jpg` - Odontopediatría
- `periodoncia.jpg` - Periodoncia

#### Doctor
- `dr-mendoza.jpg` - Tu foto profesional

#### Instalaciones
- `consultorio-1.jpg` - Tu consultorio principal
- `consultorio-2.jpg` - Otro consultorio
- `sala-espera.jpg` - Tu sala de espera
- `radiologia.jpg` - Tu sala de radiología

#### Testimonios
- `paciente-1.jpg` - Foto del primer paciente
- `paciente-2.jpg` - Foto del segundo paciente
- `paciente-3.jpg` - Foto del tercer paciente

### 4. 🎨 Cambiar Colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
    --primary-color: #TuColorPrincipal;      /* Color principal */
    --secondary-color: #TuColorSecundario;   /* Color secundario */
    --accent-color: #TuColorAcento;          /* Color de acento */
    --text-dark: #TuColorTextoOscuro;        /* Texto oscuro */
    --text-light: #TuColorTextoClaro;        /* Texto claro */
}
```

### 5. 📱 Personalizar Redes Sociales

```javascript
CONFIG.REDES_SOCIALES = [
    {
        NOMBRE: "Facebook",
        URL: "https://facebook.com/tuclinica",
        ICONO: "fab fa-facebook"
    },
    {
        NOMBRE: "Instagram",
        URL: "https://instagram.com/tuclinica",
        ICONO: "fab fa-instagram"
    }
];
```

### 6. ✍️ Editar Contenido de Servicios

```javascript
CONFIG.SERVICIOS = [
    {
        ID: "ortodoncia",
        NOMBRE: "Tu Nombre de Servicio",
        DESCRIPCION: "Tu descripción del servicio...",
        ICONO: "fas fa-tooth",
        IMAGEN: "images/tu-imagen.jpg"
    }
];
```

### 7. 💬 Personalizar Testimonios

```javascript
CONFIG.TESTIMONIOS = [
    {
        NOMBRE: "Nombre del Paciente",
        TRATAMIENTO: "Tratamiento Realizado",
        TEXTO: "El testimonio real del paciente...",
        IMAGEN: "images/paciente-real.jpg",
        ESTRELLAS: 5
    }
];
```

### 8. 🏢 Personalizar Instalaciones

```javascript
CONFIG.INSTALACIONES = [
    {
        NOMBRE: "Nombre de tu Instalación",
        DESCRIPCION: "Descripción de tu instalación...",
        IMAGEN: "images/tu-instalacion.jpg"
    }
];
```

## 🔧 Personalizaciones Avanzadas

### Cambiar Fuentes

Edita en `css/styles.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=TuFuente:wght@300;400;500;600;700&display=swap');

body {
    font-family: 'TuFuente', sans-serif;
}
```

### Agregar Nuevas Secciones

1. Añade la sección en `index.html`
2. Crea los estilos en `css/styles.css`
3. Añade la funcionalidad en `js/main.js`

### Cambiar Animaciones

Edita en `css/notifications.css`:

```css
@keyframes tuAnimacion {
    from { /* estado inicial */ }
    to { /* estado final */ }
}
```

## 📱 Personalización Responsive

### Ajustar Breakpoints

```css
@media (max-width: 768px) {
    /* Estilos para móvil */
}

@media (max-width: 1024px) {
    /* Estilos para tablet */
}
```

### Optimizar para Móvil

- Ajusta tamaños de fuente
- Optimiza espaciados
- Simplifica navegación

## 🎯 SEO y Meta Tags

Edita en `index.html`:

```html
<title>Tu Título SEO</title>
<meta name="description" content="Tu descripción SEO">
<meta name="keywords" content="tus, palabras, clave">
<meta name="author" content="Tu Nombre">
```

## 🚀 Optimizaciones de Rendimiento

### Comprimir Imágenes
- Usa formatos WebP o JPEG optimizados
- Mantén tamaños razonables
- Implementa lazy loading

### Minificar CSS/JS
- Comprime archivos para producción
- Usa herramientas como UglifyJS o CSSNano

## 📋 Checklist de Personalización

- [ ] Cambiar nombre de la clínica
- [ ] Actualizar información del doctor
- [ ] Cambiar información de contacto
- [ ] Colocar todas las imágenes
- [ ] Personalizar colores
- [ ] Actualizar redes sociales
- [ ] Editar servicios
- [ ] Personalizar testimonios
- [ ] Ajustar instalaciones
- [ ] Verificar responsive design
- [ ] Optimizar SEO
- [ ] Probar formulario de contacto
- [ ] Verificar enlaces de WhatsApp
- [ ] Testear en diferentes dispositivos

## 🆘 Solución de Problemas

### Imágenes no se muestran
- Verifica que estén en la carpeta `images/`
- Confirma que los nombres coincidan exactamente
- Revisa la consola del navegador para errores

### Estilos no se aplican
- Verifica que los archivos CSS estén en la carpeta correcta
- Confirma que los enlaces en HTML sean correctos
- Limpia la caché del navegador

### JavaScript no funciona
- Revisa la consola para errores
- Confirma que los archivos JS estén en la carpeta correcta
- Verifica que no haya conflictos con otros scripts

## 🎉 ¡Tu Web Está Lista!

Una vez completada la personalización:

1. **Prueba localmente** - Abre `index.html` en tu navegador
2. **Verifica responsive** - Prueba en móvil, tablet y desktop
3. **Revisa funcionalidades** - Formulario, navegación, enlaces
4. **Optimiza para producción** - Comprime imágenes y archivos
5. **Sube a tu servidor** - Tu web dental está lista para el mundo

---

**💡 Consejo**: Haz una copia de seguridad antes de personalizar y prueba cada cambio paso a paso.
