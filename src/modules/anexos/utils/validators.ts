/**
 * Validadores y esquemas de validación con Zod
 */

import { z } from 'zod'

// ===== ESQUEMAS DE VALIDACIÓN =====

export const anexoCreateSchema = z.object({
  code: z.string()
    .min(1, 'El código es requerido')
    .max(3, 'El código no puede tener más de 3 caracteres')
    .regex(/^[A-Z0-9]+$/, 'El código solo puede contener letras mayúsculas y números'),
  name: z.string()
    .min(1, 'El nombre es requerido')
    .max(100, 'El nombre no puede tener más de 100 caracteres')
    .trim()
})

export const anexoEditSchema = anexoCreateSchema

export const accountLineSchema = z.object({
  accountCode: z.string()
    .min(1, 'El código de cuenta es requerido')
    .regex(/^\d+$/, 'El código de cuenta debe ser numérico'),
  percentage: z.number()
    .min(0, 'El porcentaje debe ser mayor o igual a 0')
    .max(100, 'El porcentaje debe ser menor o igual a 100')
})

export const setAccountsSchema = z.object({
  annexId: z.string().uuid('ID de anexo inválido'),
  accounts: z.array(accountLineSchema)
    .min(1, 'Debe agregar al menos una cuenta')
    .refine(
      (accounts) => {
        // Validar que no haya códigos de cuenta duplicados
        const codes = accounts.map(a => a.accountCode)
        return codes.length === new Set(codes).size
      },
      { message: 'No puede haber códigos de cuenta duplicados' }
    )
})

export const reportParamsSchema = z.object({
  annexId: z.string().uuid('ID de anexo inválido'),
  startDate: z.string().optional()
    .refine(
      (val) => !val || /^\d{4}-\d{2}-\d{2}$/.test(val),
      'Formato de fecha inválido (YYYY-MM-DD)'
    ),
  endDate: z.string().optional()
    .refine(
      (val) => !val || /^\d{4}-\d{2}-\d{2}$/.test(val),
      'Formato de fecha inválido (YYYY-MM-DD)'
    ),
  startCode: z.string().optional(),
  endCode: z.string().optional(),
  thirdPartyId: z.string().optional()
}).refine(
  (data) => {
    // Si ambas fechas están presentes, validar que startDate <= endDate
    if (data.startDate && data.endDate) {
      return new Date(data.startDate) <= new Date(data.endDate)
    }
    return true
  },
  {
    message: 'La fecha inicial debe ser menor o igual a la fecha final',
    path: ['endDate']
  }
)

// ===== FUNCIONES DE VALIDACIÓN =====

/**
 * Valida si una cuenta contable existe
 */
export function isValidAccountCode(code: string, validCodes: string[]): boolean {
  return validCodes.includes(code)
}

/**
 * Valida si un código de anexo está disponible (no duplicado)
 */
export function isCodeAvailable(code: string, existingCodes: string[]): boolean {
  return !existingCodes.includes(code)
}

/**
 * Valida que la suma de porcentajes no exceda 100%
 */
export function validateTotalPercentage(percentages: number[]): { valid: boolean; total: number } {
  const total = percentages.reduce((sum, p) => sum + p, 0)
  return {
    valid: total <= 100,
    total
  }
}

/**
 * Formatea errores de Zod para mostrar al usuario
 */
export function formatZodError(error: z.ZodError): Record<string, string> {
  const formatted: Record<string, string> = {}

  // Usar issues en lugar de errors en versiones nuevas de Zod
  const issues = error.issues || error.errors || []

  issues.forEach((err) => {
    const path = err.path.join('.')
    formatted[path] = err.message
  })

  return formatted
}
