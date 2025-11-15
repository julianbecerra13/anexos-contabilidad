# Anexos de Impuestos y Retenciones

Sistema de gestión de anexos de impuestos y retenciones para software de contabilidad.

## Descripción

Aplicación web desarrollada con Vue 3, TypeScript y Tailwind CSS que permite gestionar anexos contables (agrupaciones de cuentas de impuestos o retenciones) con funcionalidad CRUD completa y generación de reportes.

## Características

### Funcionalidades Principales

- ✅ **CRUD Completo de Anexos**
  - Crear nuevos anexos con código y nombre
  - Editar anexos existentes
  - Eliminar anexos con confirmación
  - Listar anexos con paginación

- ✅ **Gestión de Cuentas**
  - Agregar cuentas contables a cada anexo
  - Asignar porcentaje a cada cuenta
  - Visualizar nombre y naturaleza de la cuenta
  - Eliminar cuentas del anexo

- ✅ **Búsqueda y Filtrado**
  - Búsqueda en tiempo real por código o nombre
  - Paginación de resultados
  - Navegación entre páginas

- ✅ **Generación de Reportes**
  - Reportes agrupados o detallados
  - Exportación a Excel o PDF
  - Vista previa en JSON
  - Filtros avanzados (rango de fechas, códigos, terceros)

### Características Técnicas

- 🎨 **UI/UX Moderna** - Interfaz limpia con Tailwind CSS
- 🔄 **Sin Recarga de Página** - SPA con Vue Router
- ✨ **Validaciones** - Validación de formularios con Zod
- 📱 **Responsive** - Diseño adaptable a móviles y desktop
- 🎯 **TypeScript** - Código fuertemente tipado
- 🚀 **Optimizado** - Debounce en búsquedas, lazy loading
- 🎭 **Feedback Visual** - Toast notifications, loading states
- ♿ **Accesible** - ARIA labels, navegación por teclado

## Tecnologías Utilizadas

- **Vue 3** - Framework progresivo de JavaScript
- **TypeScript** - Superset tipado de JavaScript
- **Tailwind CSS** - Framework de CSS utility-first
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **Zod** - Validación de esquemas
- **Vue Router** - Enrutamiento SPA
- **Pinia** - Gestión de estado
- **Vue Toastification** - Notificaciones
- **File Saver** - Descarga de archivos

## Estructura del Proyecto

```
src/
├── modules/
│   └── anexos/
│       ├── components/          # Componentes específicos
│       │   ├── AnexosTable.vue
│       │   ├── AnexosModal.vue
│       │   ├── AnexosDeleteConfirm.vue
│       │   └── AnexosReportModal.vue
│       ├── composables/         # Lógica reutilizable
│       │   └── useAnexos.ts
│       ├── services/            # Servicios API
│       │   ├── http.service.ts
│       │   └── anexos-api.service.ts
│       ├── types/               # Tipos TypeScript
│       │   └── anexos.types.ts
│       ├── utils/               # Utilidades
│       │   ├── validators.ts
│       │   └── formatters.ts
│       └── views/               # Vistas
│           └── AnexosView.vue
├── shared/
│   └── components/              # Componentes compartidos
│       ├── BaseButton.vue
│       ├── BaseInput.vue
│       ├── BaseModal.vue
│       ├── BaseTable.vue
│       ├── BaseSearchBar.vue
│       ├── BaseSelect.vue
│       └── BasePagination.vue
├── config/                      # Configuración
│   └── app.config.ts
└── router/                      # Rutas
    └── index.ts
```

## Instalación y Configuración

### Requisitos Previos

- Node.js >= 18.x
- npm >= 9.x

### Instalación

```bash
# Clonar el repositorio
cd anexos-contabilidad

# Instalar dependencias
npm install

# Configurar variables de entorno
# Editar .env con la URL de la API real
```

### Configuración de Variables de Entorno

Editar el archivo `.env` con la URL base de la API:

```env
VITE_API_BASE_URL=https://api.optimunsoft.co
```

### Parámetros de la API

Los siguientes parámetros están configurados en `src/config/app.config.ts`:

- **companyId**: `62b4f96b-c625-4cbb-b1cd-c0132d1fec5e`
- **fiscalYear**: `2025`

## Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo en http://localhost:5173

# Producción
npm run build        # Compilar para producción
npm run preview      # Previsualizar build de producción

# Testing
npm run test         # Ejecutar tests con Vitest
```

## Endpoints de la API

### Anexos

- `GET /api/v1/accounting/annexes/list` - Listar anexos
- `POST /api/v1/accounting/annexes/create` - Crear anexo
- `GET /api/v1/accounting/annexes/specific/:id` - Obtener anexo
- `PUT /api/v1/accounting/annexes/edit/:id` - Actualizar anexo
- `DELETE /api/v1/accounting/annexes/delete/:id` - Eliminar anexo
- `POST /api/v1/accounting/annexes/accounts/set` - Asignar cuentas

### Cuentas

- `GET /api/v1/accounting/accounts/chart-of-accounts` - Plan de cuentas
- `GET /api/v1/accounting/accounts/auxiliaries` - Cuentas auxiliares

### Reportes

- `GET /api/v1/accounting/reports/annexes/{type}` - Vista JSON
- `GET /api/v1/accounting/reports/annexes/{type}/excel` - Excel
- `GET /api/v1/accounting/reports/annexes/{type}/pdf` - PDF

Tipos: `grouped`, `detailed`

## Cuentas de Prueba

Cuentas contables disponibles para testing:

```
110505, 111005, 130505, 139905, 143505, 154005,
159205, 220501, 236505, 237005, 240801, 250505,
269505, 310505, 413505, 424005, 510501, 512005,
513505, 517005, 519505, 519510, 519515, 529520,
530505, 539925, 613505
```

## Guía de Uso

### Crear un Anexo

1. Clic en "Nuevo Anexo"
2. Ingresar código (ej: 001) y nombre (ej: IVA GENERADO)
3. Agregar cuentas con el botón "Agregar Cuenta"
4. Ingresar código de cuenta y porcentaje
5. Clic en "Crear Anexo"

### Editar un Anexo

1. Clic en el ícono de lápiz en la fila del anexo
2. Modificar información necesaria
3. Agregar o eliminar cuentas
4. Clic en "Actualizar Anexo"

### Generar Reporte

1. Clic en el ícono de gráfica en la fila del anexo
2. Seleccionar tipo de reporte (Agrupado o Detallado)
3. Configurar rango de fechas
4. Opcionalmente, expandir filtros avanzados
5. Seleccionar formato (Vista, Excel o PDF)
6. Clic en "Generar Reporte"

## Arquitectura y Patrones

### Composables Pattern

Se utilizan composables para encapsular lógica reutilizable:

```typescript
const { anexos, loading, fetchAnexos, createAnexo } = useAnexos()
```

### Service Layer

Capa de servicios para abstraer llamadas a la API:

```typescript
await anexosApiService.create(data)
await anexosApiService.downloadPDF(type, params)
```

### Validación con Zod

Esquemas de validación type-safe:

```typescript
const anexoCreateSchema = z.object({
  code: z.string().min(1).max(10),
  name: z.string().min(1).max(100)
})
```

### Componentes Base Reutilizables

Componentes genéricos que se pueden usar en toda la aplicación:

- BaseButton, BaseInput, BaseModal, BaseTable, etc.

## Testing

El proyecto incluye tests unitarios con Vitest:

```bash
npm run test
```

Cobertura:
- ✅ Validadores y esquemas Zod
- ✅ Funciones de formateo y utilidades
- ✅ Servicios API
- ✅ Componentes base

## Validaciones Implementadas

### Anexo
- **Código**: Requerido, máximo 3 caracteres, solo letras mayúsculas y números
- **Nombre**: Requerido, máximo 100 caracteres

### Cuenta
- **Código de cuenta**: Requerido, debe existir en el plan de cuentas
- **Porcentaje**: Número entre 0 y 100

### Reportes
- **Tipo**: Agrupado o Detallado (requerido)
- **Rango de fechas**: Opcional
- **Códigos de cuenta**: Opcional, formato numérico válido
- **ID de tercero**: Opcional, UUID válido

## Problemas Conocidos

### Reporte PDF - Error 500
Los reportes en formato PDF pueden devolver error 500 del servidor. Se recomienda utilizar los formatos Excel o JSON como alternativa.

## Criterios de Aceptación

- ✅ No hay recarga de página, toda la interacción mantiene el estado
- ✅ UI consistente con componentes reutilizables
- ✅ Tabla muestra código, nombre y total de líneas (cuentas configuradas)
- ✅ Acciones por fila: Editar | Eliminar | Reporte
- ✅ Edición en el mismo modal visual que creación
- ✅ Muestra nombre de cuenta y naturaleza (solo lectura)
- ✅ Validaciones consistentes en formularios
- ✅ Validaciones con parametrización compleja en reportes
