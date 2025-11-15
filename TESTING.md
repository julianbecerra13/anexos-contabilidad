# Documentación de Tests

## Resumen

Suite completa de tests unitarios para el proyecto de Anexos de Contabilidad.

### Estadísticas

- **Total de archivos de test**: 6
- **Total de tests**: 134
- **Estado**: ✅ Todos pasando

## Tests Implementados

### 1. Validadores (`validators.spec.ts`)

**38 tests** que cubren:

- ✅ Esquemas de validación Zod para anexos
- ✅ Validación de códigos y nombres
- ✅ Validación de cuentas contables
- ✅ Validación de porcentajes
- ✅ Validación de parámetros de reportes
- ✅ Funciones auxiliares de validación
- ✅ Formateo de errores de Zod

**Casos de prueba destacados:**
- Validación de códigos alfanuméricos (solo mayúsculas y números)
- Validación de rangos de fechas
- Detección de códigos duplicados
- Suma de porcentajes no excede 100%

### 2. Formateadores (`formatters.spec.ts`)

**37 tests** que cubren:

- ✅ Formateo de fechas y horas
- ✅ Formateo de porcentajes
- ✅ Formateo de moneda colombiana (COP)
- ✅ Generación de nombres de archivo para reportes
- ✅ Truncado de texto
- ✅ Conversión a formato título
- ✅ Función debounce
- ✅ Obtención de iniciales

**Casos de prueba destacados:**
- Formateo con locale colombiano (es-CO)
- Manejo de casos extremos (valores negativos, cero)
- Sanitización de nombres de archivo
- Debounce con múltiples llamadas

### 3. Servicios API (`anexos-api.service.spec.ts`)

**12 tests** que cubren:

- ✅ Operaciones CRUD de anexos (list, create, getById, update, delete)
- ✅ Asignación de cuentas a anexos
- ✅ Obtención de plan de cuentas y auxiliares
- ✅ Generación de reportes (JSON, Excel, PDF)

**Tecnologías utilizadas:**
- Mocking con Vitest (`vi.mock`)
- Pruebas del servicio HTTP subyacente

### 4. Componente BaseButton (`BaseButton.spec.ts`)

**22 tests** que cubren:

- ✅ Renderizado con diferentes variantes (primary, secondary, danger, ghost, outline)
- ✅ Tamaños (sm, md, lg)
- ✅ Estados (disabled, loading)
- ✅ Tipos de botón (button, submit, reset)
- ✅ Manejo de íconos y spinner de carga
- ✅ Emisión de eventos click

**Casos de prueba destacados:**
- Botón no emite click cuando está disabled o loading
- Ícono se oculta cuando muestra spinner
- Aplicación correcta de clases CSS según props

### 5. Componente BaseInput (`BaseInput.spec.ts`)

**24 tests** que cubren:

- ✅ Renderizado de labels e íconos
- ✅ Tipos de input (text, number, email, password)
- ✅ Atributos (placeholder, disabled, required)
- ✅ Mensajes de error y hints
- ✅ Emisión de eventos (update:modelValue, blur, focus)
- ✅ v-model bidireccional

**Casos de prueba destacados:**
- Conversión automática de strings a números en tipo number
- Priorización de error sobre hint
- Generación automática de IDs únicos
- Clases CSS condicionales según props

### 6. HelloWorld (`HelloWorld.spec.ts`)

**1 test** - Ejemplo básico incluido con el proyecto

## Ejecutar Tests

### Todos los tests

```bash
npm run test:unit
```

### Modo watch (desarrollo)

```bash
npm run test:unit -- --watch
```

### Con coverage

```bash
npm run test:unit -- --coverage
```

### Test específico

```bash
npm run test:unit -- validators.spec.ts
```

## Estructura de Archivos

```
src/
├── modules/anexos/
│   ├── services/__tests__/
│   │   └── anexos-api.service.spec.ts
│   └── utils/__tests__/
│       ├── validators.spec.ts
│       └── formatters.spec.ts
├── shared/components/__tests__/
│   ├── BaseButton.spec.ts
│   └── BaseInput.spec.ts
└── components/__tests__/
    └── HelloWorld.spec.ts
```

## Tecnologías

- **Vitest**: Framework de testing rápido y moderno
- **@vue/test-utils**: Utilidades oficiales para testing de Vue 3
- **jsdom**: Simulación de DOM para tests

## Cobertura

Los tests actuales cubren:

- ✅ Lógica de negocio (validadores)
- ✅ Utilidades y helpers (formatters)
- ✅ Capa de servicios (API)
- ✅ Componentes base reutilizables

### Áreas sin cobertura actual

- Composables (useAnexos)
- Componentes específicos del módulo (AnexosModal, AnexosTable, etc.)
- Vistas principales (AnexosView)
- Tests de integración end-to-end

## Mejores Prácticas Implementadas

1. **AAA Pattern**: Arrange, Act, Assert
2. **Tests descriptivos**: Nombres claros que documentan el comportamiento
3. **Aislamiento**: Uso de mocks para dependencias externas
4. **Coverage completo**: Tests para casos felices y casos extremos
5. **DRY**: Uso de `describe` y `beforeEach` para evitar repetición

## Próximos Pasos (Opcional)

- [ ] Agregar tests para composables
- [ ] Agregar tests para componentes complejos
- [ ] Configurar coverage mínimo (threshold)
- [ ] Tests de integración
- [ ] Tests E2E con Playwright/Cypress

## Notas Técnicas

### Compatibilidad con Zod v4

Se implementó compatibilidad con diferentes versiones de Zod en `formatZodError`:

```typescript
const issues = error.issues || error.errors || []
```

Esto asegura que funcione tanto con versiones que usan `errors` como con las que usan `issues`.

### Mocking de servicios HTTP

Los tests de servicios usan mocking completo del `httpService`:

```typescript
vi.mock('../http.service', () => ({
  httpService: {
    get: vi.fn(),
    post: vi.fn(),
    // ...
  }
}))
```

### Tests de componentes Vue

Se utiliza `mount` de `@vue/test-utils` para renderizar componentes:

```typescript
const wrapper = mount(BaseButton, {
  props: { variant: 'primary' }
})
```

## Comandos Útiles

```bash
# Ver tests en modo watch
npm run test:unit -- --watch

# Ver solo tests que fallaron
npm run test:unit -- --reporter=verbose

# Ejecutar tests en un archivo específico
npm run test:unit validators.spec.ts

# Ver coverage
npm run test:unit -- --coverage
```

## Contribuir

Al agregar nuevas funcionalidades, asegúrate de:

1. Crear tests correspondientes
2. Mantener el coverage alto
3. Seguir las convenciones de nombres
4. Documentar casos extremos
