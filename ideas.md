# Shopping Manager Web - Design Document

## Proyecto
Aplicación web para gestión de tiendas, inventario y ventas. Interfaz pública para clientes y privada para empleados/jefes.

---

## Respuesta 1: Diseño Minimalista Corporativo
**Probabilidad: 0.08**

**Design Movement:** Swiss Modernism + Corporate Minimalism
- Enfoque en la funcionalidad pura, sin ornamentación
- Tipografía clara y jerárquica (Poppins Bold para títulos, Inter para cuerpo)
- Espacios amplios, grid de 8px
- Colores: Azul corporativo (#1E40AF), blanco, grises neutros
- Bordes rectos, sin redondeamientos excesivos
- Componentes simples y predecibles

**Core Principles:**
1. Claridad extrema en la información
2. Eficiencia en la navegación
3. Accesibilidad y legibilidad como prioridad
4. Consistencia absoluta en espaciado y alineación

**Color Philosophy:**
- Primario: Azul profesional (#1E40AF)
- Secundario: Gris claro (#F3F4F6)
- Acentos: Naranja suave para CTAs (#F97316)
- Fondo: Blanco puro con sutiles líneas divisoras

**Layout Paradigm:**
- Sidebar fijo para navegación principal
- Grid de 12 columnas para contenido
- Tablas y listas como componentes principales
- Modales para acciones secundarias

**Signature Elements:**
1. Tarjetas con bordes sutiles (1px)
2. Iconografía de línea delgada (Lucide)
3. Badges de estado con colores específicos

**Interaction Philosophy:**
- Transiciones suaves (200ms)
- Hover states claros
- Feedback inmediato en formularios
- Loading states explícitos

**Animation:**
- Fade-in para modales
- Slide-in para notificaciones
- Pulse suave para elementos activos

**Typography System:**
- Poppins Bold: Títulos principales (h1, h2)
- Inter Medium: Subtítulos y labels
- Inter Regular: Cuerpo de texto

---

## Respuesta 2: Diseño Moderno con Gradientes y Profundidad
**Probabilidad: 0.07**

**Design Movement:** Contemporary Digital + Glassmorphism
- Uso de gradientes sutiles y efectos de vidrio
- Profundidad mediante sombras y capas
- Tipografía moderna (Outfit para títulos, Poppins para cuerpo)
- Colores vibrantes pero equilibrados
- Bordes redondeados generosos (12px+)
- Componentes con efecto de elevación

**Core Principles:**
1. Profundidad visual mediante sombras y capas
2. Movimiento fluido y natural
3. Colores que generan energía pero mantienen legibilidad
4. Diseño que invita a la exploración

**Color Philosophy:**
- Gradiente primario: De azul oscuro (#0F172A) a púrpura (#7C3AED)
- Acentos: Cian (#06B6D4) para elementos interactivos
- Fondo: Degradado sutil de gris oscuro a azul
- Tarjetas: Efecto glassmorphism con blur

**Layout Paradigm:**
- Hero section con gradiente de fondo
- Cards flotantes con sombras profundas
- Contenido en capas superpuestas
- Navegación flotante o sticky

**Signature Elements:**
1. Tarjetas con efecto glassmorphism
2. Gradientes en botones y CTAs
3. Iconografía con relleno y sombra

**Interaction Philosophy:**
- Transiciones largas y elegantes (300-400ms)
- Efectos de parallax sutiles
- Animaciones de entrada suave
- Micro-interacciones en hover

**Animation:**
- Scale-up en hover de tarjetas
- Rotate en iconos interactivos
- Bounce suave en notificaciones
- Shimmer en elementos que cargan

**Typography System:**
- Outfit Bold: Títulos principales
- Poppins SemiBold: Subtítulos
- Inter Regular: Cuerpo

---

## Respuesta 3: Diseño Orgánico y Accesible
**Probabilidad: 0.06**

**Design Movement:** Organic Design + Accessibility First
- Formas suaves y naturales
- Tipografía legible y accesible (Lexend para cuerpo, Raleway para títulos)
- Contraste alto para accesibilidad
- Colores cálidos y naturales
- Bordes suavemente redondeados (8-10px)
- Componentes intuitivos y predecibles

**Core Principles:**
1. Accesibilidad como característica central
2. Formas y espacios que siguen patrones naturales
3. Tipografía optimizada para lectura prolongada
4. Navegación intuitiva y sin fricción

**Color Philosophy:**
- Primario: Verde natural (#059669)
- Secundario: Ámbar cálido (#D97706)
- Acentos: Rojo suave para alertas (#DC2626)
- Fondo: Crema suave (#FFFBF0)

**Layout Paradigm:**
- Navegación horizontal clara
- Contenido centrado con máximo ancho
- Espacios amplios entre secciones
- Formularios simples y directos

**Signature Elements:**
1. Iconografía redondeada y amigable
2. Tarjetas con bordes suaves
3. Botones con formas orgánicas

**Interaction Philosophy:**
- Transiciones predecibles (150-250ms)
- Feedback claro en todas las interacciones
- Estados de foco visibles
- Mensajes de error constructivos

**Animation:**
- Fade-in suave
- Slide-in desde los lados
- Pulse en elementos importantes
- Bounce suave en confirmaciones

**Typography System:**
- Raleway Bold: Títulos principales
- Lexend Regular: Cuerpo de texto
- Lexend SemiBold: Labels y subtítulos

---

## Diseño Seleccionado: **Respuesta 2 - Moderno con Gradientes y Profundidad**

### Justificación
Este diseño equilibra modernidad visual con funcionalidad. Los gradientes y efectos de profundidad crean una interfaz atractiva que invita a la exploración, mientras que la estructura clara mantiene la usabilidad. Es ideal para una aplicación de gestión que necesita ser tanto profesional como atractiva.

### Paleta de Colores Final
- **Fondo Principal:** Gradiente de #0F172A a #1E293B
- **Primario:** #3B82F6 (Azul brillante)
- **Secundario:** #7C3AED (Púrpura)
- **Acento:** #06B6D4 (Cian)
- **Éxito:** #10B981 (Verde)
- **Error:** #EF4444 (Rojo)
- **Tarjetas:** #1E293B con efecto glassmorphism

### Tipografía
- **Display:** Outfit Bold (títulos h1, h2)
- **Heading:** Poppins SemiBold (h3, h4, labels)
- **Body:** Inter Regular (texto general)
- **Mono:** JetBrains Mono (código, valores numéricos)

### Componentes Clave
1. **TopAppBar:** Gradiente sutil, botones de login/registro
2. **Tarjetas de Tienda:** Glassmorphism con sombra profunda
3. **Formularios:** Inputs con bordes redondeados y focus glow
4. **Botones:** Gradientes en primarios, outline en secundarios
5. **Modales:** Backdrop blur con tarjeta elevada
6. **Tablas:** Filas con hover effect y alternancia de colores
7. **Gráficos:** Colores de la paleta con gradientes sutiles

### Animaciones
- **Entrada:** Fade-in + scale (200ms ease-out)
- **Hover:** Scale 1.02 + shadow increase (150ms)
- **Loading:** Shimmer gradient (1.5s infinite)
- **Notificaciones:** Slide-in desde arriba (300ms)
- **Transiciones de página:** Fade-out/fade-in (150ms)

---

## Estructura de la Aplicación

### Vistas Públicas (Sin autenticación)
1. **Home/Tiendas:** Listado de tiendas con filtros
2. **Detalle de Tienda:** Información y productos de la tienda

### Vistas Privadas (Con autenticación)
1. **Dashboard:** Mis tiendas (para empleados)
2. **Tienda Admin:** 
   - Para Trabajadores: Procesar ventas
   - Para Jefes: Gestión completa + Reportes

### Flujos de Autenticación
- Login
- Registro
- Logout
- Refresh token automático

---

## Endpoints del Servidor (Consumidos)
- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `POST /api/auth/refresh-token`
- `GET /api/productos`
- `POST /api/productos`
- `PUT /api/productos/{id}`
- `DELETE /api/productos/{id}`
- (Faltarían endpoints para tiendas, ventas y reportes en el servidor)

---

## Notas Importantes
- El servidor actual tiene endpoints básicos. Será necesario crear endpoints adicionales para:
  - Obtener tiendas
  - Obtener empleados de una tienda
  - Crear/actualizar/eliminar tiendas
  - Procesar ventas
  - Generar reportes (reales y falsos)
  - Obtener historial de precios
