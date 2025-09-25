# 🍕 Instrucciones para Ejecutar PizzaMania

## 📋 Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- **Node.js** (versión 14 o superior)
- **npm** (viene incluido con Node.js)

## 🚀 Pasos para Ejecutar el Proyecto

### 1. Abrir Terminal/Consola
- En Windows: Abre PowerShell o CMD
- En Mac/Linux: Abre Terminal

### 2. Navegar al Directorio del Proyecto
```bash
cd "C:\Users\admin\Downloads\Respaldo Smash\web_pizza"
```

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Ejecutar el Proyecto
```bash
npm start
```

### 5. Abrir en el Navegador
El proyecto se abrirá automáticamente en:
```
http://localhost:3000
```

## 🛠️ Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Ejecuta la aplicación en modo desarrollo |
| `npm run build` | Construye la aplicación para producción |
| `npm test` | Ejecuta las pruebas |
| `npm run eject` | Expone la configuración de Create React App |

## 📁 Estructura del Proyecto

```
web_pizza/
├── public/                 # Archivos públicos
│   ├── index.html         # HTML principal
│   └── manifest.json      # Configuración PWA
├── src/                   # Código fuente
│   ├── components/        # Componentes React
│   │   ├── Navbar.js     # Barra de navegación
│   │   ├── Hero.js       # Sección principal
│   │   ├── Menu.js       # Menú de pizzas
│   │   ├── About.js      # Sección sobre nosotros
│   │   ├── Contact.js    # Sección de contacto
│   │   └── Footer.js     # Pie de página
│   ├── styles/           # Estilos CSS
│   │   └── App.css       # Estilos principales
│   ├── assets/           # Recursos (imágenes, etc.)
│   ├── App.js            # Componente principal
│   └── index.js          # Punto de entrada
├── package.json          # Configuración del proyecto
└── README.md            # Documentación
```

## 🎨 Características de la Landing Page

### ✅ Funcionalidades Implementadas
- ✅ Navegación suave entre secciones
- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Carrusel de imágenes de pizzas
- ✅ Cards interactivas de menú
- ✅ Formulario de contacto
- ✅ Newsletter de suscripción
- ✅ Redes sociales
- ✅ Animaciones CSS
- ✅ Efectos hover
- ✅ Navbar que cambia al hacer scroll

### 🎯 Secciones Incluidas
1. **Hero Section** - Presentación principal
2. **Menú** - Especialidades de pizza
3. **Sobre Nosotros** - Características destacadas
4. **Contacto** - Información y formulario
5. **Footer** - Enlaces y newsletter

## 🔧 Personalización

### Cambiar Colores
Edita las variables CSS en `src/styles/App.css`:
```css
:root {
  --primary-yellow: #FFD700;    /* Amarillo principal */
  --secondary-purple: #8B5CF6;  /* Morado secundario */
  --dark-purple: #6D28D9;       /* Morado oscuro */
  --light-yellow: #FEF3C7;      /* Amarillo claro */
  --text-dark: #1F2937;         /* Texto oscuro */
}
```

### Cambiar Contenido
- **Texto**: Modifica los componentes en `src/components/`
- **Imágenes**: Reemplaza las URLs de Unsplash por imágenes locales
- **Precios**: Actualiza en el componente `Menu.js`

### Agregar Nuevas Pizzas
En `src/components/Menu.js`, agrega objetos al array `pizzas`:
```javascript
{
  id: 4,
  name: "Nueva Pizza",
  price: "$16.99",
  description: "Descripción de la pizza",
  image: "URL_de_la_imagen",
  rating: 4.8,
  alt: "Alt text"
}
```

## 🚨 Solución de Problemas

### Error: "npm no se reconoce"
- Instala Node.js desde: https://nodejs.org/
- Reinicia la terminal después de la instalación

### Error: "Puerto 3000 en uso"
- El proyecto se ejecutará en el siguiente puerto disponible
- O cierra otras aplicaciones que usen el puerto 3000

### Error: "Module not found"
- Ejecuta `npm install` nuevamente
- Verifica que estés en el directorio correcto

## 📱 Probar en Dispositivos Móviles

1. Ejecuta `npm start`
2. Encuentra tu IP local (ej: 192.168.1.100)
3. Accede desde tu móvil a: `http://192.168.1.100:3000`

## 🎉 ¡Listo!

Tu landing page de PizzaMania está lista para usar. Es completamente funcional, responsive y moderna.

**¡Disfruta de tu nueva pizzería online!** 🍕✨

