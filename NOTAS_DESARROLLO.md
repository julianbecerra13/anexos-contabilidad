# Notas de Desarrollo - Prueba Técnica Optimun Soft

## ⚠️ Importante para la Entrega

### Antes de Entregar

1. **Actualizar URL de la API**
   - Editar `.env` con la URL real de la API proporcionada
   - Actualmente está configurada como: `https://api.optimunsoft.co` (placeholder)

2. **Probar Conexión con API Real**
   - Una vez configurada la URL real, probar todos los endpoints
   - Verificar que los parámetros `companyId` y `fiscalYear` sean correctos
   - Ajustar tipos TypeScript si la estructura de respuesta difiere

3. **Completar Integración de Cuentas**
   - En `AnexosModal.vue` línea 154: Implementar guardado de cuentas con `setAccounts`
   - En `useAnexos.ts` línea 87: Cargar cuentas asociadas al obtener anexo por ID

## 📁 Archivos Clave

### Configuración
- `src/config/app.config.ts` - Parámetros de compañía y año fiscal
- `.env` - URL base de la API

### Servicios API
- `src/modules/anexos/services/http.service.ts` - Cliente HTTP base
- `src/modules/anexos/services/anexos-api.service.ts` - Endpoints de anexos

### Composables
- `src/modules/anexos/composables/useAnexos.ts` - Lógica de negocio

### Componentes
- `src/modules/anexos/views/AnexosView.vue` - Vista principal
- `src/modules/anexos/components/AnexosModal.vue` - Modal CRUD
- `src/modules/anexos/components/AnexosReportModal.vue` - Modal reportes

## 🔧 TODOs Pendientes (Opcionales para Mejorar)

### Alta Prioridad
- [ ] Cargar cuentas asociadas al editar anexo
- [ ] Guardar cuentas al crear/editar anexo
- [ ] Validar que códigos de cuenta existan contra el catálogo
- [ ] Mostrar datos del reporte JSON en un modal/tabla

### Media Prioridad
- [ ] Skeleton loaders durante carga
- [ ] Implementar caché para catálogo de cuentas
- [ ] Auto-completado para códigos de cuenta
- [ ] Validación de que porcentajes sumen 100% (opcional)

### Baja Prioridad
- [ ] Tests unitarios
- [ ] Drag & drop para reordenar cuentas
- [ ] Modo oscuro
- [ ] Exportar a más formatos

## 🐛 Posibles Problemas y Soluciones

### Error de CORS
Si aparecen errores de CORS al conectar con la API:
```typescript
// En vite.config.ts, agregar:
server: {
  proxy: {
    '/api': {
      target: 'https://api-real.optimunsoft.co',
      changeOrigin: true
    }
  }
}
```

### Error de Autenticación
Si la API requiere autenticación:
```typescript
// En http.service.ts, agregar en interceptor:
config.headers.Authorization = `Bearer ${token}`
```

### Tipos de Respuesta Diferentes
Si la estructura de respuesta de la API es diferente:
1. Actualizar interfaces en `src/modules/anexos/types/anexos.types.ts`
2. Ajustar mapeo en servicios

## 📊 Estructura de Respuestas Esperadas

### Listar Anexos
```json
{
  "data": [
    {
      "id": "uuid",
      "code": "001",
      "name": "IVA GENERADO",
      "createdAt": "2025-01-01T00:00:00Z",
      "updatedAt": "2025-01-01T00:00:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "totalPages": 10
}
```

### Crear/Editar Anexo
```json
{
  "id": "uuid",
  "code": "001",
  "name": "IVA GENERADO",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

### Catálogo de Cuentas
```json
[
  {
    "id": "uuid",
    "code": "110505",
    "name": "CAJA GENERAL",
    "nature": "DEBIT",
    "level": 4
  }
]
```

## 🎨 Personalización de Estilos

### Cambiar Colores Primarios
Editar `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#...',
    500: '#...',  // Color principal
    600: '#...',
    // ...
  }
}
```

### Agregar Nuevos Estilos
Editar `src/assets/main.css` en la sección `@layer components`

## 🚀 Deploy

### Build para Producción
```bash
npm run build
```
Los archivos compilados estarán en `dist/`

### Variables de Entorno en Producción
Asegurarse de configurar `VITE_API_BASE_URL` en el servidor

### Netlify / Vercel
El proyecto está listo para deployar en cualquier plataforma que soporte SPAs de Vue

## 📝 Comentarios Adicionales

### Patrones Utilizados
- **Composition API**: API moderna de Vue 3
- **Composables**: Lógica reutilizable
- **Service Layer**: Abstracción de llamadas HTTP
- **TypeScript**: Tipado fuerte en todo el proyecto

### Decisiones de Diseño
- Se optó por componentes base reutilizables para mantener consistencia
- Se usó Zod para validaciones type-safe
- Se implementó debounce en búsquedas para optimizar requests
- Toast notifications para mejor UX

### Mejoras Implementadas vs Requerimientos Base
- ✅ Paginación completa
- ✅ Búsqueda en tiempo real
- ✅ Loading states
- ✅ Confirmación de eliminación
- ✅ Validaciones robustas
- ✅ Reportes con filtros avanzados
- ✅ UI profesional y responsive

## 🎓 Aprendizajes

Este proyecto demuestra:
- Arquitectura escalable y modular
- Separación de responsabilidades
- Patrones modernos de Vue 3
- TypeScript end-to-end
- UX bien pensada
- Código limpio y mantenible

---

**Desarrollado para**: Optimun Soft
**Posición**: Desarrollador Frontend Junior
**Fecha límite**: 18 de noviembre de 2025 - 11:00 a.m
